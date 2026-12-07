import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = { role: "user" | "assistant"; content: string };

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store, max-age=0" }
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

function providerError(status: number) {
  if (status === 401) return "API anahtarı geçersiz. OpenAI Platform'dan anahtarını kontrol et.";
  if (status === 403) return "Bu anahtarın istenen modele erişim izni yok.";
  if (status === 404) return "Model bulunamadı. Model listesini yenile veya başka bir model seç.";
  if (status === 429) return "OpenAI kullanım kotası veya hız sınırı aşıldı. Hesabının kullanım ve faturalandırma ayarlarını kontrol et.";
  if (status >= 500) return "OpenAI tarafında geçici bir sorun var. Biraz sonra tekrar dene.";
  return "OpenAI isteği kabul etmedi. Modeli ve istek içeriğini kontrol et.";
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
  const apiKey = typeof body.apiKey === "string" ? body.apiKey.trim() : "";

  if (apiKey.length < 20 || apiKey.length > 512 || /[\r\n]/.test(apiKey)) {
    return json({ error: "Geçerli bir OpenAI API anahtarı gir." }, 400);
  }

  const headers = {
    Authorization: "Bearer " + apiKey,
    "Content-Type": "application/json"
  };

  try {
    if (action === "models") {
      const response = await fetch("https://api.openai.com/v1/models", {
        method: "GET",
        headers: { Authorization: headers.Authorization },
        cache: "no-store",
        signal: AbortSignal.timeout(20000)
      });

      if (!response.ok) return json({ error: providerError(response.status) }, response.status === 401 ? 401 : 502);

      const payload = await response.json() as { data?: Array<{ id?: string }> };
      const models = Array.isArray(payload.data)
        ? payload.data
            .map((item) => typeof item?.id === "string" ? item.id : "")
            .filter((id) =>
              /^(gpt-|o[134](?:-|$)|chatgpt-)/i.test(id) &&
              !/(embedding|transcribe|tts|realtime|audio|moderation|image|search-preview)/i.test(id)
            )
            .sort((a, b) => b.localeCompare(a))
            .slice(0, 80)
        : [];

      if (models.length === 0) {
        return json({ error: "Bu anahtarla listelenebilen metin modeli bulunamadı. Proje erişimini kontrol et." }, 422);
      }

      return json({ models });
    }

    if (action !== "respond") {
      return json({ error: "İşlem türü geçersiz." }, 400);
    }

    const model = typeof body.model === "string" ? body.model.trim() : "";
    if (!/^[A-Za-z0-9._:-]{1,128}$/.test(model)) {
      return json({ error: "Geçerli bir model seç." }, 400);
    }

    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return json({ error: "Sohbet geçmişi geçersiz. En fazla 12 mesaj gönderilebilir." }, 400);
    }

    const messages: ChatMessage[] = [];
    let totalCharacters = 0;

    for (const item of body.messages) {
      if (!item || typeof item !== "object") {
        return json({ error: "Mesaj biçimi geçersiz." }, 400);
      }

      const message = item as Record<string, unknown>;
      const role = message.role;
      const content = typeof message.content === "string" ? message.content.trim() : "";

      if ((role !== "user" && role !== "assistant") || !content || content.length > 6000) {
        return json({ error: "Mesaj boş olamaz ve 6.000 karakteri geçemez." }, 400);
      }

      totalCharacters += content.length;
      if (totalCharacters > 18000) {
        return json({ error: "Sohbet geçmişi çok uzun. Yeni bir sohbet başlat." }, 400);
      }

      messages.push({ role, content });
    }

    if (messages[messages.length - 1]?.role !== "user") {
      return json({ error: "Son mesaj kullanıcı mesajı olmalı." }, 400);
    }

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers,
      cache: "no-store",
      signal: AbortSignal.timeout(60000),
      body: JSON.stringify({
        model,
        instructions: "Sen NetRota Yapay Zekâ Laboratuvarı'nda çalışan yardımcı bir yapay zekâsın. Kullanıcı başka bir dil istemedikçe Türkçe, açık, doğru ve öğretici yanıt ver. Emin olmadığın bilgileri kesinmiş gibi sunma.",
        input: messages,
        max_output_tokens: 1200,
        store: false
      })
    });

    if (!response.ok) {
      return json({ error: providerError(response.status) }, response.status === 401 ? 401 : 502);
    }

    const payload = await response.json() as {
      output?: Array<{
        type?: string;
        content?: Array<{ type?: string; text?: string }>;
      }>;
    };

    const answer = (payload.output ?? [])
      .filter((item) => item.type === "message")
      .flatMap((item) => item.content ?? [])
      .filter((item) => item.type === "output_text" && typeof item.text === "string")
      .map((item) => item.text ?? "")
      .join("\n")
      .trim();

    if (!answer) {
      return json({ error: "Model yanıt üretti ancak okunabilir metin alınamadı." }, 502);
    }

    return json({ answer });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      return json({ error: "İstek zaman aşımına uğradı. Tekrar deneyebilirsin." }, 504);
    }
    return json({ error: "OpenAI bağlantısı kurulamadı. İnternet bağlantını kontrol edip tekrar dene." }, 502);
  }
}
