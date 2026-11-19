import { advancedQuestionOverrides } from "./question-quality-overrides-advanced";
import { literatureAOverrides } from "./question-quality-overrides-literature-a";
import { literatureBOverrides } from "./question-quality-overrides-literature-b";
import { literatureCOverrides } from "./question-quality-overrides-literature-c";

export type QuestionQualityOverride = {
  correctOption: "A" | "B" | "C" | "D" | "E";
  body: string;
  options: [string, string, string, string, string];
  explanation: string;
  optionExplanations: Record<"A" | "B" | "C" | "D" | "E", string>;
  sourceTitle: string;
  sourceUrl: string;
};

export type QuestionWithQualityContent<T> = T & {
  body: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  explanation: string;
  option_explanations: Record<string, string>;
  source_title: string | null;
  source_url: string | null;
};

export const QUESTION_QUALITY_OVERRIDES: Record<string, QuestionQualityOverride> = {
  ...advancedQuestionOverrides,
  ...literatureAOverrides,
  ...literatureBOverrides,
  ...literatureCOverrides
};

export function applyQuestionQualityOverride<T extends { id: string; correct_option?: string }>(
  question: T
): QuestionWithQualityContent<T> {
  const override = QUESTION_QUALITY_OVERRIDES[question.id];
  if (!override) return question as QuestionWithQualityContent<T>;

  // The correct answer is deliberately kept at the same option position.
  // Fail closed if an override ever drifts from the authoritative database key.
  if (question.correct_option && question.correct_option !== override.correctOption) {
    throw new Error(`Soru ${question.id}: yeniden yazılan seçenekler doğru cevap anahtarıyla eşleşmiyor.`);
  }

  return {
    ...question,
    body: override.body,
    option_a: override.options[0],
    option_b: override.options[1],
    option_c: override.options[2],
    option_d: override.options[3],
    option_e: override.options[4],
    explanation: override.explanation,
    option_explanations: override.optionExplanations,
    source_title: override.sourceTitle,
    source_url: override.sourceUrl
  } as QuestionWithQualityContent<T>;
}
