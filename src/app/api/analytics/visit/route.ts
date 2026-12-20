import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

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

    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.rpc("record_site_visit", {
      p_visitor_id: visitorId,
      p_session_id: sessionId,
      p_page_path: path
    });

    if (error) {
      return NextResponse.json({ error: "Ziyaret kaydı alınamadı." }, { status: 503 });
    }

    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "İstek işlenemedi." }, { status: 400 });
  }
}
