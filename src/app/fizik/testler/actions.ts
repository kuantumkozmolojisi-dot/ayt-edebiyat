"use server";

import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { gradeAssessmentPreview } from "@/lib/assessment-grading";

export async function gradePhysicsAssessmentPreview(
  submittedAnswers: Record<string, string | null>,
  _elapsedSeconds: number
) {
  if (process.env.VERCEL_ENV === "production") throw new Error("Bu deneme henüz yayımlanmadı.");
  return gradeAssessmentPreview(
    PHYSICS_EXAM_PREVIEW_20,
    submittedAnswers,
    "Fizik önizleme sonucu yalnızca bu oturumda gösterilir; öğrenci deneme geçmişine kaydedilmez."
  );
}
