"use server";

import biologyCellDivisionPreview from "@/lib/biology-cell-division-preview.json";

const letters = ["A", "B", "C", "D", "E"] as const;

export async function gradeCellDivisionPreview(
  submittedAnswers: Record<string, string | null>,
  elapsedSeconds: number
) {
  if (!submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Cevap verisi geçersiz.");
  }

  const allowedIds = new Set(biologyCellDivisionPreview.map((question) => question.id));
  for (const [questionId, selected] of Object.entries(submittedAnswers)) {
    if (!allowedIds.has(questionId)) throw new Error("Testte bulunmayan bir soru için cevap gönderildi.");
    if (selected !== null && !letters.includes(selected as (typeof letters)[number])) {
      throw new Error("Cevap seçeneklerinden biri geçersiz.");
    }
  }

  let correct = 0;
  let wrong = 0;
  let blank = 0;
  const questionResults: Record<string, {
    correctOption: string;
    selectedOption: string | null;
    correctText: string;
    selectedText: string | null;
    explanation: string;
    optionExplanations: Record<string, string>;
    sourceTitle: string;
    sourceUrl: string;
    questionType: string;
    learningObjective: string;
  }> = {};

  for (const question of biologyCellDivisionPreview) {
    const selectedOption = submittedAnswers[question.id] ?? null;
    const optionEntries = [
      ["A", question.option_a],
      ["B", question.option_b],
      ["C", question.option_c],
      ["D", question.option_d],
      ["E", question.option_e]
    ] as const;
    const correctText = optionEntries.find(([key]) => key === question.correct_option)?.[1] ?? "";
    const selectedText = selectedOption
      ? optionEntries.find(([key]) => key === selectedOption)?.[1] ?? null
      : null;

    if (!selectedOption) blank += 1;
    else if (selectedOption === question.correct_option) correct += 1;
    else wrong += 1;

    questionResults[question.id] = {
      correctOption: question.correct_option,
      selectedOption,
      correctText,
      selectedText,
      explanation: question.explanation,
      optionExplanations: question.option_explanations,
      sourceTitle: question.source_title,
      sourceUrl: question.source_url,
      questionType: question.question_type,
      learningObjective: question.learning_objective
    };
  }

  return {
    correct,
    wrong,
    blank,
    net: Math.round((correct - wrong / 4) * 100) / 100,
    saved: false,
    saveNotice: "Bu yayın öncesi önizlemede cevapların ve sonuçların öğrenci deneme geçmişine kaydedilmedi.",
    questionResults,
    elapsedSeconds: Math.max(0, Math.min(20 * 60, Math.floor(Number(elapsedSeconds) || 0)))
  };
}
