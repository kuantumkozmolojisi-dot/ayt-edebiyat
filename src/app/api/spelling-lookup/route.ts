import { NextResponse } from "next/server";

type TdkExample = {
  ornek?: string;
  yazar?: Array<{ tam_adi?: string }>;
};

type TdkMeaning = {
  anlam?: string;
  ozelliklerListe?: Array<{ tam_adi?: string; kisa_adi?: string }>;
  orneklerListe?: TdkExample[];
};

type TdkEntry = {
  madde?: string;
  anlamlarListe?: TdkMeaning[];
};

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim().replace(/\s+/g, " ");

  if (query.length < 2 || query.length > 80) {
    return NextResponse.json({ results: [], source: "TDK Güncel Türkçe Sözlük" }, { status: 200 });
  }

  try {
    const response = await fetch(
      `https://sozluk.gov.tr/gts?ara=${encodeURIComponent(query)}`,
      {
        headers: { Accept: "application/json" },
        next: { revalidate: 3600 },
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "TDK sözlüğüne şu anda ulaşılamıyor.", results: [] },
        { status: 502 }
      );
    }

    const payload: unknown = await response.json();
    const entries = Array.isArray(payload) ? (payload as TdkEntry[]) : [];
    const results = entries
      .filter((entry) => typeof entry.madde === "string" && entry.madde.trim())
      .slice(0, 6)
      .map((entry) => ({
        word: entry.madde!.trim(),
        partOfSpeech: Array.from(new Set(
          (entry.anlamlarListe ?? [])
            .flatMap((meaning) => meaning.ozelliklerListe ?? [])
            .map((item) => item.kisa_adi || item.tam_adi)
            .filter((item): item is string => Boolean(item))
        ))
          .slice(0, 3)
          .join(", "),
        meanings: (entry.anlamlarListe ?? [])
          .map((item) => ({
            meaning: (item.anlam ?? "").trim(),
            example: item.orneklerListe?.[0]?.ornek?.trim() ?? "",
            exampleAuthor: item.orneklerListe?.[0]?.yazar?.[0]?.tam_adi?.trim() ?? "",
          }))
          .filter((item) => item.meaning)
          .slice(0, 4),
      }));

    return NextResponse.json(
      { results, source: "TDK Güncel Türkçe Sözlük" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "TDK sözlüğünden anlam alınamadı.", results: [] },
      { status: 502 }
    );
  }
}
