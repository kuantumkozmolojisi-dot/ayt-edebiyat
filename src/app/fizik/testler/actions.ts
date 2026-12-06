"use server";

import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import { gradeAssessmentPreview } from "@/lib/assessment-grading";

export async function gradePhysicsAssessmentPreview(
  submittedAnswers: Record<string, string | null>,
  _elapsedSeconds: number
) {
  if (!isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20)) throw new Error("Fizik denemesi yayın incelemesinden geçmedi.");
  return gradeAssessmentPreview(
    PHYSICS_EXAM_PREVIEW_20,
    submittedAnswers,
    "Fizik deneme sonucu yalnızca bu oturumda gösterilir; kalıcı öğrenci deneme geçmişine kaydedilmez."
  );
}
