"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

const validOptions = new Set(["A", "B", "C", "D", "E"]);

export async function checkPeriodQuickQuestion(questionId: string, selectedOption: string) {
  if (!/^[0-9a-f-]{36}$/i.test(questionId) || !validOptions.has(selectedOption)) {
    throw new Error("Geçersiz soru cevabı.");
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.rpc("check_public_period_question", {
    p_question_id: questionId,
    p_selected_option: selectedOption
  });

  if (error || !data) {
    throw new Error(error?.message ?? "Cevap kontrol edilemedi.");
  }

  return data as {
    isCorrect: boolean;
    correctOption: string;
    selectedOption: string;
    correctText: string;
    explanation: string;
    sourceTitle: string | null;
  };
}
