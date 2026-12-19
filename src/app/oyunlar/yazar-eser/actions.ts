"use server";

import { revalidatePath } from "next/cache";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables, createAppwriteSessionClient, getAppwriteSessionSecret, Permission, Query, Role, TablesDB } from "@/lib/appwrite/server";
import { getCurrentUser } from "@/lib/auth";

type SubmittedAnswer = { workId: string; selectedAuthor: string };

function safeId(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(value);
}

export async function saveAuthorWorkGame(answers: SubmittedAnswer[]) {
  if (!Array.isArray(answers) || answers.length < 1 || answers.length > 10 ||
      answers.some((answer) => !safeId(answer?.workId) || typeof answer?.selectedAuthor !== "string" || answer.selectedAuthor.length > 100)) {
    throw new Error("Oyun cevapları geçersiz.");
  }

  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) return { saved: false as const };

  const publicTables = createAppwritePublicTables();
  const checked = await Promise.all(answers.map(async (answer) => {
    const work = await publicTables.getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "works",
      rowId: answer.workId,
    }).catch(() => null);
    if (!work || !work.published || !work.author_id) return false;
    const author = await publicTables.getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "authors",
      rowId: work.author_id,
    }).catch(() => null);
    if (!author || !author.published) return false;
    return answer.selectedAuthor === author.name || answer.selectedAuthor === author.$id;
  }));

  const correct = checked.filter(Boolean).length;
  const score = correct * 100;
  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const userId = current.user.id;
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "game_scores",
    rowId: (await import("appwrite")).ID.unique(),
    data: {
      user_id: userId,
      score,
      correct_count: correct,
      question_count: answers.length,
      streak_bonus: 0,
      created_at: new Date().toISOString(),
    },
    permissions: [
      Permission.read(Role.user(userId)),
      Permission.update(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ],
  });

  const history = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "game_scores",
    queries: [Query.equal("user_id", userId), Query.orderDesc("score"), Query.limit(100)],
  });
  const bestScore = history.rows.reduce((best: number, item: any) => Math.max(best, Number(item.score ?? 0)), 0);

  revalidatePath("/panel");
  revalidatePath("/oyunlar/yazar-eser");
  revalidatePath("/oyunlar/eser-dedektifi");
  return {
    saved: true as const,
    score,
    bestScore,
    totalGames: history.total || history.rows.length,
    correct,
    total: answers.length,
  };
}
