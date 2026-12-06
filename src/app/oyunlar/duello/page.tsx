import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { DuelLobby } from "@/components/duel-lobby";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Canlı Düello | AYT Edebiyat",
  description: "AYT Edebiyat veya TYT Biyoloji seç; oyuncu sayısını belirle ve canlı düelloda aynı soruları birlikte çöz."
};

type QuestionCount = { all: number; easy: number; medium: number; hard: number };
type Subject = "ayt_edebiyat" | "tyt_biyoloji";
type Period = { id: string; name: string; sort_order: number };
type Topic = { id: string; title: string; period_id: string; sort_order: number };

function emptyCounts(): QuestionCount { return { all: 0, easy: 0, medium: 0, hard: 0 }; }

export default async function DuelLobbyPage() {
  const [current, supabase] = await Promise.all([getCurrentUser(), Promise.resolve(createSupabaseServerClient())]);
  const [{ data: periodRows }, { data: topicRows }, { data: questionRows, error: questionError }, { data: historyRows }] = await Promise.all([
    supabase.from("periods").select("id, name, sort_order").eq("published", true).order("sort_order"),
    supabase.from("topics").select("id, title, period_id, sort_order").eq("published", true).order("sort_order"),
    supabase.from("questions").select("subject, period_id, topic_id, difficulty")
      .eq("published", true).eq("needs_review", false).eq("source_verified", true),
    current ? supabase.rpc("get_my_duel_history", { p_limit: 10 }) : Promise.resolve({ data: [] })
  ]);

  if (questionError) console.error("Düello soru havuzu okunamadı:", questionError.message);

  const periodCounts = new Map<string, QuestionCount>();
  const topicCounts = new Map<string, QuestionCount>();
  const literatureCounts = emptyCounts();
  const biologyCounts = emptyCounts();
  const increment = (map: Map<string, QuestionCount>, key: string | null, difficulty: string) => {
    if (!key) return;
    const counts = map.get(key) ?? emptyCounts();
    counts.all += 1;
    if (difficulty === "easy" || difficulty === "medium" || difficulty === "hard") counts[difficulty] += 1;
    map.set(key, counts);
  };

  for (const question of questionRows ?? []) {
    const counts = question.subject === "tyt_biyoloji" ? biologyCounts : literatureCounts;
    counts.all += 1;
    const difficulty = question.difficulty as "easy" | "medium" | "hard";
    if (difficulty === "easy" || difficulty === "medium" || difficulty === "hard") {
      counts[difficulty] += 1;
    }
    if (question.subject === "ayt_edebiyat") {
      increment(periodCounts, question.period_id, question.difficulty);
      increment(topicCounts, question.topic_id, question.difficulty);
    }
  }

  const periods = ((periodRows ?? []) as Period[])
    .map((period) => ({ ...period, counts: periodCounts.get(period.id) ?? emptyCounts() }))
    .filter((period) => period.counts.all >= 5);
  const topics = ((topicRows ?? []) as Topic[])
    .map((topic) => ({ ...topic, counts: topicCounts.get(topic.id) ?? emptyCounts() }))
    .filter((topic) => topic.counts.all >= 5);

  return <div className="mx-auto max-w-6xl space-y-8 pb-10">
    <DuelLobby loadError={Boolean(questionError)} isAuthenticated={Boolean(current)} literatureCounts={literatureCounts} biologyCounts={biologyCounts} periods={periods} topics={topics} history={(historyRows ?? []) as any[]}/>
  </div>;
}
