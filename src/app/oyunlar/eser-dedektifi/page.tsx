import { FileSearch } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WorkDetectiveGame } from "@/components/work-detective-game";
import { getCurrentUser } from "@/lib/auth";
import { getWorks } from "@/lib/queries";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";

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
  let text = summary.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
  for (const phrase of [...forbidden].filter(Boolean).sort((a, b) => b.length - a.length)) {
    const escaped = phrase.replace(/[.*+?^$|{}()[\]\\]/g, "\\$&");
    text = text.replace(new RegExp(escaped, "giu"), " ");
  }
  text = text.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/^[\s,.;:–-]+|[\s,.;:–-]+$/g, "");
  return text.length >= 42 ? text : "";
}

export default async function WorkDetectivePage() {
  const current = await getCurrentUser();
  const workRows = await getWorks();
  const works = workRows
    .map((item: any) => ({
      id: item.id,
      title: item.title,
      genre: item.genre ?? "",
      publishYear: Number(item.publish_year ?? 0),
      summary: item.summary ?? "",
      authorId: item.authors?.id ?? "",
      authorName: item.authors?.name ?? "",
      periodName: item.period || item.authors?.period || "",
    }))
    .filter((item: any) => item.title && item.authorId && item.authorName);

  const clueReadyWorks = works.filter((work: any) =>
    work.genre && work.publishYear && work.periodName &&
    safeSummary(work.summary, [work.title, work.authorName])
  );
  const clueReadyAuthors = new Set(clueReadyWorks.map((work: any) => work.authorId)).size;

  let bestScore = 0;
  let totalGames = 0;
  const secret = current ? await getAppwriteSessionSecret() : null;
  if (current && secret) {
    const tables = new TablesDB(createAppwriteSessionClient(secret));
    const history = await tables.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "game_scores",
      queries: [Query.equal("user_id", current.user.id), Query.orderDesc("score"), Query.limit(100)],
    });
    bestScore = history.rows.reduce((best: number, row: any) => Math.max(best, Number(row.score ?? 0)), 0);
    totalGames = history.total ?? history.rows.length;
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
