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
  submittedAnswers: Record<string, string>,
  elapsedSeconds: number
) {
  if (!/^[0-9a-f-]{36}$/i.test(quizId) || !submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Geçersiz test gönderimi.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  // Guests can complete and receive a score; only signed-in users get a saved history entry.

  const { data: quiz, error: quizError } = await supabase
    .from("quizzes")
    .select("id, slug, duration_minutes")
    .eq("id", quizId)
    .eq("published", true)
    .maybeSingle();
  if (quizError || !quiz) throw new Error("Test bulunamadı veya yayında değil.");

  const { data: links, error: questionError } = await supabase
    .from("quiz_questions")
    .select("question_id, questions!inner(id, correct_option, explanation, option_explanations, option_a, option_b, option_c, option_d, option_e)")
    .eq("quiz_id", quiz.id)
    .eq("questions.published", true);
  if (questionError) throw new Error(questionError.message);

  const questions = (links ?? [])
    .map((row: any) => Array.isArray(row.questions) ? row.questions[0] : row.questions)
    .filter(Boolean);
  if (questions.length === 0) throw new Error("Bu testte henüz soru bulunmuyor.");

  const questionIds = new Set(questions.map((question: any) => question.id));
  for (const [questionId, option] of Object.entries(submittedAnswers)) {
    if (!questionIds.has(questionId) || !validOptions.has(option)) {
      throw new Error("Gönderilen cevaplardan biri geçersiz.");
    }
  }

  const answerRows = questions.map((question: any) => {
    const selected = submittedAnswers[question.id] ?? null;
    return {
      question_id: question.id,
      selected_option: selected,
      is_correct: selected !== null && selected === question.correct_option
    };
  });

  const correct = answerRows.filter((answer: any) => answer.is_correct).length;
  const wrong = answerRows.filter((answer: any) => answer.selected_option !== null && !answer.is_correct).length;
  const blank = answerRows.length - correct - wrong;
  const net = correct - wrong / 4;
  const duration = Math.max(0, Math.min(quiz.duration_minutes * 60, Math.floor(Number(elapsedSeconds) || 0)));

  if (!user) {
    return {
      correct,
      wrong,
      blank,
      net,
      saved: false,
      questionResults: Object.fromEntries(questions.map((question: any) => [
        question.id,
        {
          correctOption: question.correct_option,
          selectedOption: submittedAnswers[question.id] ?? null,
          correctText: question[`option_${String(question.correct_option).toLowerCase()}`],
          selectedText: submittedAnswers[question.id] ? question[`option_${String(submittedAnswers[question.id]).toLowerCase()}`] : null,
          explanation: question.explanation,
          optionExplanations: question.option_explanations ?? {}
        }
      ]))
    };
  }

  const finishedAt = new Date();
  const startedAt = new Date(finishedAt.getTime() - duration * 1000);
  const { data: attempt, error: attemptError } = await supabase
    .from("attempts")
    .insert({
      user_id: user.id,
      quiz_id: quiz.id,
      started_at: startedAt.toISOString(),
      finished_at: finishedAt.toISOString(),
      duration_seconds: duration,
      correct_count: correct,
      wrong_count: wrong,
      blank_count: blank,
      net
    })
    .select("id")
    .single();
  if (attemptError || !attempt) throw new Error(attemptError?.message ?? "Test sonucu kaydedilemedi.");

  const { error: answersError } = await supabase.from("answers").insert(
    answerRows.map((answer: any) => ({
      attempt_id: attempt.id,
      question_id: answer.question_id,
      selected_option: answer.selected_option,
      is_correct: answer.is_correct
    }))
  );
  if (answersError) {
    const { error: cleanupError } = await supabase
      .from("attempts")
      .delete()
      .eq("id", attempt.id)
      .eq("user_id", user.id);
    if (cleanupError) {
      throw new Error("Cevaplar kaydedilemedi ve yarım kalan test kaydı temizlenemedi: " + cleanupError.message);
    }
    throw new Error("Cevaplar kaydedilemedi; yarım kalan test kaydı temizlendi. Tekrar deneyebilirsin.");
  }

  revalidatePath("/panel");
  return {
    correct,
    wrong,
    blank,
    net,
    saved: true,
    questionResults: Object.fromEntries(questions.map((question: any) => [
      question.id,
      {
        correctOption: question.correct_option,
        selectedOption: submittedAnswers[question.id] ?? null,
        correctText: question[`option_${String(question.correct_option).toLowerCase()}`],
        selectedText: submittedAnswers[question.id] ? question[`option_${String(submittedAnswers[question.id]).toLowerCase()}`] : null,
        explanation: question.explanation,
        optionExplanations: question.option_explanations ?? {}
      }
    ]))
  };
}
