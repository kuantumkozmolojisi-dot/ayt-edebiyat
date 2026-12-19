import { AuthorWorkGame } from "@/components/author-work-game";
import { Puzzle } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { getWorks } from "@/lib/queries";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";

export const metadata = {
  title: "Yazar-Eser Eşleştirme Oyunu",
  description: "AYT Edebiyat yazar-eser eşleştirme oyunu. Bilgini test et, puan kazan ve rekorunu geliştir."
};

export default async function AuthorWorkGamePage() {
  const current = await getCurrentUser();
  const worksResult = await getWorks();
  const works = worksResult
    .map((item: any) => ({
      id: item.id,
      title: item.title,
      author: item.authors?.name ?? "",
    }))
    .filter((item: any) => item.title && item.author);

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
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeading eyebrow="EDEBİYAT OYUNLARI" title="Yazar–Eser Eşleştirme" description="Eserleri doğru yazarlarla eşleştir, serini koru ve kendi puan rekorunu geliştir." icon={<Puzzle />} meta={`${works.length} yayımlanmış eser havuzu`} />
      <AuthorWorkGame works={works} isAuthenticated={Boolean(current)} initialBestScore={bestScore} initialTotalGames={totalGames} />
    </div>
  );
}
