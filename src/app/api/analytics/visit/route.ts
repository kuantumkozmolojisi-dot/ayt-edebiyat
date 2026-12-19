import { NextRequest, NextResponse } from "next/server";
import { ID } from "appwrite";
import { appwriteAdminFetch } from "@/lib/appwrite/admin";
import { APPWRITE_DATABASE_ID } from "@/lib/appwrite/schema";

export const runtime = "nodejs";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PATH_PATTERN = /^\/[a-zA-Z0-9/_-]{0,159}$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const visitorId = typeof body?.visitorId === "string" ? body.visitorId : "";
    const sessionId = typeof body?.sessionId === "string" ? body.sessionId : "";
    const path = typeof body?.path === "string" ? body.path : "";

    if (!UUID_PATTERN.test(visitorId) || !UUID_PATTERN.test(sessionId) || !PATH_PATTERN.test(path) || path.includes("//")) {
      return NextResponse.json({ error: "Geçersiz ziyaret kaydı." }, { status: 400 });
    }
    if (path === "/admin" || path.startsWith("/admin/") || path === "/panel" || path.startsWith("/panel/")) {
      return new NextResponse(null, { status: 204 });
    }

    // Analytics stays disabled until the server-only key is configured.
    // Do not turn a missing optional integration into repeated runtime errors.
    if (!process.env.APPWRITE_API_KEY) {
      return new NextResponse(null, { status: 204 });
    }

    await appwriteAdminFetch(
      `/databases/${APPWRITE_DATABASE_ID}/tables/site_visits/rows`,
      {
        method: "POST",
        body: JSON.stringify({
          rowId: ID.unique(),
          data: {
            visitor_id: visitorId,
            session_id: sessionId,
            page_path: path,
            visited_at: new Date().toISOString(),
          },
        }),
      },
    );
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error("Appwrite ziyaret kaydı alınamadı:", error);
    return NextResponse.json({ error: "Ziyaret kaydı şu anda alınamıyor." }, { status: 503 });
  }
}
