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
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim().replace(/\s+/g, " ");

  if (query.length < 2 || query.length > 80) {
    return NextResponse.json(
      { results: [], source: "TDK Güncel Türkçe Sözlük" },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const tdkUrl = new URL("https://sozluk.gov.tr/gts");
  tdkUrl.searchParams.set("ara", query);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(tdkUrl, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "TDK sözlüğü şu anda yanıt vermiyor.", results: [], source: "TDK Güncel Türkçe Sözlük" },
        { status: 502, headers: { "Cache-Control": "no-store" } }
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
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    const timedOut = error instanceof Error && error.name === "AbortError";
    return NextResponse.json(
      {
        error: timedOut
          ? "TDK yanıt vermedi. Biraz sonra yeniden deneyebilirsin."
          : "TDK sözlüğüne ulaşılamadı. Bağlantını kontrol edip yeniden dene.",
        results: [],
        source: "TDK Güncel Türkçe Sözlük",
      },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    clearTimeout(timeout);
  }
}
