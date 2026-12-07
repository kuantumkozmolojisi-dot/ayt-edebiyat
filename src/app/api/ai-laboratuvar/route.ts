import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Provider = "openai" | "google" | "anthropic";
type ChatMessage = { role: "user" | "assistant"; content: string };

const PROVIDERS: Provider[] = ["openai", "google", "anthropic"];
const ANTHROPIC_VERSION = "2026-10-21";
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
  return [400, 401, 403, 404, 429].includes(status) ? status : 502;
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
  let endpoint: string;

  if (provider === "google") {
    endpoint = "https://generativelanguage.googleapis.com/v1beta/models?pageSize=100";
  } else if (provider === "anthropic") {
    endpoint = "https://api.anthropic.com/v1/models?limit=100";
  } else {
    endpoint = "https://api.openai.com/v1/models";
  }

  const response = await fetch(endpoint, {
    method: "GET",
    headers,
    cache: "no-store",
    signal: AbortSignal.timeout(20000)
  });

  if (!response.ok) {
    return {
      error: providerError(provider, response.status),
      status: upstreamStatus(response.status)
    };
  }

  const payload = await response.json() as {
    data?: Array<{ id?: string }>;
    models?: Array<{ name?: string; baseModelId?: string; supportedGenerationMethods?: string[] }>;
  };

  let models: string[] = [];
  if (provider === "google") {
    models = (payload.models ?? [])
      .filter((item) => Array.isArray(item.supportedGenerationMethods) && item.supportedGenerationMethods.includes("generateContent"))
      .map((item) => item.baseModelId || item.name?.replace(/^models\//, "") || "")
      .filter((id) => /^gemini-[A-Za-z0-9._-]+$/.test(id));
  } else {
    models = (payload.data ?? [])
      .map((item) => typeof item.id === "string" ? item.id : "")
      .filter((id) => provider === "anthropic" ? /^claude-[A-Za-z0-9._-]+$/i.test(id) : /^(gpt-|o[1-9](?:-|$)|chatgpt-)/i.test(id))
      .filter((id) => !/(embedding|transcribe|tts|realtime|audio|moderation|image|search-preview)/i.test(id));
  }

  const uniqueModels = [...new Set(models)].slice(0, 100);
  if (uniqueModels.length === 0) {
    return {
      error: "Bu anahtarla metin üretimi destekleyen bir model listelenemedi. API erişimini ve model izinlerini kontrol et.",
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

async function generateAnswer(provider: Provider, apiKey: string, model: string, messages: ChatMessage[]): Promise<{ answer: string; error?: never; status?: never } | { error: string; status: number; answer?: never }> {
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
    return {
      error: providerError(provider, response.status),
      status: upstreamStatus(response.status)
    };
  }

  const payload = await response.json() as {
    output?: Array<{ type?: string; content?: Array<{ type?: string; text?: string }> }>;
    content?: Array<{ type?: string; text?: string }>;
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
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
    return { error: "Model yanıt üretti ancak okunabilir metin alınamadı.", status: 502 };
  }
  return { answer };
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

    if (action !== "respond") {
      return json({ error: "İşlem türü geçersiz." }, 400);
    }

    const model = typeof body.model === "string" ? body.model.trim() : "";
    if (!/^[A-Za-z0-9._:-]{1,128}$/.test(model)) {
      return json({ error: "Geçerli bir model seç." }, 400);
    }

    const validated = validateMessages(body.messages);
    if (validated.error || !validated.messages) {
      return json({ error: validated.error ?? "Sohbet geçmişi geçersiz." }, 400);
    }

    const result = await generateAnswer(provider, apiKey, model, validated.messages);
    if (result.error) return json({ error: result.error }, result.status ?? 502);
    return json({ answer: result.answer ?? "" });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return json({ error: "İstek zaman aşımına uğradı. Tekrar deneyebilirsin." }, 504);
    }
    return json({ error: "Sağlayıcıya bağlantı kurulamadı. İnternet bağlantını kontrol edip yeniden dene." }, 502);
  }
}
