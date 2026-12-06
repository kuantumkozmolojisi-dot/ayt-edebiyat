import { BookOpenText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryPeriods, getHistoryTopics } from "@/lib/history-queries";
import { HistoryCurriculumMap } from "@/components/history-curriculum-map";
import { HistoryCourseExplorer } from "@/components/history-course-explorer";
import { HistoryLevelSwitch } from "@/components/history-level-switch";
import { parseHistoryLevel } from "@/lib/history-level";
import { HISTORY_CURRICULUM_TOPIC_COUNT } from "@/lib/history-curriculum";
import { HISTORY_QUESTION_BANK } from "@/lib/history-question-bank";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Tarih Konu Anlatımları", description: "Ünite, konu ve kaynak doğrulama durumuna göre düzenlenmiş YKS Tarih ders kataloğu." };

export default async function HistoryTopicsPage({ searchParams }: { searchParams?: { duzey?: string } }) {
  const level = parseHistoryLevel(searchParams?.duzey);
  const levelLabel = level.toUpperCase();
  const [periods, topics] = await Promise.all([getHistoryPeriods(), getHistoryTopics()]);
  const practiceSlugs = Object.keys(HISTORY_QUESTION_BANK).filter((slug) => (HISTORY_QUESTION_BANK[slug]?.length ?? 0) > 0);

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <PageHeading
        eyebrow="TARİH ÇALIŞMA MERKEZİ"
        title={levelLabel + " Tarih Konu Anlatımları"}
        description="Üniteleri aç, konu başlıklarını incele ve mevcut ders içeriklerine doğrudan geç. TYT temel anlatımı ile AYT derinleştirmesi aynı kaynaklı ders içinde birbirini tamamlar."
        icon={<BookOpenText />}
        meta={topics.length + " mevcut ders · " + periods.length + " ünite"}
      />

      <HistoryLevelSwitch active={level} hrefFor={(next) => "/tarih/konular?duzey=" + next} />

      <HistoryCourseExplorer periods={periods} topics={topics} activeLevel={level} practiceSlugs={practiceSlugs} />

      {topics.length < HISTORY_CURRICULUM_TOPIC_COUNT ? <HistoryCurriculumMap publishedTopics={topics} /> : null}
      <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-sm leading-6 text-slate-700 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-slate-300">
        TYT bölümleri temel bilgi ve neden-sonuç ilişkilerini, AYT bölümleri daha derin tarihsel bağlamı hedefler. Bu etiketler ilgili yılın kesin ÖSYM konu listesi anlamına gelmez. Ünite sayaçları yalnızca gerçekten açılabilen dersleri sayar; hazırlık haritasındaki başlıklar yayımlanmış konu yerine geçmez.
      </div>
    </div>
  );
}
