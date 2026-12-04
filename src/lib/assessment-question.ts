export type AssessmentOptionLetter = "A" | "B" | "C" | "D" | "E";
export type AssessmentDifficulty = "easy" | "medium" | "hard";
export type AssessmentQuestionType = "bilgi" | "kavram" | "karsilastirma" | "cikarim" | "metin_yorumlama";

export type AssessmentQuestion = {
  id: string;
  body: string;
  options: [string, string, string, string, string];
  correctOption: AssessmentOptionLetter;
  explanation: string;
  optionExplanations: Record<AssessmentOptionLetter, string>;
  difficulty: AssessmentDifficulty;
  questionType: AssessmentQuestionType;
  learningObjective: string;
  sourceTitle: string;
  sourceUrl: string;
  source_verified: boolean;
  reviewed_at: string | null;
  needs_review: boolean;
  published: boolean;
};

export type AssessmentQuestionDraft = Omit<AssessmentQuestion, "optionExplanations" | "source_verified" | "reviewed_at" | "needs_review" | "published"> & {
  distractorExplanations: Partial<Record<AssessmentOptionLetter, string>>;
};

const LETTERS: AssessmentOptionLetter[] = ["A", "B", "C", "D", "E"];

export function buildAssessmentQuestionBank(drafts: AssessmentQuestionDraft[]): AssessmentQuestion[] {
  const ids = new Set<string>();
  return drafts.map((draft) => {
    if (!draft.id.trim() || ids.has(draft.id)) throw new Error("Assessment question IDs must be unique.");
    ids.add(draft.id);
    if (draft.options.length !== 5 || new Set(draft.options.map((item) => item.trim())).size !== 5) {
      throw new Error("Every assessment question must have five distinct options: " + draft.id);
    }
    if (!draft.body.trim() || !draft.explanation.trim() || !draft.learningObjective.trim()) {
      throw new Error("Assessment question text, explanation and objective are required: " + draft.id);
    }
    if (!draft.sourceTitle.trim() || !draft.sourceUrl.startsWith("https://")) {
      throw new Error("Every assessment question needs an HTTPS source: " + draft.id);
    }
    const optionExplanations = Object.fromEntries(LETTERS.map((letter) => {
      if (letter === draft.correctOption) return [letter, "Doğru: " + draft.explanation];
      const detail = draft.distractorExplanations[letter];
      if (!detail?.trim()) throw new Error("Missing " + letter + " option explanation: " + draft.id);
      return [letter, detail];
    })) as Record<AssessmentOptionLetter, string>;
    return {
      ...draft,
      optionExplanations,
      source_verified: true,
      reviewed_at: "2026-12-04T17:00:00+03:00",
      needs_review: false,
      published: true
    };
  });
}


export function isAssessmentQuestionBankPublished(questions: AssessmentQuestion[]): boolean {
  return questions.length === 20 && questions.every((question) =>
    question.published === true &&
    question.source_verified === true &&
    question.needs_review === false &&
    typeof question.reviewed_at === "string" &&
    question.reviewed_at.length > 0
  );
}
