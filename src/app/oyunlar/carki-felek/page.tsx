import { Dices } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WheelOfLiterature } from "@/components/wheel-of-literature";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Çarkıfelek | AYT Edebiyat",
  description: "Çarkı çevir, AYT Edebiyat konusunu seç ve doğrulanmış sorularla puanını yükselt."
};

export const dynamic = "force-dynamic";

export default async function WheelGamePage() {
  const supabase = await createSupabaseServerClient();
  const [{ data: periods }, { data: standaloneTopics }, { data: questions }] = await Promise.all([
    supabase.from("periods").select("id, name, slug, sort_order").eq("published", true).order("sort_order"),
    supabase.from("topics").select("id, title, slug, period_id, sort_order").eq("published", true).is("period_id", null).order("sort_order"),
    supabase.from("questions").select("period_id, topic_id")
      .eq("published", true).eq("needs_review", false).eq("source_verified", true)
  ]);

  const periodCounts = new Map<string, number>();
  const topicCounts = new Map<string, number>();
  let generalCount = 0;

  for (const question of questions ?? []) {
    if (question.period_id) periodCounts.set(question.period_id, (periodCounts.get(question.period_id) ?? 0) + 1);
    else if (question.topic_id) topicCounts.set(question.topic_id, (topicCounts.get(question.topic_id) ?? 0) + 1);
    else generalCount += 1;
  }

  const categories = [
    ...((periods ?? []).map((period) => ({
      key: "period-" + period.id,
      kind: "period" as const,
      id: period.id,
      label: period.name,
      shortLabel: ({
        "islamiyet-oncesi": "İslamiyet\nÖncesi",
        "gecis-donemi": "Geçiş\nDönemi",
        "halk-edebiyati": "Halk\nEdebiyatı",
        "divan-edebiyati": "Divan\nEdebiyatı",
        "tanzimat": "Tanzimat",
        "servet-i-funun": "Servet-i\nFünun",
        "fecr-i-ati": "Fecr-i\nÂti",
        "milli-edebiyat": "Millî\nEdebiyat",
        "cumhuriyet": "Cumhuriyet"
      } as Record<string, string>)[period.slug] ?? period.name,
      questionCount: periodCounts.get(period.id) ?? 0
    })).filter((item) => item.questionCount > 0)),
    ...((standaloneTopics ?? []).map((topic) => ({
      key: "topic-" + topic.id,
      kind: "topic" as const,
      id: topic.id,
      label: topic.title,
      shortLabel: topic.slug === "soz-sanatlari" ? "Söz\nSanatları" : topic.title,
      questionCount: topicCounts.get(topic.id) ?? 0
    })).filter((item) => item.questionCount > 0)),
    ...(generalCount > 0 ? [{
      key: "general",
      kind: "general" as const,
      id: null,
      label: "Genel Edebiyat",
      shortLabel: "Genel\nEdebiyat",
      questionCount: generalCount
    }] : [])
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <PageHeading
        eyebrow="ŞANS · BİLGİ · HIZ"
        title="Çarkıfelek"
        description="Çarkın seçtiği edebiyat başlığındaki soruyu çöz, jokerlerini doğru zamanda kullan ve 10 turun sonunda en yüksek puanına ulaş."
        icon={<Dices />}
        meta={`${categories.length} aktif kategori`}
      />
      {categories.length >= 2 ? (
        <WheelOfLiterature categories={categories} />
      ) : (
        <div className="rounded-2xl border border-dashed p-8 text-center">
          <p className="font-bold">Çark için yeterli doğrulanmış kategori bulunamadı.</p>
          <p className="mt-2 text-sm text-muted-foreground">Soru havuzu genişledikçe oyun burada açılacak.</p>
        </div>
      )}
    </div>
  );
}
