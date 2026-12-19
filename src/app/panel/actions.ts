"use server";

import { revalidatePath } from "next/cache";
import {
  APPWRITE_DATABASE_ID,
  createAppwritePublicClient,
  createAppwriteSessionClient,
  getAppwriteSessionSecret,
  ID,
  Permission,
  Query,
  Role,
  TablesDB,
} from "@/lib/appwrite/server";
import { getCurrentUser } from "@/lib/auth";

const validOptions = new Set(["A", "B", "C", "D", "E"]);
const rowPermissions = (userId: string) => [
  Permission.read(Role.user(userId)),
  Permission.update(Role.user(userId)),
  Permission.delete(Role.user(userId)),
];

function parseOptionExplanations(value: unknown): Record<string, string> {
  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch {
      return {};
    }
  }
  return value && typeof value === "object" ? value as Record<string, string> : {};
}

export async function toggleBookmark(kind: string, targetId: string) {
  const allowedKinds = new Set(["topic", "author", "work", "movement", "glossary", "question"]);
  if (!allowedKinds.has(kind) || !/^[a-zA-Z0-9._-]{1,36}$/.test(targetId)) {
    throw new Error("Geçersiz favori kaydı.");
  }
  const current = await getCurrentUser();
  if (!current) throw new Error("Giriş yapmalısın.");
  const secret = await getAppwriteSessionSecret();
  if (!secret) throw new Error("Oturumun sona ermiş. Yeniden giriş yap.");
  const tables = new TablesDB(createAppwriteSessionClient(secret));

  const existing = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "favorites",
    queries: [Query.equal("user_id", current.user.id), Query.equal("item_type", kind), Query.equal("item_id", targetId), Query.limit(1)],
  });
  const row = existing.rows[0];
  if (row) {
    await tables.deleteRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "favorites", rowId: row.$id });
  } else {
    await tables.createRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "favorites",
      rowId: ID.unique(),
      data: { user_id: current.user.id, item_type: kind, item_id: targetId, created_at: new Date().toISOString() },
      permissions: rowPermissions(current.user.id),
    });
  }
  revalidatePath("/panel");
}

export async function saveQuizAttempt(
  quizId: string,
  submittedAnswers: Record<string, string>,
  elapsedSeconds: number
) {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(quizId) ||
      !submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Geçersiz test gönderimi.");
  }

  const publicTables = new TablesDB(createAppwritePublicClient());
  let quiz: any;
  try {
    quiz = await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "tests", rowId: quizId });
  } catch {
    throw new Error("Test bulunamadı veya yayında değil.");
  }
  if (!quiz.published) throw new Error("Test bulunamadı veya yayında değil.");

  const linkResponse = await publicTables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "test_questions",
    queries: [Query.equal("test_id", quizId), Query.orderAsc("sort_order"), Query.limit(100)],
  });
  const questions = await Promise.all((linkResponse.rows ?? []).map(async (link: any) => {
    try {
      return await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: link.question_id });
    } catch {
      return null;
    }
  }));
  const validQuestions = questions.filter((question: any) => question && question.published);
  if (!validQuestions.length) throw new Error("Bu testte henüz yayınlanmış soru bulunmuyor.");

  const questionIds = new Set(validQuestions.map((question: any) => question.$id));
  for (const [questionId, option] of Object.entries(submittedAnswers)) {
    if (!questionIds.has(questionId) || !validOptions.has(option)) {
      throw new Error("Gönderilen cevaplardan biri geçersiz.");
    }
  }

  const answerRows = validQuestions.map((question: any) => {
    const selected = submittedAnswers[question.$id] ?? null;
    return {
      question_id: question.$id,
      selected_option: selected,
      is_correct: selected !== null && selected === question.correct_option,
      is_blank: selected === null,
    };
  });

  const correct = answerRows.filter((answer) => answer.is_correct).length;
  const wrong = answerRows.filter((answer) => answer.selected_option !== null && !answer.is_correct).length;
  const blank = answerRows.length - correct - wrong;
  const net = correct - wrong / 4;
  const duration = Math.max(0, Math.min((Number(quiz.duration_minutes) || 0) * 60, Math.floor(Number(elapsedSeconds) || 0)));

  const resultFor = (question: any) => {
    const selected = submittedAnswers[question.$id] ?? null;
    return {
      correctOption: question.correct_option,
      selectedOption: selected,
      correctText: question[`option_${String(question.correct_option).toLowerCase()}`],
      selectedText: selected ? question[`option_${String(selected).toLowerCase()}`] : null,
      explanation: question.explanation ?? "",
      optionExplanations: parseOptionExplanations(question.option_explanations),
      sourceTitle: question.source_title ?? null,
      sourceUrl: question.source_url ?? null,
      questionType: question.question_type ?? null,
      learningObjective: question.learning_objective ?? null,
    };
  };

  const current = await getCurrentUser();
  if (!current) {
    return {
      correct, wrong, blank, net, saved: false,
      questionResults: Object.fromEntries(validQuestions.map((question: any) => [question.$id, resultFor(question)])),
    };
  }

  const secret = await getAppwriteSessionSecret();
  if (!secret) throw new Error("Oturumun sona ermiş. Sonucun kaydedilemedi.");
  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const userId = current.user.id;
  const attemptId = ID.unique();
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "quiz_attempts",
    rowId: attemptId,
    data: {
      user_id: userId,
      test_id: quizId,
      correct_count: correct,
      wrong_count: wrong,
      blank_count: blank,
      net,
      elapsed_seconds: duration,
      completed_at: new Date().toISOString(),
    },
    permissions: rowPermissions(userId),
  });

  await Promise.all(answerRows.map((answer) => tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "attempt_answers",
    rowId: ID.unique(),
    data: { attempt_id: attemptId, ...answer },
    permissions: rowPermissions(userId),
  })));

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "activity_days",
    rowId: ID.unique(),
    data: { user_id: userId, activity_date: today, minutes: Math.max(1, Math.ceil(duration / 60)) },
    permissions: rowPermissions(userId),
  });

  revalidatePath("/");
  revalidatePath("/panel");
  revalidatePath("/yanlislarim");
  revalidatePath("/yanlislarim/tekrar");
  return {
    correct, wrong, blank, net, saved: true,
    questionResults: Object.fromEntries(validQuestions.map((question: any) => [question.$id, resultFor(question)])),
  };
}

export async function checkWrongAnswerForReview(questionId: string, selectedOption: string) {
  if (!/^[a-zA-Z0-9._-]{1,36}$/.test(questionId) || !validOptions.has(selectedOption)) {
    throw new Error("Geçersiz soru cevabı.");
  }
  const current = await getCurrentUser();
  if (!current) throw new Error("Yanlışlarını tekrar çözmek için giriş yapmalısın.");
  const secret = await getAppwriteSessionSecret();
  if (!secret) throw new Error("Oturumun sona ermiş. Yeniden giriş yap.");
  const tables = new TablesDB(createAppwriteSessionClient(secret));

  const answerRows = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "attempt_answers",
    queries: [Query.equal("question_id", questionId), Query.equal("is_correct", false), Query.limit(100)],
  });
  if (!answerRows.rows.length) throw new Error("Bu soru kişisel yanlış defterinde bulunmuyor.");

  const ownedAttempts = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "quiz_attempts",
    queries: [Query.equal("user_id", current.user.id), Query.limit(100)],
  });
  const ownedIds = new Set(ownedAttempts.rows.map((row: any) => row.$id));
  const previousWrong = answerRows.rows.find((row: any) => ownedIds.has(row.attempt_id));
  if (!previousWrong) throw new Error("Bu soru kişisel yanlış defterinde bulunmuyor.");

  const question = await new TablesDB(createAppwritePublicClient()).getRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "questions",
    rowId: questionId,
  });
  const correctOption = String(question.correct_option).trim();
  const selectedText = question[`option_${selectedOption.toLowerCase()}`];
  const correctText = question[`option_${correctOption.toLowerCase()}`];
  return {
    correct: selectedOption === correctOption,
    correctOption,
    correctText: String(correctText ?? ""),
    selectedOption,
    selectedText: String(selectedText ?? ""),
    explanation: question.explanation ?? "",
    optionExplanations: parseOptionExplanations(question.option_explanations),
  };
}
