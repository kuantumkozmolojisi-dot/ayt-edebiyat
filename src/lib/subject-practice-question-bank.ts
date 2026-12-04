import bank from "./subject-practice-question-bank.json";

export type SubjectPracticeQuestion = {
  id: string;
  subject: "Tarih" | "Fizik";
  topic: string;
  prompt: string;
  options: [string, string, string, string, string];
  answer: number;
  explanation: string;
  optionExplanations: [string, string, string, string, string];
  difficulty: "easy" | "medium" | "hard";
  questionType: "bilgi" | "kavram" | "yazar_eser" | "metin_yorumlama" | "siir_cozumleme" | "karsilastirma" | "cikarim";
  learningObjective: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceVerified: boolean;
  needsReview: boolean;
  published: boolean;
};

type SubjectPracticeBank = {
  history: SubjectPracticeQuestion[];
  physics: SubjectPracticeQuestion[];
};

const questionBank = bank as unknown as SubjectPracticeBank;

export const HISTORY_PRACTICE_TEST_QUESTIONS = questionBank.history;
export const PHYSICS_PRACTICE_TEST_QUESTIONS = questionBank.physics;
