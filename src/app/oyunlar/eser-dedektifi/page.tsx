import { FileSearch } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WorkDetectiveGame } from "@/components/work-detective-game";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Eser Dedektifi",
  description: "AYT Edebiyat eserlerini tür, dönem, yayın yılı ve konu ipuçlarından çöz; doğru yazarı bul."
};

export const dynamic = "force-dynamic";

function relationOne(value: any) {
  return Array.isArray(value) ? value[0] : value;
}

function safeSummary(summary: string, forbidden: string[]) {
  if (!summary || /kontrol edilmeli|doğrulanmalı|teyit edilmeli|kaynak bekliyor|belirsiz/i.test(summary)) return "";
  let text = summary.replace(/\\[[^\\]]*\\]/g, " ").replace(/\\s+/g, " ").trim();
  for (const phrase of [...forbidden].filter(Boolean).sort((a, b) => b.length - a.length)) {
    const escaped = phrase.replace(/[.*+?^4{}()|[\\]\\\\]/g, "\\\\function relationOne(value: any) {
  return Array.isArray(value) ? value[0] : value;
}");
    text = text.replace(new RegExp(escaped, "giu"), " ");
  }
  text = text.replace(/\\s+/g, " ").replace(/\\s+([,.;:!?])/g, "$1").replace(/^[\\s,.;:–-]+|[\\s,.;:–-]+$/g, "");
  return text.length >= 42 ? text : "";
}

export default async function WorkDetectivePage() {
  const supabase = createSupabaseServerClient();
  const current = await getCurrentUser();
  const { data } = await supabase
    .from("works")
    .select("id, title, genre, publish_year, summary, authors!inner(id, name, published, needs_review, periods(name))")
    .eq("published", true)
    .eq("needs_review", false)
    .eq("authors.published", true)
    .eq("authors.needs_review", false)
    .order("title");

  const works = (data ?? [])
    .map((item: any) => {
      const author = relationOne(item.authors);
      const period = relationOne(author?.periods);
      return {
        id: item.id,
        title: item.title,
        genre: item.genre ?? "",
        publishYear: item.publish_year ?? 0,
        summary: item.summary ?? "",
        authorId: author?.id ?? "",
        authorName: author?.name ?? "",
        periodName: period?.name ?? ""
      };
    })
    .filter((item: any) => item.title && item.authorId && item.authorName);

  const clueEligible = works.filter((work: any) =>
    work.genre && work.publishYear && work.periodName &&
    typeof work.summary === "string" &&
    work.summary.trim().length >= 42 &&
    !/kontrol edilmeli|doğrulanmalı|teyit edilmeli|kaynak bekliyor|\[[^\]]*\]/i.test(work.summary)
  ).length;

  let bestScore = 0;
  let totalGames = 0;
  if (current) {
    const [{ data: best }, { count }] = await Promise.all([
      supabase.from("game_scores").select("score").eq("user_id", current.user.id).order("score", { ascending: false }).limit(1).maybeSingle(),
      supabase.from("game_scores").select("id", { count: "exact", head: true }).eq("user_id", current.user.id)
    ]);
    bestScore = best?.score ?? 0;
    totalGames = count ?? 0;
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <PageHeading
        eyebrow="İPUCU · ÇIKARIM · YAZAR BİLGİSİ"
        title="Eser Dedektifi"
        description="Eserin adı gizli. Tür, dönem, yayın yılı ve konu dosyasını inceleyerek dört yazar arasından doğru kişiyi bul."
        icon={<FileSearch />}
        meta={`${clueReadyAuthors} yazar havuzu`}
      />
      <WorkDetectiveGame
        works={works}
        isAuthenticated={Boolean(current)}
        initialBestScore={bestScore}
        initialTotalGames={totalGames}
      />
    </div>
  );
}
