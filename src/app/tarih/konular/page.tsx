import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getHistoryPeriods, getHistoryTopics } from "@/lib/history-queries";
import { HistoryCurriculumMap } from "@/components/history-curriculum-map";
import { HistoryLevelSwitch } from "@/components/history-level-switch";
import { parseHistoryLevel } from "@/lib/history-level";
import { HISTORY_CURRICULUM_TOPIC_COUNT } from "@/lib/history-curriculum";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = { title: "Tarih Konu Anlatımları", description: "Kaynak doğrulaması tamamlanmış YKS Tarih konu anlatımları ve geniş çalışma rotası." };

export default async function HistoryTopicsPage({ searchParams }: { searchParams?: { duzey?: string } }) {
  const level = parseHistoryLevel(searchParams?.duzey);
  const levelLabel = level.toUpperCase();
  const [periods, topics] = await Promise.all([getHistoryPeriods(), getHistoryTopics()]);
  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <PageHeading
        eyebrow="TARİH ÇALIŞMA MERKEZİ"
        title={levelLabel + " Tarih Konu Anlatımları"}
        description="Önce temel çerçeveyi kavra, ardından ayrıntılı anlatım ve sınav notlarıyla derinleş. Kaynak ve editör incelemesi tamamlanan dersler açılır."
        icon={<BookOpenText />}
        meta={topics.length + " yayımlanmış ders · " + periods.length + " yayımlanmış dönem"}
      />

      <HistoryLevelSwitch active={level} hrefFor={(next) => "/tarih/konular?duzey=" + next} />

      {periods.length ? <section className="space-y-4">
        <div><p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Yayındaki dersler</p><h2 className="mt-1 text-xl font-black">{levelLabel} konu listesi</h2></div>
        {periods.map((period, index) => {
          const rows = topics.filter((topic) => topic.period_id === period.id);
          return (
            <section key={period.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/40 sm:p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xs font-black text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1"><h2 className="font-black">{period.title}</h2>{period.summary ? <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-400">{period.summary}</p> : null}</div>
                <span className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[10px] font-bold text-slate-500 dark:border-slate-700">{rows.length} konu</span>
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {rows.map((topic, rowIndex) => (
                  <Link key={topic.id} href={"/tarih/konular/" + topic.slug + "?duzey=" + level} className="flex min-h-14 items-center gap-3 px-4 py-3 transition hover:bg-violet-50/60 dark:hover:bg-violet-400/5 sm:px-5">
                    <span className="text-xs font-bold tabular-nums text-slate-400">{String(rowIndex + 1).padStart(2, "0")}</span>
                    <span className="min-w-0 flex-1"><span className="block text-sm font-bold">{topic.title}</span>{topic.summary ? <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate-500">{topic.summary}</span> : null}</span>
                    <span className="hidden rounded-lg bg-violet-50 px-2 py-1 text-[10px] font-bold text-violet-800 dark:bg-violet-400/10 dark:text-violet-200 sm:inline">Özeti · Anlatımı · Notları</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-violet-700 dark:text-violet-300" />
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </section> : null}

      {topics.length < HISTORY_CURRICULUM_TOPIC_COUNT ? <HistoryCurriculumMap publishedTopics={topics} /> : null}
      <div className="rounded-2xl border border-violet-100 bg-violet-50/60 p-4 text-sm leading-6 text-slate-700 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-slate-300">
        TYT bölümleri temel bilgi ve neden-sonuç ilişkilerini, AYT bölümleri daha derin tarihsel bağlamı hedefler. Bu etiketler ilgili yılın kesin ÖSYM konu listesi anlamına gelmez.
      </div>
    </div>
  );
}
