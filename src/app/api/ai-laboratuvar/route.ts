import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Provider = "openai" | "google" | "anthropic";
type ChatMessage = { role: "user" | "assistant"; content: string };

const PROVIDERS: Provider[] = ["openai", "google", "anthropic"];
const ANTHROPIC_VERSION = "2026-10-21";
const GOOGLE_NON_CHAT_MODEL_PATTERN = /(?:^|[-_.])(?:tts|text-to-speech|embedding|embed|imagen|veo|image-generation|live|robotics|transcribe|computer-use)(?:[-_.]|$)/i;

function isGoogleChatModel(modelId: string, metadata = "") {
  return /^gemini-/i.test(modelId) && !GOOGLE_NON_CHAT_MODEL_PATTERN.test(modelId + " " + metadata);
}

const GOOGLE_RETRY_DELAY_MS = 900;

function isRetryableGoogleOverload(status: number, message: string) {
  if (status === 503 || /UNAVAILABLE|high demand|currently experiencing high demand/i.test(message)) {
    return true;
  }

  if (status !== 429) return false;

  // Retry only explicit short-window rate limits. Daily/monthly or billing quotas
  // are hard limits and must not trigger another paid request or model switch.
  const explicitRateLimit = /(?:rate.?limit|per[_\s-]?minute|requests?perminute|tokens?perminute|too many requests|retry.?after|retry.?delay|\bRPM\b|\bTPM\b)/i.test(message);
  const hardQuota = /(?:per[_\s-]?day|daily quota|quota.{0,40}(?:day|daily)|billing|monthly quota|lifetime quota)/i.test(message);
  return explicitRateLimit && !hardQuota;
}

function waitBeforeGoogleRetry() {
  return new Promise<void>((resolve) => setTimeout(resolve, GOOGLE_RETRY_DELAY_MS));
}
const INSTRUCTIONS =
  "Sen NetRota Yapay Zekâ Laboratuvarı'nda çalışan yardımcı bir yapay zekâsın. Kullanıcı başka bir dil istemedikçe Türkçe, açık, doğru ve öğretici yanıt ver. Emin olmadığın bilgileri kesinmiş gibi sunma.";

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store, max-age=0",
      Pragma: "no-cache",
      Vary: "Origin"
    }
  });
}

function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === request.nextUrl.origin;
  } catch {
    return false;
  }
}

function validProvider(value: unknown): value is Provider {
  return typeof value === "string" && PROVIDERS.includes(value as Provider);
}

function providerError(provider: Provider, status: number) {
  const name = provider === "google" ? "Google AI Studio" : provider === "anthropic" ? "Anthropic" : "OpenAI";
  if (status === 401) return name + " API anahtarı geçersiz. Anahtarını sağlayıcı panelinden kontrol et.";
  if (status === 403) return name + " bu model veya API kullanımı için izin vermedi. Proje erişimini ve anahtar kısıtlarını kontrol et.";
  if (status === 404) return "Model bulunamadı veya bu anahtara açık değil. Model listesini yenile.";
  if (status === 429) return name + " kullanım kotası ya da hız sınırı aşıldı. Faturalandırma ve kota ayarlarını kontrol et.";
  if (status === 400) return "Sağlayıcı isteği kabul etmedi. Seçilen modelin ve anahtar izinlerinin bu isteği desteklediğini kontrol et.";
  if (status >= 500) return name + " tarafında geçici bir sorun var. Biraz sonra yeniden dene.";
  return name + " bağlantısı kurulamadı. Anahtarı, modeli ve sağlayıcı ayarlarını kontrol et.";
}

function upstreamStatus(status: number) {
  return [400, 401, 402, 403, 404, 408, 429, 503].includes(status) ? status : 502;
}

async function upstreamErrorMessage(response: Response, provider: Provider, apiKey: string) {
  const payload = await response.json().catch(() => null) as {
    error?: { message?: string; status?: string; code?: string | number };
  } | null;
  const detail = typeof payload?.error?.message === "string" ? payload.error.message : "";
  const code = payload?.error?.status ?? payload?.error?.code;
  const safeDetail = detail
    .split(apiKey).join("[API anahtarı gizlendi]")
    .replace(/(?:AQ\.[A-Za-z0-9._-]{12,}|AIza[A-Za-z0-9_-]{20,})/g, "[API anahtarı gizlendi]")
    .replace(/\s+/g, " ")
    .slice(0, 420);
  let hint = "";

  if (
    provider === "google" &&
    response.status === 400 &&
    /response modalities.*\(TEXT\).*not supported/i.test(detail) &&
    /\bAUDIO\b/i.test(detail)
  ) {
    const modelId = detail.match(/models\/([A-Za-z0-9._-]+)/i)?.[1];
    return (modelId ? modelId + " modeli" : "Seçilen Gemini modeli") +
      " yalnızca ses çıktısı üretiyor; metin sohbetini desteklemiyor. Gemini 3.8 Flash veya listelenen başka bir sohbet modelini seç. Ses üretimi modelleri (TTS) sohbet listesinin dışında tutulur.";
  }

  if (provider === "google" && /reported as leaked|key.*leaked|leaked.*key/i.test(detail)) {
    hint = " Bu anahtar Google tarafından sızdırılmış olarak engellenmiş olabilir; yeni anahtar oluştur.";
  } else if (provider === "google" && response.status === 403) {
    hint = " Google AI Studio > Projects bölümünde bu projenin Gemini API erişimini kontrol et.";
  } else if (provider === "google" && response.status === 429) {
    hint = " Ücretsiz katmandaki istek/token kotası dolmuş veya hız sınırına ulaşılmış olabilir.";
  } else if (response.status === 404) {
    hint = " Model kimliğini listeden seçerek tekrar dene.";
  }

  const base = providerError(provider, response.status);
  const diagnostic = [code ? String(code) : "", safeDetail].filter(Boolean).join(" — ");
  return base + (diagnostic ? " Google/sağlayıcı ayrıntısı: " + diagnostic + "." : "") + hint;
}

function providerHeaders(provider: Provider, apiKey: string): HeadersInit {
  if (provider === "google") {
    return { "x-goog-api-key": apiKey, "Content-Type": "application/json" };
  }
  if (provider === "anthropic") {
    return {
      Authorization: "Bearer " + apiKey,
      "anthropic-version": ANTHROPIC_VERSION,
      "Content-Type": "application/json"
    };
  }
  return { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" };
}

async function listModels(provider: Provider, apiKey: string): Promise<{ models: string[]; error?: never; status?: never } | { error: string; status: number; models?: never }> {
  const headers = providerHeaders(provider, apiKey);
  let models: string[] = [];

  if (provider === "google") {
    type GoogleModel = {
      name?: string;
      baseModelId?: string;
      displayName?: string;
      description?: string;
      supportedGenerationMethods?: string[];
    };
    let pageToken = "";
    const collected: GoogleModel[] = [];

    // Google paginates models.list. Read all pages so the selector is not limited
    // to whichever models happen to be on the first page.
    for (let page = 0; page < 10; page += 1) {
      const url = new URL("https://generativelanguage.googleapis.com/v1beta/models");
      url.searchParams.set("pageSize", "100");
      if (pageToken) url.searchParams.set("pageToken", pageToken);

      const response = await fetch(url, {
        method: "GET",
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(20000)
      });

      if (!response.ok) {
        return {
          error: await upstreamErrorMessage(response, provider, apiKey),
          status: upstreamStatus(response.status)
        };
      }

      const payload = await response.json() as { models?: GoogleModel[]; nextPageToken?: string };
      collected.push(...(payload.models ?? []));
      pageToken = payload.nextPageToken ?? "";
      if (!pageToken) break;
    }

    models = collected
      .filter((item) => Array.isArray(item.supportedGenerationMethods) && item.supportedGenerationMethods.includes("generateContent"))
      .filter((item) => {
        const modelId = item.name?.replace(/^models\//, "") || item.baseModelId || "";
        const metadata = [item.displayName, item.description].filter(Boolean).join(" ");
        return isGoogleChatModel(modelId, metadata);
      })
      .map((item) => item.name?.replace(/^models\//, "") || item.baseModelId || "")
      .filter(Boolean);
  } else {
    const endpoint = provider === "anthropic"
      ? "https://api.anthropic.com/v1/models?limit=100"
      : "https://api.openai.com/v1/models";
    const response = await fetch(endpoint, {
      method: "GET",
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(20000)
    });

    if (!response.ok) {
      return {
        error: await upstreamErrorMessage(response, provider, apiKey),
        status: upstreamStatus(response.status)
      };
    }

    const payload = await response.json() as { data?: Array<{ id?: string }> };
    models = (payload.data ?? [])
      .map((item) => typeof item.id === "string" ? item.id : "")
      .filter((id) => provider === "anthropic" ? /^claude-[A-Za-z0-9._-]+$/i.test(id) : /^(gpt-|o[1-9](?:-|$)|chatgpt-)/i.test(id))
      .filter((id) => !/(embedding|transcribe|tts|realtime|audio|moderation|image|search-preview)/i.test(id));
  }

  const uniqueModels = [...new Set(models)].slice(0, 200);
  if (uniqueModels.length === 0) {
    return {
      error: provider === "google"
        ? "Google anahtarıyla metin sohbetini destekleyen Gemini modeli bulunamadı. Ses üretimi (TTS), görsel üretimi ve embedding modelleri listeden çıkarılır. Google AI Studio proje erişimini kontrol et."
        : "Bu anahtarla metin üretimi destekleyen bir model listelenemedi. API erişimini ve model izinlerini kontrol et.",
      status: 422
    };
  }

  return { models: uniqueModels };
}

function validateMessages(value: unknown): { messages?: ChatMessage[]; error?: string } {
  if (!Array.isArray(value) || value.length < 1 || value.length > 12) {
    return { error: "Sohbet geçmişi geçersiz. En fazla 12 mesaj gönderilebilir." };
  }

  const messages: ChatMessage[] = [];
  let totalCharacters = 0;

  for (const item of value) {
    if (!item || typeof item !== "object") return { error: "Mesaj biçimi geçersiz." };
    const message = item as Record<string, unknown>;
    const role = message.role;
    const content = typeof message.content === "string" ? message.content.trim() : "";

    if ((role !== "user" && role !== "assistant") || !content || content.length > 6000) {
      return { error: "Mesaj boş olamaz ve 6.000 karakteri geçemez." };
    }

    totalCharacters += content.length;
    if (totalCharacters > 18000) {
      return { error: "Sohbet geçmişi çok uzun. Yeni bir sohbet başlat." };
    }

    messages.push({ role, content });
  }

  if (messages[messages.length - 1]?.role !== "user") {
    return { error: "Son mesaj kullanıcı mesajı olmalı." };
  }

  return { messages };
}

async function generateAnswer(provider: Provider, apiKey: string, model: string, messages: ChatMessage[]): Promise<
  | { answer: string; usedModel: string; error?: never; status?: never; retryable?: never }
  | { error: string; status: number; answer?: never; usedModel?: never; retryable?: boolean }
> {
  const headers = providerHeaders(provider, apiKey);
  let endpoint: string;
  let requestBody: Record<string, unknown>;

  if (provider === "google") {
    endpoint = "https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent";
    requestBody = {
      systemInstruction: { parts: [{ text: INSTRUCTIONS }] },
      contents: messages.map((message) => ({
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content }]
      })),
      generationConfig: { maxOutputTokens: 1200 }
    };
  } else if (provider === "anthropic") {
    endpoint = "https://api.anthropic.com/v1/messages";
    requestBody = {
      model,
      max_tokens: 1200,
      system: INSTRUCTIONS,
      messages: messages.map((message) => ({ role: message.role, content: message.content }))
    };
  } else {
    endpoint = "https://api.openai.com/v1/responses";
    requestBody = {
      model,
      instructions: INSTRUCTIONS,
      input: messages,
      max_output_tokens: 1200,
      store: false
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(60000),
    body: JSON.stringify(requestBody)
  });

  if (!response.ok) {
    const error = await upstreamErrorMessage(response, provider, apiKey);
    return {
      error,
      status: upstreamStatus(response.status),
      retryable: provider === "google" && isRetryableGoogleOverload(response.status, error)
    };
  }

  const payload = await response.json() as {
    output?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
    content?: Array<{ type?: string; text?: string }>;
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> }; finishReason?: string }>;
    promptFeedback?: { blockReason?: string };
  };

  let answer = "";
  if (provider === "google") {
    answer = (payload.candidates?.[0]?.content?.parts ?? [])
      .map((part) => typeof part.text === "string" ? part.text : "")
      .filter(Boolean)
      .join("\n")
      .trim();
  } else if (provider === "anthropic") {
    answer = (payload.content ?? [])
      .filter((item) => item.type === "text" && typeof item.text === "string")
      .map((item) => item.text ?? "")
      .join("\n")
      .trim();
  } else {
    answer = (payload.output ?? [])
      .filter((item) => item.type === "message")
      .flatMap((item) => item.content ?? [])
      .filter((item) => item.type === "output_text" && typeof item.text === "string")
      .map((item) => item.text ?? "")
      .join("\n")
      .trim();
  }

  if (!answer) {
    const candidateReason = payload.candidates?.[0]?.finishReason;
    const blockReason = payload.promptFeedback?.blockReason;
    const reason = blockReason || candidateReason;
    return {
      error: reason
        ? "Google model bu isteğe metin döndürmedi. Yanıt durumu: " + reason + ". Farklı bir model veya daha kısa bir mesaj dene."
        : "Model yanıt üretti ancak okunabilir metin alınamadı.",
      status: 502
    };
  }
  return { answer, usedModel: model };
}

function selectGoogleFlashFallback(models: string[], requestedModel: string) {
  const alternatives = models.filter((candidate) =>
    candidate !== requestedModel &&
    isGoogleChatModel(candidate) &&
    /flash/i.test(candidate)
  );

  const rank = (candidate: string) => {
    const normalized = candidate.toLowerCase();
    const stable = !/(preview|experimental|exp)/i.test(normalized);
    if (normalized === "gemini-3.5-flash-lite") return 0;
    if (normalized.includes("flash-lite") && stable) return 1;
    if (normalized.includes("flash") && stable) return 2;
    if (normalized.includes("flash-lite")) return 3;
    return 4;
  };

  return alternatives.sort((a, b) => rank(a) - rank(b))[0] ?? "";
}

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) {
    return json({ error: "Bu istek yalnızca aynı site üzerinden gönderilebilir." }, 403);
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ error: "İstek biçimi geçersiz." }, 415);
  }

  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > 48000) {
    return json({ error: "İstek çok büyük. Sohbet geçmişini kısaltıp tekrar dene." }, 413);
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return json({ error: "İstek okunamadı." }, 400);
  }

  if (rawBody.length > 48000) {
    return json({ error: "İstek çok büyük. Sohbet geçmişini kısaltıp tekrar dene." }, 413);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return json({ error: "İstek okunamadı." }, 400);
  }

  if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
    return json({ error: "İstek gövdesi geçersiz." }, 400);
  }

  const body = parsedBody as Record<string, unknown>;
  const action = body.action;
  const provider = body.provider;
  const apiKey = typeof body.apiKey === "string" ? body.apiKey.trim() : "";

  if (!validProvider(provider)) {
    return json({ error: "Bir yapay zekâ sağlayıcısı seç." }, 400);
  }
  if (apiKey.length < 20 || apiKey.length > 512 || /[\r\n]/.test(apiKey)) {
    return json({ error: "Geçerli bir API anahtarı gir. Anahtar 20–512 karakter olmalı." }, 400);
  }

  try {
    if (action === "models") {
      const result = await listModels(provider, apiKey);
      if (result.error) return json({ error: result.error }, result.status ?? 502);
      return json({ models: result.models ?? [] });
    }

    const isTest = action === "test";
    if (action !== "respond" && !isTest) {
      return json({ error: "İşlem türü geçersiz." }, 400);
    }

    const model = typeof body.model === "string" ? body.model.trim() : "";
    if (!/^[A-Za-z0-9._:-]{1,128}$/.test(model)) {
      return json({ error: "Geçerli bir model seç." }, 400);
    }
    if (provider === "google" && !isGoogleChatModel(model)) {
      return json({
        error: "Bu Gemini modeli metin sohbeti için uygun değil. TTS/ses, görsel üretimi ve embedding modelleri burada kullanılamaz. Gemini 3.8 Flash veya listeden gelen bir sohbet modeli seç."
      }, 400);
    }

    let messages: ChatMessage[];
    if (isTest) {
      messages = [{ role: "user", content: "Sadece 'Bağlantı testi başarılı.' yaz." }];
    } else {
      const validated = validateMessages(body.messages);
      if (validated.error || !validated.messages) {
        return json({ error: validated.error ?? "Sohbet geçmişi geçersiz." }, 400);
      }
      messages = validated.messages;
    }

    const result = await generateAnswer(provider, apiKey, model, messages);
    if (result.error) {
      if (provider === "google" && result.retryable) {
        // First recovery step: retry the same model once after a short pause.
        await waitBeforeGoogleRetry();
        const retryResult = await generateAnswer("google", apiKey, model, messages);

        if (!retryResult.error) {
          const notice = "Google ilk istekte geçici yoğunluk yaşadı. " + model +
            " modeli 900 ms sonra otomatik olarak yeniden denendi ve yanıt başarıyla alındı.";
          return json(isTest
            ? { tested: true, answer: retryResult.answer ?? "", modelUsed: model, retryUsed: true, retryCount: 1, attempts: 2, notice }
            : { answer: retryResult.answer ?? "", modelUsed: model, retryUsed: true, retryCount: 1, attempts: 2, notice });
        }

        // A second non-transient error (especially a hard quota) must be shown
        // directly. Do not hide it by switching models.
        if (!retryResult.retryable) {
          return json({ error: retryResult.error }, retryResult.status ?? 502);
        }

        // Only if the same model is still temporarily unavailable, try a
        // currently listed chat-capable Flash model as the final recovery step.
        const available = await listModels("google", apiKey);
        const fallbackModel = available.models
          ? selectGoogleFlashFallback(available.models, model)
          : "";

        if (fallbackModel) {
          const fallbackResult = await generateAnswer("google", apiKey, fallbackModel, messages);
          if (!fallbackResult.error) {
            const notice = model + " ilk denemeden sonra aynı modelde bir kez otomatik tekrarlandı; yoğunluk sürdüğü için yanıt " +
              fallbackModel + " modeliyle üretildi.";
            return json(isTest
              ? { tested: true, answer: fallbackResult.answer ?? "", modelUsed: fallbackModel, retryUsed: true, retryCount: 1, attempts: 3, fallbackUsed: true, notice }
              : { answer: fallbackResult.answer ?? "", modelUsed: fallbackModel, retryUsed: true, retryCount: 1, attempts: 3, fallbackUsed: true, notice });
          }

          return json({
            error: "İlk istek geçici olarak başarısız oldu. Aynı modelde otomatik tekrar da sonuç vermedi: " +
              retryResult.error + " Otomatik yedek model (" + fallbackModel + ") de yanıt veremedi: " + fallbackResult.error
          }, fallbackResult.status ?? 502);
        }

        const fallbackIssue = available.error
          ? " Alternatif model listesi alınamadı: " + available.error
          : " Kullanılabilir başka bir Flash sohbet modeli bulunamadı.";
        return json({ error: retryResult.error + fallbackIssue }, retryResult.status ?? 502);
      }

      return json({ error: result.error }, result.status ?? 502);
    }

    return json(isTest
      ? { tested: true, answer: result.answer ?? "", modelUsed: result.usedModel, retryUsed: false, retryCount: 0, attempts: 1 }
      : { answer: result.answer ?? "", modelUsed: result.usedModel, retryUsed: false, retryCount: 0, attempts: 1 });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return json({ error: "İstek zaman aşımına uğradı. Tekrar deneyebilirsin." }, 504);
    }
    return json({ error: "Sağlayıcıya bağlantı kurulamadı. İnternet bağlantını kontrol edip yeniden dene." }, 502);
  }
}
