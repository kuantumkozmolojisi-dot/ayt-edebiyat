"use server";

import { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import { gradeAssessmentPreview } from "@/lib/assessment-grading";

export async function gradeHistoryAssessmentPreview(
  submittedAnswers: Record<string, string | null>,
  _elapsedSeconds: number
) {
  if (!isAssessmentQuestionBankPublished(HISTORY_EXAM_PREVIEW_20)) throw new Error("Tarih denemesi yayın incelemesinden geçmedi.");
  return gradeAssessmentPreview(
    HISTORY_EXAM_PREVIEW_20,
    submittedAnswers,
    "Tarih deneme sonucu yalnızca bu oturumda gösterilir; Tarih soru standardı gereği kalıcı deneme geçmişine kaydedilmez."
  );
}
