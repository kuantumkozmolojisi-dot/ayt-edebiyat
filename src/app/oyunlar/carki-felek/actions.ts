"use server";

import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

const OPTION_KEYS = ["A", "B", "C", "D", "E"] as const;
type QuestionRow = Record<string, any> & { $id: string };

export type WheelCategoryFilter = {
  kind: "period" | "topic" | "general";
  id: string | null;
  label: string;
};

function validRowId(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(value);
}

async function publishedQuestions() {
  const response = await createAppwritePublicTables().listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "questions",
    queries: [
      Query.equal("published", true),
      Query.equal("source_verified", true),
      Query.equal("needs_review", false),
      Query.limit(100),
    ],
  });
  return response.rows as QuestionRow[];
}

export async function getWheelQuestionAction(
  category: WheelCategoryFilter,
  usedQuestionIds: string[],
) {
  if (!category || !["period", "topic", "general"].includes(category.kind)) {
    return { ok: false as const, error: "Çark kategorisi geçersiz." };
  }
  if (category.kind !== "general" && !validRowId(category.id)) {
    return { ok: false as const, error: "Kategori bilgisi geçersiz." };
  }

  try {
    const tables = createAppwritePublicTables();
    const used = new Set((Array.isArray(usedQuestionIds) ? usedQuestionIds : [])
      .filter(validRowId).slice(0, 100));

    let topicIds: string[] | null = null;
    if (category.kind === "period") {
      const period = await tables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "literary_periods", rowId: category.id! });
      const topicResponse = await tables.listRows({
        databaseId: APPWRITE_DATABASE_ID,
        tableId: "topics",
        queries: [Query.equal("parent_id", period.$id), Query.equal("published", true), Query.limit(100)],
      });
      topicIds = topicResponse.rows.map((row: any) => row.$id);
    } else if (category.kind === "topic") {
      topicIds = [category.id!];
    }

    let candidates = await publishedQuestions();
    if (topicIds) candidates = candidates.filter((question) => topicIds!.includes(String(question.topic_id ?? "")));
    candidates = candidates.filter((question) =>
      !used.has(question.$id) &&
      [question.option_a, question.option_b, question.option_c, question.option_d, question.option_e]
        .every((value) => typeof value === "string" && value.trim().length > 0) &&
      OPTION_KEYS.includes(String(question.correct_option ?? "").trim() as typeof OPTION_KEYS[number]) &&
      typeof question.body === "string" && question.body.trim().length > 0
    );

    let fallback = false;
    if (!candidates.length && topicIds) {
      candidates = (await publishedQuestions()).filter((question) =>
        !used.has(question.$id) &&
        [question.option_a, question.option_b, question.option_c, question.option_d, question.option_e]
          .every((value) => typeof value === "string" && value.trim().length > 0)
      );
      fallback = true;
    }
    if (!candidates.length) return { ok: false as const, error: "Bu tur için yeni soru kalmadı. Oyunu bitirip yeni tur başlatabilirsin." };

    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    const topic = selected.topic_id
      ? await tables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "topics", rowId: selected.topic_id }).catch(() => null)
      : null;
    const period = topic?.parent_id
      ? await tables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "literary_periods", rowId: topic.parent_id }).catch(() => null)
      : null;

    return {
      ok: true as const,
      data: {
        question: {
          id: selected.$id,
          body: selected.body,
          options: [selected.option_a, selected.option_b, selected.option_c, selected.option_d, selected.option_e],
          difficulty: selected.difficulty as "easy" | "medium" | "hard",
          sourceTitle: selected.source_title,
          sourceUrl: selected.source_url,
        },
        categoryLabel: period?.name ?? topic?.title ?? "Genel Edebiyat",
        fallback,
      },
    };
  } catch (error) {
    return { ok: false as const, error: error instanceof Error ? error.message : "Soru yüklenemedi." };
  }
}

export async function useWheelFiftyFiftyAction(questionId: string) {
  if (!validRowId(questionId)) return { ok: false as const, error: "Soru bilgisi geçersiz." };
  try {
    const question = await createAppwritePublicTables().getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "questions",
      rowId: questionId,
    });
    if (!question.published || !question.source_verified || question.needs_review) {
      return { ok: false as const, error: "Joker şu anda kullanılamıyor." };
    }
    const correct = String(question.correct_option).trim();
    const wrong = OPTION_KEYS.filter((option) => option !== correct);
    for (let index = wrong.length - 1; index > 0; index--) {
      const swap = Math.floor(Math.random() * (index + 1));
      [wrong[index], wrong[swap]] = [wrong[swap], wrong[index]];
    }
    return { ok: true as const, eliminatedOptions: wrong.slice(0, 2) };
  } catch {
    return { ok: false as const, error: "Joker şu anda kullanılamıyor." };
  }
}

export async function submitWheelAnswerAction(questionId: string, selectedOption: string | null) {
  if (!validRowId(questionId)) return { ok: false as const, error: "Soru bilgisi geçersiz." };
  if (selectedOption !== null && !OPTION_KEYS.includes(selectedOption as typeof OPTION_KEYS[number])) {
    return { ok: false as const, error: "Cevap seçeneği geçersiz." };
  }
  try {
    const question = await createAppwritePublicTables().getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "questions",
      rowId: questionId,
    });
    if (!question.published || !question.source_verified || question.needs_review) {
      return { ok: false as const, error: "Bu soru artık kullanılamıyor. Yeni tur başlat." };
    }
    const correctOption = String(question.correct_option).trim();
    let optionExplanations: Record<string, string> = {};
    try {
      optionExplanations = typeof question.option_explanations === "string"
        ? JSON.parse(question.option_explanations)
        : question.option_explanations ?? {};
    } catch {}
    return {
      ok: true as const,
      data: {
        isCorrect: selectedOption !== null && selectedOption === correctOption,
        correctOption,
        selectedOption,
        explanation: question.explanation ?? "",
        optionExplanations,
        sourceTitle: question.source_title,
        sourceUrl: question.source_url,
      },
    };
  } catch {
    return { ok: false as const, error: "Bu soru artık kullanılamıyor. Yeni tur başlat." };
  }
}
