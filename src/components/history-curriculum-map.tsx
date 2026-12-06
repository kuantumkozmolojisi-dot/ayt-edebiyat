import Link from "next/link";
import { ArrowUpRight, BookOpenText, LockKeyhole } from "lucide-react";
import type { HistoryTopic } from "@/lib/history-queries";
import { HISTORY_CURRICULUM, HISTORY_CURRICULUM_TOPIC_COUNT } from "@/lib/history-curriculum";

export function HistoryCurriculumMap({ publishedTopics }: { publishedTopics: HistoryTopic[] }) {
  const publishedBySlug = new Map(publishedTopics.map((topic) => [topic.slug, topic]));
  const publishedCount = HISTORY_CURRICULUM.reduce(
    (count, section) => count + section.topics.filter((topic) => publishedBySlug.has(topic.slug)).length,
    0
  );
  const plannedCount = HISTORY_CURRICULUM_TOPIC_COUNT - publishedCount;

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Kapsam haritası</p>
          <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">Geniş Tarih çalışma rotası</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            Konuları dönemler arasında bağlantı kurarak sırala. Yalnızca kaynak kontrolü ve editoryal incelemesi tamamlanan dersler açılır.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-violet-800 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200">{publishedCount} yayımlanmış ders</span>
          <span className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">{plannedCount} hazırlık başlığı</span>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {HISTORY_CURRICULUM.map((section, index) => {
          const sectionPublished = section.topics.filter((topic) => publishedBySlug.has(topic.slug)).length;
          return (
            <article key={section.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <header className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/40">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xs font-black text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{String(index + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{section.group}</p>
                  <h3 className="mt-1 font-black leading-5">{section.title}</h3>
                </div>
                <span className="shrink-0 rounded-full border border-slate-200 px-2 py-1 text-[10px] font-bold text-slate-500 dark:border-slate-700">{sectionPublished}/{section.topics.length}</span>
              </header>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {section.topics.map((item) => {
                  const isPublished = publishedBySlug.has(item.slug);
                  return (
                    <li key={item.slug}>
                      {isPublished ? (
                        <Link href={"/tarih/konular/" + item.slug} className="flex min-h-12 items-center gap-2.5 px-4 py-2.5 transition hover:bg-violet-50/70 dark:hover:bg-violet-400/5">
                          <BookOpenText className="h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
                          <span className="min-w-0 flex-1 text-sm font-semibold">{item.title}</span>
                          <span className="shrink-0 text-[10px] font-black text-violet-700 dark:text-violet-300">Yayında</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        </Link>
                      ) : (
                        <div aria-disabled="true" className="flex min-h-12 items-center gap-2.5 px-4 py-2.5">
                          <LockKeyhole className="h-4 w-4 shrink-0 text-slate-400" />
                          <span className="min-w-0 flex-1 text-sm text-slate-500 dark:text-slate-400">{item.title}</span>
                          <span className="shrink-0 text-[10px] font-semibold text-slate-400">Henüz yayımlanmadı</span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </div>
      <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
        Bu geniş çalışma rotası, MEB/OGM öğretim materyalleriyle karşılaştırılmış bir planlamadır; belirli bir yılın kesin ÖSYM konu listesi değildir.
        TYMM Tarih 9 programındaki üç ünite ve OGM materyalleri ayrı kapsam düzeyleridir.
        {" "}<a className="font-semibold text-violet-700 underline dark:text-violet-300" href="https://tymm.meb.gov.tr/ogretim-programlari/tarih-dersi/11" target="_blank" rel="noreferrer">MEB Tarih 9 programı</a>
        {" · "}<a className="font-semibold text-violet-700 underline dark:text-violet-300" href="https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Tarih&sinif=9" target="_blank" rel="noreferrer">OGM Tarih materyalleri</a>
      </p>
    </section>
  );
}
