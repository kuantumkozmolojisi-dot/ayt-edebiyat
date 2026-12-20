"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type SubmittedAnswer = { workId: string; selectedAuthor: string };

export async function saveAuthorWorkGame(answers: SubmittedAnswer[]) {
  if (!Array.isArray(answers) || answers.length < 1 || answers.length > 10) {
    throw new Error("Oyun cevapları geçersiz.");
  }

  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { saved: false as const };

  const { data, error } = await supabase.rpc("submit_author_work_game", {
    p_answers: answers
  });
  if (error || !data) {
    throw new Error(error?.message ?? "Oyun puanı kaydedilemedi.");
  }

  revalidatePath("/panel");
  revalidatePath("/oyunlar/yazar-eser");
  revalidatePath("/oyunlar/eser-dedektifi");
  return data;
}
