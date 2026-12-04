import type { AssessmentQuestion } from "@/lib/assessment-question";

export type AssessmentPreviewResult = {
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  saved: false;
  saveNotice: string;
  questionResults: Record<string, {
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
  }>;
};

const allowedOptions = new Set(["A", "B", "C", "D", "E"]);

export function gradeAssessmentPreview(
  questions: AssessmentQuestion[],
  submittedAnswers: Record<string, string | null>,
  saveNotice: string
): AssessmentPreviewResult {
  if (!submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Cevap verileri okunamadı.");
  }
  if (Object.keys(submittedAnswers).length !== questions.length) {
    throw new Error("Test cevapları eksik veya hatalı.");
  }

  const knownIds = new Set(questions.map((question) => question.id));
  for (const [id, answer] of Object.entries(submittedAnswers)) {
    if (!knownIds.has(id) || (answer !== null && !allowedOptions.has(answer))) {
      throw new Error("Geçersiz soru veya seçenek gönderildi.");
    }
  }

  let correct = 0;
  let wrong = 0;
  let blank = 0;
  const questionResults: AssessmentPreviewResult["questionResults"] = {};

  for (const question of questions) {
    const selectedOption = submittedAnswers[question.id] ?? null;
    const correctIndex = question.correctOption.charCodeAt(0) - 65;
    const selectedIndex = selectedOption === null ? -1 : selectedOption.charCodeAt(0) - 65;
    const isCorrect = selectedOption === question.correctOption;
    if (selectedOption === null) blank += 1;
    else if (isCorrect) correct += 1;
    else wrong += 1;

    questionResults[question.id] = {
      correctOption: question.correctOption,
      selectedOption,
      correctText: question.options[correctIndex],
      selectedText: selectedIndex < 0 ? null : question.options[selectedIndex],
      explanation: question.explanation,
      optionExplanations: question.optionExplanations as Record<string, string>,
      sourceTitle: question.sourceTitle,
      sourceUrl: question.sourceUrl,
      questionType: question.questionType,
      learningObjective: question.learningObjective
    };
  }

  return {
    correct,
    wrong,
    blank,
    net: Math.round((correct - wrong / 4) * 100) / 100,
    saved: false,
    saveNotice,
    questionResults
  };
}
