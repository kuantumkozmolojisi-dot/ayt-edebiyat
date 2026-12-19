import { Dices } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { WheelOfLiterature } from "@/components/wheel-of-literature";
import { getPeriods, getTopics } from "@/lib/queries";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

export const metadata = {
  title: "Çarkıfelek | AYT Edebiyat",
  description: "Çarkı çevir, AYT Edebiyat konusunu seç ve doğrulanmış sorularla puanını yükselt."
};

export const dynamic = "force-dynamic";

export default async function WheelGamePage() {
  const [periods, allTopics, questionResponse] = await Promise.all([
    getPeriods(),
    getTopics(),
    createAppwritePublicTables().listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "questions",
      queries: [
        Query.equal("published", true),
        Query.equal("needs_review", false),
        Query.equal("source_verified", true),
        Query.limit(100),
      ],
    }),
  ]);
  const standaloneTopics = allTopics.filter((topic: any) => !topic.periods);
  const topicToPeriod = new Map(allTopics.filter((topic: any) => topic.periods).map((topic: any) => [
    topic.id,
    periods.find((period: any) => period.slug === topic.periods.slug)?.id ?? null,
  ]));
  const questions = questionResponse.rows ?? [];

  const periodCounts = new Map<string, number>();
  const topicCounts = new Map<string, number>();
  let generalCount = 0;

  for (const question of questions as any[]) {
    const topicId = String(question.topic_id ?? "");
    const periodId = topicToPeriod.get(topicId) as string | null;
    if (periodId) periodCounts.set(periodId, (periodCounts.get(periodId) ?? 0) + 1);
    else if (topicId) topicCounts.set(topicId, (topicCounts.get(topicId) ?? 0) + 1);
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
