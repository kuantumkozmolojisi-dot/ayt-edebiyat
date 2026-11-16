"use server";

import { revalidatePath } from "next/cache";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type SubmittedAnswer = { workId: string; selectedAuthor: string };

export async function saveAuthorWorkGame(answers: SubmittedAnswer[]) {
  if (!Array.isArray(answers) || answers.length < 1 || answers.length > 10) {
    throw new Error("Oyun cevapları geçersiz.");
  }
  const ids = answers.map((answer) => answer?.workId);
  if (ids.some((id) => typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) || new Set(ids).size !== ids.length) {
    throw new Error("Oyun soru kimlikleri geçersiz.");
  }
  if (answers.some((answer) => typeof answer.selectedAuthor !== "string" || answer.selectedAuthor.length > 160)) {
    throw new Error("Oyun cevapları geçersiz.");
  }

  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { saved: false as const };

  const { data: works, error: worksError } = await supabase
    .from("works")
    .select("id, authors!inner(name)")
    .in("id", ids)
    .eq("published", true)
    .eq("authors.published", true);

  if (worksError) throw new Error("Oyun cevapları doğrulanamadı.");
  const authorByWork = new Map(
    (works ?? []).map((work: any) => [
      work.id,
      Array.isArray(work.authors) ? work.authors[0]?.name : work.authors?.name
    ])
  );
  if (authorByWork.size !== answers.length || answers.some((answer) => !authorByWork.has(answer.workId))) {
    throw new Error("Sorulardan biri artık yayında değil. Lütfen yeni tur başlat.");
  }

  let correctCount = 0;
  let streak = 0;
  let streakBonus = 0;
  let score = 0;
  for (const answer of answers) {
    if (answer.selectedAuthor === authorByWork.get(answer.workId)) {
      correctCount++;
      streak++;
      score += 10;
      if (streak % 3 === 0) {
        score += 5;
        streakBonus += 5;
      }
    } else {
      streak = 0;
    }
  }

  const { error: insertError } = await supabase.from("game_scores").insert({
    user_id: user.id,
    score,
    correct_count: correctCount,
    question_count: answers.length,
    streak_bonus: streakBonus
  });
  if (insertError) throw new Error("Oyun puanı hesabına kaydedilemedi.");

  const [{ data: best }, { count }] = await Promise.all([
    supabase.from("game_scores").select("score").eq("user_id", user.id).order("score", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("game_scores").select("id", { count: "exact", head: true }).eq("user_id", user.id)
  ]);

  revalidatePath("/panel");
  revalidatePath("/oyunlar/yazar-eser");
  return {
    saved: true as const,
    score,
    correctCount,
    streakBonus,
    bestScore: best?.score ?? score,
    totalGames: count ?? 1
  };
}
