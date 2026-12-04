"use server";

import { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { gradeAssessmentPreview } from "@/lib/assessment-grading";

export async function gradeHistoryAssessmentPreview(
  submittedAnswers: Record<string, string | null>,
  _elapsedSeconds: number
) {
  if (process.env.VERCEL_ENV === "production") throw new Error("Bu deneme henüz yayımlanmadı.");
  return gradeAssessmentPreview(
    HISTORY_EXAM_PREVIEW_20,
    submittedAnswers,
    "Tarih önizleme sonucu yalnızca bu oturumda gösterilir; öğrenci deneme geçmişine kaydedilmez."
  );
}
