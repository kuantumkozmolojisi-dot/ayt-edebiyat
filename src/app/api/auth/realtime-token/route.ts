import { NextResponse } from "next/server";
import { Account } from "node-appwrite";
import { createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const sessionSecret = await getAppwriteSessionSecret();
  if (!sessionSecret) {
    return NextResponse.json({ error: "Oturum gerekli." }, {
      status: 401,
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    });
  }

  try {
    const account = new Account(createAppwriteSessionClient(sessionSecret));
    const token = await account.createJWT();
    return NextResponse.json({ jwt: token.jwt }, {
      headers: { "Cache-Control": "private, no-store, max-age=0", Pragma: "no-cache" },
    });
  } catch {
    return NextResponse.json({ error: "Appwrite oturumu geçersiz." }, {
      status: 401,
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    });
  }
}