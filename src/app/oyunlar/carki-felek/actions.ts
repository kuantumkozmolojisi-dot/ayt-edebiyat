"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const OPTION_KEYS = ["A", "B", "C", "D", "E"] as const;

export type WheelCategoryFilter = {
  kind: "period" | "topic" | "general";
  id: string | null;
  label: string;
};

function relationName(value: unknown): string | null {
  if (Array.isArray(value)) {
    const first = value[0] as { name?: string; title?: string } | undefined;
    return first?.name ?? first?.title ?? null;
  }
  if (value && typeof value === "object") {
    const item = value as { name?: string; title?: string };
    return item.name ?? item.title ?? null;
  }
  return null;
}

export async function getWheelQuestionAction(
  category: WheelCategoryFilter,
  usedQuestionIds: string[]
) {
  if (!category || !["period", "topic", "general"].includes(category.kind)) {
    return { ok: false as const, error: "Çark kategorisi geçersiz." };
  }
  if (category.kind !== "general" && (!category.id || !UUID_PATTERN.test(category.id))) {
    return { ok: false as const, error: "Kategori bilgisi geçersiz." };
  }

  const used = Array.isArray(usedQuestionIds)
    ? usedQuestionIds.filter((id) => typeof id === "string" && UUID_PATTERN.test(id)).slice(0, 10)
    : [];

  const supabase = await createSupabaseServerClient();
  const selectFields = "id, body, option_a, option_b, option_c, option_d, option_e, correct_option, difficulty, source_title, source_url, topics(title), periods(name)";

  async function loadCandidates(useCategory: boolean) {
    let query = supabase
      .from("questions")
      .select(selectFields)
      .eq("published", true)
      .eq("needs_review", false)
      .eq("source_verified", true);

    if (useCategory) {
      if (category.kind === "period") query = query.eq("period_id", category.id!);
      if (category.kind === "topic") query = query.eq("topic_id", category.id!);
      if (category.kind === "general") query = query.is("period_id", null).is("topic_id", null);
    }

    if (used.length) query = query.not("id", "in", `(${used.join(",")})`);
    const { data, error } = await query.limit(250);
    if (error) throw new Error("Soru havuzuna erişilemedi: " + error.message);
    return (data ?? []).filter((item) => [item.option_a, item.option_b, item.option_c, item.option_d, item.option_e].every((value) => typeof value === "string" && value.trim().length > 0) && ["A", "B", "C", "D", "E"].includes(String(item.correct_option ?? "")) && typeof item.body === "string" && item.body.trim().length > 0);
  }

  try {
    let candidates = await loadCandidates(true);
    let usedFallback = false;

    if (!candidates.length) {
      candidates = await loadCandidates(false);
      usedFallback = true;
    }
    if (!candidates.length) {
      return { ok: false as const, error: "Bu tur için yeni soru kalmadı. Oyunu bitirip yeni tur başlatabilirsin." };
    }

    const selected = candidates[Math.floor(Math.random() * candidates.length)];
    const actualCategory = relationName(selected.periods) ?? relationName(selected.topics) ?? "Genel Edebiyat";

    return {
      ok: true as const,
      data: {
        question: {
          id: selected.id,
          body: selected.body,
          options: [selected.option_a, selected.option_b, selected.option_c, selected.option_d, selected.option_e],
          difficulty: selected.difficulty as "easy" | "medium" | "hard",
          sourceTitle: selected.source_title,
          sourceUrl: selected.source_url
        },
        categoryLabel: actualCategory,
        fallback: usedFallback
      }
    };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Soru yüklenemedi."
    };
  }
}

export async function getWheelFiftyFiftyEliminationAction(questionId: string) {
  if (!UUID_PATTERN.test(questionId)) return { ok: false as const, error: "Soru bilgisi geçersiz." };
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("questions")
    .select("correct_option")
    .eq("id", questionId)
    .eq("published", true)
    .eq("needs_review", false)
    .eq("source_verified", true)
    .maybeSingle();

  if (error || !data) return { ok: false as const, error: "Joker şu anda kullanılamıyor." };
  const correct = String(data.correct_option).trim();
  const wrong = OPTION_KEYS.filter((option) => option !== correct);
  for (let index = wrong.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [wrong[index], wrong[swap]] = [wrong[swap], wrong[index]];
  }
  return { ok: true as const, eliminatedOptions: wrong.slice(0, 2) };
}

export async function submitWheelAnswerAction(questionId: string, selectedOption: string | null) {
  if (!UUID_PATTERN.test(questionId)) return { ok: false as const, error: "Soru bilgisi geçersiz." };
  if (selectedOption !== null && !OPTION_KEYS.includes(selectedOption as typeof OPTION_KEYS[number])) {
    return { ok: false as const, error: "Cevap seçeneği geçersiz." };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("questions")
    .select("correct_option, explanation, option_explanations, source_title, source_url")
    .eq("id", questionId)
    .eq("published", true)
    .eq("needs_review", false)
    .eq("source_verified", true)
    .maybeSingle();

  if (error || !data) return { ok: false as const, error: "Bu soru artık kullanılamıyor. Yeni tur başlat." };

  const correctOption = String(data.correct_option).trim();
  return {
    ok: true as const,
    data: {
      isCorrect: selectedOption !== null && selectedOption === correctOption,
      correctOption,
      selectedOption,
      explanation: data.explanation ?? "",
      optionExplanations: data.option_explanations ?? {},
      sourceTitle: data.source_title,
      sourceUrl: data.source_url
    }
  };
}
