import { getCurrentUser } from "@/lib/auth";
import { createAppwriteAdminClient, APPWRITE_DATABASE_ID, Query, TablesDB } from "@/lib/appwrite/server";
import { DuelLobby } from "@/components/duel-lobby";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Canlı Düello | NETROTA",
  description: "NETROTA canlı çok oyunculu AYT Edebiyat düellosu.",
};

type CountSet = { all: number; easy: number; medium: number; hard: number };
type DataRow = Record<string, any> & { $id: string };

function emptyCounts(): CountSet {
  return { all: 0, easy: 0, medium: 0, hard: 0 };
}

async function listAllRows(db: TablesDB, tableId: string, filters: string[] = []) {
  const rows: DataRow[] = [];
  let cursor: string | null = null;
  for (let page = 0; page < 100; page += 1) {
    const response = await db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId,
      queries: [...filters, Query.limit(100), ...(cursor ? [Query.cursorAfter(cursor)] : [])],
    });
    const batch = response.rows as unknown as DataRow[];
    rows.push(...batch);
    if (batch.length < 100) break;
    cursor = batch[batch.length - 1].$id;
  }
  return rows;
}

export default async function DuelLobbyPage() {
  const current = await getCurrentUser();
  let totalCounts = emptyCounts();
  let periods: Array<{ id: string; name: string; sort_order: number; counts: CountSet }> = [];
  let topics: Array<{ id: string; title: string; period_id: string; sort_order: number; counts: CountSet }> = [];

  try {
    const db = new TablesDB(createAppwriteAdminClient());
    const [periodRows, topicRows, questionRows] = await Promise.all([
      listAllRows(db, "literary_periods", [Query.equal("published", true), Query.orderAsc("sort_order")]),
      listAllRows(db, "topics", [Query.equal("published", true), Query.equal("subject_id", "ayt-edebiyat"), Query.orderAsc("sort_order")]),
      listAllRows(db, "questions", [
        Query.equal("published", true),
        Query.equal("source_verified", true),
        Query.equal("needs_review", false),
        Query.equal("subject_id", "ayt-edebiyat"),
      ]),
    ]);

    const topicCounts = new Map<string, CountSet>();
    const periodCounts = new Map<string, CountSet>();
    const increment = (counts: CountSet, difficulty: string) => {
      counts.all += 1;
      if (difficulty === "easy" || difficulty === "medium" || difficulty === "hard") counts[difficulty] += 1;
    };

    const topicToPeriod = new Map(topicRows.map((topic) => [topic.$id, String(topic.parent_id ?? "")]));
    for (const question of questionRows) {
      const difficulty = String(question.difficulty ?? "");
      increment(totalCounts, difficulty);
      const topicId = String(question.topic_id ?? "");
      const periodId = topicToPeriod.get(topicId) ?? "";
      if (topicId) {
        const counts = topicCounts.get(topicId) ?? emptyCounts();
        increment(counts, difficulty);
        topicCounts.set(topicId, counts);
      }
      if (periodId) {
        const counts = periodCounts.get(periodId) ?? emptyCounts();
        increment(counts, difficulty);
        periodCounts.set(periodId, counts);
      }
    }

    periods = periodRows
      .map((row) => ({ id: row.$id, name: String(row.name), sort_order: Number(row.sort_order ?? 0), counts: periodCounts.get(row.$id) ?? emptyCounts() }))
      .filter((row) => row.counts.all >= 5);
    topics = topicRows
      .map((row) => ({ id: row.$id, title: String(row.title), period_id: String(row.parent_id ?? ""), sort_order: Number(row.sort_order ?? 0), counts: topicCounts.get(row.$id) ?? emptyCounts() }))
      .filter((row) => row.counts.all >= 5);
  } catch (error) {
    console.error("Düello soru havuzu Appwrite üzerinden yüklenemedi.", error);
    totalCounts = emptyCounts();
    periods = [];
    topics = [];
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-10">
      <DuelLobby
        isAuthenticated={Boolean(current)}
        totalCounts={totalCounts}
        periods={periods}
        topics={topics}
      />
    </div>
  );
}
