import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { spellingEntries } from "@/components/spelling-data";
import { confusionEntries } from "@/components/spelling-confusions";

export const dynamic = "force-dynamic";

type SearchResult = {
  id: string;
  title: string;
  category: string;
  href: string;
  description: string;
  score?: number;
};

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC")
    .replace(/[âá]/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/\s+/g, " ").trim();
}

function editDistanceAtMost(a: string, b: string, maximum = 2) {
  if (Math.abs(a.length - b.length) > maximum) return maximum + 1;
  let previousPrevious: number[] | null = null;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let rowMinimum = i;
    for (let j = 1; j <= b.length; j += 1) {
      let distance = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && previousPrevious) {
        distance = Math.min(distance, previousPrevious[j - 2] + 1);
      }
      current[j] = distance;
      rowMinimum = Math.min(rowMinimum, distance);
    }
    if (rowMinimum > maximum) return maximum + 1;
    previousPrevious = previous;
    previous = current;
  }
  return previous[b.length];
}

function searchScore(source: string, query: string) {
  const value = normalizeSearch(source);
  if (!value || !query) return Number.POSITIVE_INFINITY;
  if (value === query) return 0;
  const tokens = value.split(" ");
  if (tokens.includes(query)) return 1;
  if (value.startsWith(query)) return 2;
  if (tokens.some((token) => token.startsWith(query))) return 3;
  if (value.includes(query)) return 4;
  const queryTokens = query.split(" ").filter(Boolean);
  if (queryTokens.length > 1 && queryTokens.every((token) => value.includes(token))) return 5;
  const distances = tokens.map((token) => editDistanceAtMost(token, query, 2));
  if (query.length >= 4 && distances.some((distance) => distance === 1)) return 6;
  if (query.length >= 6 && distances.some((distance) => distance === 2)) return 7;
  return Number.POSITIVE_INFINITY;
}

function response(results: SearchResult[]) {
  return NextResponse.json({ results }, {
    headers: {
      "Cache-Control": "public, max-age=20, s-maxage=60, stale-while-revalidate=300"
    }
  });
}

export async function GET(request: NextRequest) {
  const rawQuery = request.nextUrl.searchParams.get("q") ?? "";
  const query = rawQuery
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 64);
  const normalizedQuery = normalizeSearch(query);
  if (normalizedQuery.length < 2) return response([]);

  const learningTopicResults: SearchResult[] = [
    {
      id: "lesson:tyt-fiilimsiler",
      title: "Fiilimsiler: İsim-fiil, sıfat-fiil ve zarf-fiil",
      category: "Konu",
      href: "/konular/tyt-turkce-dil-bilgisi",
      description: "Fiilimsi ekleri, görevleri, çekimli fiil ayrımı ve kalıplaşmış sözcükler."
    },
    {
      id: "lesson:tyt-turkish-grammar",
      title: "TYT Türkçe Dil Bilgisi",
      category: "Konu",
      href: "/konular/tyt-turkce-dil-bilgisi",
      description: "Sözcükte yapı, sözcük türleri, fiiller, fiilimsiler, ses bilgisi, cümle ögeleri ve anlatım bozuklukları."
    }
  ].map((item) => ({ ...item, score: searchScore([item.title, item.description].join(" "), normalizedQuery) }))
    .filter((item) => Number.isFinite(item.score));

const localResults: SearchResult[] = [
    ...(spellingEntries as Array<{ correct: string; sources: string[]; priority: boolean }>)
      .map((entry) => ({ entry, score: searchScore(entry.correct, normalizedQuery) }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) => a.score - b.score || Number(b.entry.priority) - Number(a.entry.priority))
      .slice(0, 8)
      .map(({ entry, score }) => ({
        id: "spelling:" + entry.correct,
        title: entry.correct,
        category: "Doğru yazım",
        href: "/yazim-rehberi?ara=" + encodeURIComponent(entry.correct),
        description: entry.sources.join(" · ") || "TDK sözlük kaydı",
        score
      })),
    ...(confusionEntries as Array<{ id: string; wrongForms?: string[]; correctForm?: string; relatedTerms?: string[]; sourceTitle: string; note?: string }>)
      .map((entry) => ({
        entry,
        score: searchScore([
          ...(entry.wrongForms ?? []),
          entry.correctForm ?? "",
          ...(entry.relatedTerms ?? []),
          entry.note ?? ""
        ].join(" "), normalizedQuery)
      }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) => a.score - b.score)
      .slice(0, 5)
      .map(({ entry, score }) => ({
        id: "confusion:" + entry.id,
        title: entry.correctForm
          ? (entry.wrongForms ?? []).join(" / ") + " → " + entry.correctForm
          : (entry.relatedTerms ?? []).join(" ↔ "),
        category: "Çok karıştırılan",
        href: "/yazim-rehberi?ara=" + encodeURIComponent(query) + "&bolum=confusions",
        description: entry.sourceTitle,
        score: score + 0.25
      }))
  ];

  localResults.push(...learningTopicResults);

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return response(localResults
      .sort((a, b) => (a.score ?? 99) - (b.score ?? 99))
      .slice(0, 24)
      .map(({ score, ...item }) => item));
  }

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    const pattern = "%" + query + "%";
    const [topics, authors, works, periods, movements, glossary, quizzes] = await Promise.all([
      supabase.from("topics").select("id,title,slug,summary").eq("published", true).ilike("title", pattern).limit(5),
      supabase.from("authors").select("id,name,slug,bio").eq("published", true).ilike("name", pattern).limit(5),
      supabase.from("works").select("id,title,slug,summary").eq("published", true).ilike("title", pattern).limit(5),
      supabase.from("periods").select("id,name,slug,summary").eq("published", true).ilike("name", pattern).limit(4),
      supabase.from("movements").select("id,name,slug,description").eq("published", true).ilike("name", pattern).limit(4),
      supabase.from("glossary").select("id,term,definition").eq("published", true).ilike("term", pattern).limit(6),
      supabase.from("quizzes").select("id,title,slug,description").eq("published", true).ilike("title", pattern).limit(5)
    ]);

    const databaseResults: SearchResult[] = [
      ...(topics.data ?? []).map((item) => ({ id:item.id, title:item.title, category:"Konu", href:"/konular/"+item.slug, description:item.summary ?? "Konu anlatımını aç" })),
      ...(authors.data ?? []).map((item) => ({ id:item.id, title:item.name, category:"Yazar", href:"/yazarlar/"+item.slug, description:item.bio ?? "Yazar biyografisini ve eserlerini incele" })),
      ...(works.data ?? []).map((item) => ({ id:item.id, title:item.title, category:"Eser", href:"/eserler/"+item.slug, description:item.summary ?? "Eser bilgisini aç" })),
      ...(periods.data ?? []).map((item) => ({ id:item.id, title:item.name, category:"Dönem", href:"/donemler/"+item.slug, description:item.summary ?? "Dönem arşivini aç" })),
      ...(movements.data ?? []).map((item) => ({ id:item.id, title:item.name, category:"Edebî akım", href:"/akimlar", description:item.description ?? "Edebî akımlar arşivinde görüntüle" })),
      ...(glossary.data ?? []).map((item) => ({ id:item.id, title:item.term, category:"Kavram", href:"/sozluk?ara="+encodeURIComponent(item.term), description:item.definition ?? "Sözlük tanımını oku" })),
      ...(quizzes.data ?? []).map((item) => ({ id:item.id, title:item.title, category:"Test", href:"/testler/"+item.slug, description:item.description ?? "Testi çözmeye başla" }))
    ].map((item) => ({ ...item, score: searchScore(item.title, normalizedQuery) }));

    const failed = [topics, authors, works, periods, movements, glossary, quizzes].some((item) => item.error);
    if (failed) console.error("Bir veya daha fazla arama kaynağı cevap vermedi.");

    return response([...localResults, ...databaseResults]
      .sort((a, b) => (a.score ?? 99) - (b.score ?? 99))
      .slice(0, 24)
      .map(({ score, ...item }) => ({
        ...item,
        description: item.description.replace(/\s+/g, " ").trim().slice(0, 140)
      })));
  } catch (error) {
    console.error("Genel arama hatası:", error);
    return response(localResults
      .sort((a, b) => (a.score ?? 99) - (b.score ?? 99))
      .slice(0, 24)
      .map(({ score, ...item }) => item));
  }
}
