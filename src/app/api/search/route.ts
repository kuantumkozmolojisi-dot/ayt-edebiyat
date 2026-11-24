import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

type SearchResult = {
  id: string;
  title: string;
  category: string;
  href: string;
  description: string;
};

function response(results: SearchResult[]) {
  return NextResponse.json(
    { results },
    {
      headers: {
        "Cache-Control": "public, max-age=20, s-maxage=60, stale-while-revalidate=300"
      }
    }
  );
}

export async function GET(request: NextRequest) {
  const rawQuery = request.nextUrl.searchParams.get("q") ?? "";
  const query = rawQuery
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);

  if (query.length < 2) return response([]);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return NextResponse.json({ error: "Arama şu anda kullanılamıyor." }, { status: 503 });
  }

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    const pattern = "%" + query + "%";

    const [
      topics, authors, works, periods, movements, glossary, quizzes
    ] = await Promise.all([
      supabase.from("topics").select("id,title,slug,summary").eq("published", true).ilike("title", pattern).limit(4),
      supabase.from("authors").select("id,name,slug,bio").eq("published", true).ilike("name", pattern).limit(4),
      supabase.from("works").select("id,title,slug,summary").eq("published", true).ilike("title", pattern).limit(4),
      supabase.from("periods").select("id,name,slug,summary").eq("published", true).ilike("name", pattern).limit(3),
      supabase.from("movements").select("id,name,slug,description").eq("published", true).ilike("name", pattern).limit(3),
      supabase.from("glossary").select("id,term,definition").eq("published", true).ilike("term", pattern).limit(4),
      supabase.from("quizzes").select("id,title,slug,description").eq("published", true).ilike("title", pattern).limit(4)
    ]);

    const results: SearchResult[] = [
      ...(topics.data ?? []).map((item) => ({
        id: item.id, title: item.title, category: "Konu", href: "/konular/" + item.slug,
        description: item.summary ?? "Konu anlatımını aç"
      })),
      ...(authors.data ?? []).map((item) => ({
        id: item.id, title: item.name, category: "Yazar", href: "/yazarlar/" + item.slug,
        description: item.bio ?? "Yazar biyografisini ve eserlerini incele"
      })),
      ...(works.data ?? []).map((item) => ({
        id: item.id, title: item.title, category: "Eser", href: "/eserler/" + item.slug,
        description: item.summary ?? "Eser bilgisini aç"
      })),
      ...(periods.data ?? []).map((item) => ({
        id: item.id, title: item.name, category: "Dönem", href: "/donemler/" + item.slug,
        description: item.summary ?? "Dönem arşivini aç"
      })),
      ...(movements.data ?? []).map((item) => ({
        id: item.id, title: item.name, category: "Edebî akım", href: "/akimlar",
        description: item.description ?? "Edebî akımlar arşivinde görüntüle"
      })),
      ...(glossary.data ?? []).map((item) => ({
        id: item.id, title: item.term, category: "Kavram", href: "/sozluk?ara=" + encodeURIComponent(item.term),
        description: item.definition ?? "Sözlük tanımını oku"
      })),
      ...(quizzes.data ?? []).map((item) => ({
        id: item.id, title: item.title, category: "Test", href: "/testler/" + item.slug,
        description: item.description ?? "Testi çözmeye başla"
      }))
    ];

    const failed = [topics, authors, works, periods, movements, glossary, quizzes].some((item) => item.error);
    if (failed) {
      console.error("Bir veya daha fazla arama kaynağı cevap vermedi.");
    }
    return response(results.slice(0, 24).map((item) => ({
      ...item,
      description: item.description.replace(/\s+/g, " ").trim().slice(0, 140)
    })));
  } catch (error) {
    console.error("Genel arama hatası:", error);
    return NextResponse.json({ error: "Arama şu anda tamamlanamadı." }, { status: 500 });
  }
}
