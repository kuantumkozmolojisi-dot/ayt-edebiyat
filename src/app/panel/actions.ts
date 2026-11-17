"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const validOptions = new Set(["A", "B", "C", "D", "E"]);
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function toggleBookmark(kind: string, targetId: string) {
  const allowedKinds = new Set(["topic", "author", "work", "movement", "glossary", "question"]);
  if (!allowedKinds.has(kind) || !uuidPattern.test(targetId)) {
    throw new Error("Geçersiz favori kaydı.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Giriş yapmalısın.");

  const { data: existing, error: lookupError } = await supabase
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("kind", kind)
    .eq("target_id", targetId)
    .maybeSingle();
  if (lookupError) throw new Error("Favori kaydı kontrol edilemedi.");

  if (existing) {
    const { error } = await supabase.from("bookmarks").delete().eq("id", existing.id);
    if (error) throw new Error("Favori kaldırılamadı.");
  } else {
    const { error } = await supabase.from("bookmarks").insert({ user_id: user.id, kind, target_id: targetId });
    if (error) throw new Error("Favori kaydedilemedi.");
  }

  revalidatePath("/panel");
}

export async function saveQuizAttempt(
  quizId: string,
  submittedAnswers: Record<string, string>,
  elapsedSeconds: number
) {
  if (!uuidPattern.test(quizId) || !submittedAnswers || typeof submittedAnswers !== "object" || Array.isArray(submittedAnswers)) {
    throw new Error("Geçersiz test gönderimi.");
  }

  const entries = Object.entries(submittedAnswers);
  if (entries.length > 100 || entries.some(([questionId, option]) => !uuidPattern.test(questionId) || !validOptions.has(option))) {
    throw new Error("Gönderilen cevaplardan biri geçersiz.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error("Test sonucunu güvenli şekilde hesaplamak ve kaydetmek için önce giriş yapmalısın. Cevap anahtarı oturum açmamış ziyaretçilere gönderilmez.");
  }

  const safeElapsedSeconds = Number.isFinite(elapsedSeconds)
    ? Math.max(0, Math.min(24 * 60 * 60, Math.floor(elapsedSeconds)))
    : 0;

  const { data: savedResult, error: saveError } = await supabase.rpc("submit_quiz_attempt", {
    p_quiz_id: quizId,
    p_submitted_answers: submittedAnswers,
    p_elapsed_seconds: safeElapsedSeconds
  });

  if (saveError || !savedResult) {
    throw new Error(saveError?.message ?? "Test sonucu kaydedilemedi.");
  }

  revalidatePath("/panel");
  revalidatePath("/istatistikler");
  revalidatePath("/yanlislarim");
  return savedResult;
}
