"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const validOptions = new Set(["A", "B", "C", "D", "E"]);

export async function toggleBookmark(kind: string, targetId: string) {
  const allowedKinds = new Set(["topic", "author", "work", "movement", "glossary", "question"]);
  if (!allowedKinds.has(kind) || !/^[0-9a-f-]{36}$/i.test(targetId)) {
    throw new Error("Geçersiz favori kaydı.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Giriş yapmalısın.");

  const { data: existing, error: lookupError } = await supabase
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("kind", kind)
    .eq("target_id", targetId)
    .maybeSingle();
  if (lookupError) throw new Error(lookupError.message);

  if (existing) {
    const { error } = await supabase.from("bookmarks").delete().eq("id", existing.id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from("bookmarks").insert({ user_id: user.id, kind, target_id: targetId });
    if (error) throw new Error(error.message);
  }

  revalidatePath("/panel");
}

export async function saveQuizAttempt(
  quizId: string,
  submittedAnswers: Record<string, string | null>,
  elapsedSeconds: number
) {
  if (!/^[0-9a-f-]{36}$/i.test(quizId) || !submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Geçersiz test gönderimi.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: quiz, error: quizError } = await supabase
    .from("quizzes")
    .select("id, slug, duration_minutes")
    .eq("id", quizId)
    .eq("published", true)
    .maybeSingle();
  if (quizError || !quiz) throw new Error("Test bulunamadı veya yayında değil.");

  // Fetch only public question text and metadata. Answer keys are never read
  // from the exposed questions table, even by this server action.
  const { data: links, error: questionError } = await supabase
    .from("quiz_questions")
    .select("question_id, questions!inner(id, option_a, option_b, option_c, option_d, option_e, source_title, source_url, question_type, learning_objective)")
    .eq("quiz_id", quiz.id)
    .eq("questions.published", true)
    .eq("questions.source_verified", true)
    .eq("questions.needs_review", false)
    .not("questions.reviewed_at", "is", null)
    .not("questions.source_title", "is", null)
    .neq("questions.source_title", "")
    .ilike("questions.source_url", "https://%")
    .order("position");
  if (questionError) throw new Error(questionError.message);

  const questions = (links ?? [])
    .map((row: any) => Array.isArray(row.questions) ? row.questions[0] : row.questions)
    .filter(Boolean);
  if (questions.length === 0) throw new Error("Bu testte henüz soru bulunmuyor.");

  const questionIds = new Set(questions.map((question: any) => question.id));
  for (const [questionId, option] of Object.entries(submittedAnswers)) {
    if (!questionIds.has(questionId) || (option !== null && !validOptions.has(option))) {
      throw new Error("Gönderilen cevaplardan biri geçersiz.");
    }
  }

  // Always submit one entry per question. Unanswered questions are represented
  // explicitly as null so the database can validate a complete test attempt.
  const completeAnswers = Object.fromEntries(
    questions.map((question: any) => [question.id, submittedAnswers[question.id] ?? null])
  );
  const duration = Math.max(
    0,
    Math.min(quiz.duration_minutes * 60, Math.floor(Number(elapsedSeconds) || 0))
  );

  const rpcArgs = {
    p_quiz_id: quiz.id,
    p_submitted_answers: completeAnswers,
    p_elapsed_seconds: duration
  };
  const { data: result, error: resultError } = user
    ? await supabase.rpc("submit_quiz_attempt", rpcArgs)
    : await supabase.rpc("grade_guest_quiz_attempt", rpcArgs);

  if (resultError || !result) {
    throw new Error(resultError?.message ?? "Test sonucu hesaplanamadı.");
  }

  if (user) {
    revalidatePath("/panel");
    revalidatePath("/yanlislarim");
    revalidatePath("/yanlislarim/tekrar");
  }

  const questionById = new Map<string, any>(questions.map((question: any): [string, any] => [question.id, question]));
  return {
    ...result,
    questionResults: Object.fromEntries(Object.entries(result.questionResults ?? {}).map(([questionId, feedback]: [string, any]) => {
      const question = questionById.get(questionId);
      return [questionId, {
        ...feedback,
        sourceTitle: question?.source_title ?? null,
        sourceUrl: question?.source_url ?? null,
        questionType: question?.question_type ?? null,
        learningObjective: question?.learning_objective ?? null
      }];
    }))
  };
}


export async function checkWrongAnswerForReview(questionId: string, selectedOption: string) {
  if (!/^[0-9a-f-]{36}$/i.test(questionId) || !validOptions.has(selectedOption)) {
    throw new Error("Geçersiz soru cevabı.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Yanlışlarını tekrar çözmek için giriş yapmalısın.");

  // The database verifies that this question belongs to the signed-in user's
  // wrong-answer history before returning any answer-key material.
  const { data: feedbackRows, error: feedbackError } = await supabase.rpc("get_wrong_answer_feedback", {
    p_question_ids: [questionId]
  });
  const feedback = feedbackRows?.[0];
  if (feedbackError || !feedback) {
    throw new Error("Bu soru kişisel yanlış defterinde bulunmuyor veya artık erişilebilir değil.");
  }

  const { data: question, error: questionError } = await supabase
    .from("questions")
    .select("id, option_a, option_b, option_c, option_d, option_e")
    .eq("id", questionId)
    .eq("published", true)
    .maybeSingle();
  if (questionError || !question) throw new Error("Soru artık erişilebilir değil.");

  const correctOption = String(feedback.correct_option).trim();
  const selectedText = question[`option_${selectedOption.toLowerCase()}` as keyof typeof question];
  const correctText = question[`option_${correctOption.toLowerCase()}` as keyof typeof question];

  return {
    correct: selectedOption === correctOption,
    correctOption,
    correctText: String(correctText ?? ""),
    selectedOption,
    selectedText: String(selectedText ?? ""),
    explanation: feedback.explanation ?? "",
    optionExplanations: feedback.option_explanations ?? {}
  };
}
