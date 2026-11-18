"use server";

import { createClient } from "@supabase/supabase-js";

function createPublicSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
  );
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const ANSWER_LETTERS = ["A", "B", "C", "D", "E"] as const;

export type PeriodAnswerResult =
  | { ok: true; isCorrect: boolean; correctOption: number; explanation: string }
  | { ok: false; message: string };

export async function checkPeriodQuestionAnswer(
  questionId: string,
  selectedOption: number
): Promise<PeriodAnswerResult> {
  if (typeof questionId !== "string" || !UUID_PATTERN.test(questionId)) {
    return { ok: false, message: "Geçersiz soru." };
  }

  if (!Number.isInteger(selectedOption) || selectedOption < 0 || selectedOption > 4) {
    return { ok: false, message: "Geçersiz seçenek." };
  }

  const supabase = createPublicSupabaseClient();
  const { data, error } = await supabase
    .from("questions")
    .select("correct_option, explanation")
    .eq("id", questionId)
    .eq("published", true)
    .eq("source_verified", true)
    .maybeSingle();

  if (error || !data) {
    console.error("Dönem sorusu cevap kontrolü başarısız:", error?.message ?? "Soru bulunamadı");
    return { ok: false, message: "Cevap kontrol edilemedi. Lütfen tekrar dene." };
  }

  const correctOption = ANSWER_LETTERS.indexOf(
    String(data.correct_option ?? "").trim().toUpperCase() as (typeof ANSWER_LETTERS)[number]
  );

  if (correctOption < 0) {
    console.error("Dönem sorusunda geçersiz doğru cevap:", questionId);
    return { ok: false, message: "Bu sorunun cevap anahtarı henüz hazır değil." };
  }

  return {
    ok: true,
    isCorrect: selectedOption === correctOption,
    correctOption,
    explanation: data.explanation ?? ""
  };
}
