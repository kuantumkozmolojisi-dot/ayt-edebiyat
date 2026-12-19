import { NextResponse } from "next/server";
import { getAppwriteSessionSecret } from "@/lib/appwrite/server";

export const dynamic = "force-dynamic";

const APPWRITE_ENDPOINT =
  process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT ?? "https://fra.cloud.appwrite.io/v1";
const APPWRITE_PROJECT_ID =
  process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? "6b26554600320944d90a";

const PRIVATE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  Pragma: "no-cache",
};

export async function GET() {
  const sessionSecret = await getAppwriteSessionSecret();

  if (!sessionSecret) {
    return NextResponse.json(
      { error: "Oturum gerekli." },
      { status: 401, headers: PRIVATE_HEADERS },
    );
  }

  try {
    // node-appwrite v33 does not expose Account.createJWT(). Use the
    // documented Appwrite REST endpoint with the current user's session.
    const response = await fetch(`${APPWRITE_ENDPOINT}/account/jwts`, {
      method: "POST",
      headers: {
        "X-Appwrite-Project": APPWRITE_PROJECT_ID,
        // Appwrite client REST authentication persists sessions with cookies.
        Cookie: `${` + "`" + `a_session_${APPWRITE_PROJECT_ID}` + "`" + `}=${sessionSecret}; ${` + "`" + `a_session_${APPWRITE_PROJECT_ID}_legacy` + "`" + `}=${sessionSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
      cache: "no-store",
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || typeof payload?.jwt !== "string" || !payload.jwt) {
      console.warn("Appwrite Realtime JWT oluşturulamadı.", {
        status: response.status,
        type: typeof payload?.type === "string" ? payload.type : undefined,
      });
      return NextResponse.json(
        { error: "Appwrite oturumu geçersiz veya JWT oluşturulamadı." },
        { status: response.status === 429 ? 429 : 401, headers: PRIVATE_HEADERS },
      );
    }

    return NextResponse.json({ jwt: payload.jwt }, { headers: PRIVATE_HEADERS });
  } catch (error) {
    console.error("Appwrite Realtime JWT isteği başarısız.", error);
    return NextResponse.json(
      { error: "Appwrite servisine şu anda ulaşılamıyor." },
      { status: 502, headers: PRIVATE_HEADERS },
    );
  }
}
