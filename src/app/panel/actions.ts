"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { PREISLAMIC_PUBLIC_QUIZ } from "@/lib/preislamic-preview-quiz";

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

  if (quizId === PREISLAMIC_PUBLIC_QUIZ.id) {
    const previewQuestions: any[] = PREISLAMIC_PUBLIC_QUIZ.questions as any;
    const questionIds = new Set(previewQuestions.map((question) => question.id));
    for (const [questionId, option] of Object.entries(submittedAnswers)) {
      if (!questionIds.has(questionId) || !validOptions.has(option)) {
        throw new Error("Gönderilen cevaplardan biri geçersiz.");
      }
    }

    const correct = previewQuestions.filter((question) =>
      submittedAnswers[question.id] === question.correct_option
    ).length;
    const wrong = previewQuestions.filter((question) =>
      Boolean(submittedAnswers[question.id]) && submittedAnswers[question.id] !== question.correct_option
    ).length;
    const blank = previewQuestions.length - correct - wrong;

    return {
      correct,
      wrong,
      blank,
      net: correct - wrong / 4,
      saved: false,
      saveNotice: "Bu özel testin sonucu hesaplanır, ancak deneme geçmişine kaydedilmez.",
      questionResults: Object.fromEntries(previewQuestions.map((question) => {
        const selectedOption = submittedAnswers[question.id] ?? null;
        const optionText = (key: string | null) => key
          ? (question as any)[`option_${key.toLowerCase()}`]
          : null;
        return [question.id, {
          correctOption: question.correct_option,
          selectedOption,
          correctText: optionText(question.correct_option),
          selectedText: optionText(selectedOption),
          explanation: question.explanation,
          optionExplanations: question.option_explanations,
          sourceTitle: question.source_title,
          sourceUrl: question.source_url
        }] as [string, any];
      }))
    };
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
    .select("question_id, questions!inner(id, correct_option, explanation, option_explanations, option_a, option_b, option_c, option_d, option_e, source_title, source_url, question_type, learning_objective)")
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
          optionExplanations: question.option_explanations ?? {},
          sourceTitle: question.source_title ?? null,
          sourceUrl: question.source_url ?? null,
          questionType: question.question_type ?? null,
          learningObjective: question.learning_objective ?? null
        }
      ]))
    };
  }

  const { data: savedResult, error: saveError } = await supabase.rpc("submit_quiz_attempt", {
    p_quiz_id: quiz.id,
    p_submitted_answers: submittedAnswers,
    p_elapsed_seconds: duration
  });
  if (saveError || !savedResult) {
    throw new Error(saveError?.message ?? "Test sonucu kaydedilemedi.");
  }

  revalidatePath("/panel");
  revalidatePath("/yanlislarim");
  revalidatePath("/yanlislarim/tekrar");
  const questionById = new Map<string, any>(questions.map((question: any): [string, any] => [question.id, question]));
  const withSources = {
    ...savedResult,
    questionResults: Object.fromEntries(Object.entries(savedResult.questionResults ?? {}).map(([questionId, result]: [string, any]) => {
      const question = questionById.get(questionId) as any;
      return [questionId, {
        ...result,
        sourceTitle: question?.source_title ?? null,
        sourceUrl: question?.source_url ?? null,
        questionType: question?.question_type ?? null,
        learningObjective: question?.learning_objective ?? null
      }];
    }))
  };
  return withSources;
}


export async function checkWrongAnswerForReview(questionId: string, selectedOption: string) {
  if (!/^[0-9a-f-]{36}$/i.test(questionId) || !validOptions.has(selectedOption)) {
    throw new Error("Geçersiz soru cevabı.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Yanlışlarını tekrar çözmek için giriş yapmalısın.");

  const { data: previousWrong, error: historyError } = await supabase
    .from("answers")
    .select("id, attempts!inner(user_id)")
    .eq("question_id", questionId)
    .eq("is_correct", false)
    .eq("attempts.user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (historyError) throw new Error("Yanlış soru kaydın doğrulanamadı.");
  if (!previousWrong) throw new Error("Bu soru kişisel yanlış defterinde bulunmuyor.");

  const { data: question, error: questionError } = await supabase
    .from("questions")
    .select("id, correct_option, explanation, option_explanations, option_a, option_b, option_c, option_d, option_e")
    .eq("id", questionId)
    .eq("published", true)
    .maybeSingle();

  if (questionError || !question) throw new Error("Soru artık erişilebilir değil.");

  const correctOption = String(question.correct_option).trim();
  const selectedText = question[`option_${selectedOption.toLowerCase()}` as keyof typeof question];
  const correctText = question[`option_${correctOption.toLowerCase()}` as keyof typeof question];

  return {
    correct: selectedOption === correctOption,
    correctOption,
    correctText: String(correctText ?? ""),
    selectedOption,
    selectedText: String(selectedText ?? ""),
    explanation: question.explanation ?? "",
    optionExplanations: question.option_explanations ?? {}
  };
}
