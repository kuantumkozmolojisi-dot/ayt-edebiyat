"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BookOpenText, ChevronDown, ChevronUp, CircleCheck, Filter, Search, Sparkles } from "lucide-react";
import type { HistoryPeriod, HistoryTopic } from "@/lib/history-queries";
import type { HistoryLevel } from "@/lib/history-level";

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}

export function HistoryCourseExplorer({
  periods,
  topics,
  activeLevel,
  practiceSlugs
}: {
  periods: HistoryPeriod[];
  topics: HistoryTopic[];
  activeLevel: HistoryLevel;
  practiceSlugs: string[];
}) {
  const [query, setQuery] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("Tümü");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(periods.slice(0, 2).map((period) => period.id)));

  const grouped = useMemo(() => {
    const needle = normalize(query.trim());
    return periods
      .map((period) => {
        const rows = topics
          .filter((topic) => topic.period_id === period.id)
          .filter((topic) => !needle || normalize([topic.title, topic.summary, period.title].join(" ")).includes(needle))
          .sort((a, b) => a.sort_order - b.sort_order || a.title.localeCompare(b.title, "tr"));
        return { period, rows };
      })
      .filter(({ period, rows }) => selectedPeriod === "Tümü" || period.id === selectedPeriod)
      .filter(({ rows }) => !query.trim() || rows.length > 0);
  }, [periods, topics, query, selectedPeriod]);

  const visibleCount = grouped.reduce((total, item) => total + item.rows.length, 0);
  const allExpanded = grouped.length > 0 && grouped.every(({ period }) => expanded.has(period.id));

  function togglePeriod(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleAll() {
    setExpanded((current) => {
      const next = new Set(current);
      if (allExpanded) grouped.forEach(({ period }) => next.delete(period.id));
      else grouped.forEach(({ period }) => next.add(period.id));
      return next;
    });
  }

  return (
    <section className="space-y-4" aria-label="Tarih dersleri ve üniteler">
      <div className="rounded-3xl border border-violet-200/80 bg-gradient-to-br from-[#f9f6ff] via-white to-[#eef7ff] p-5 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Ders kataloğu · {activeLevel.toUpperCase()}</p>
            <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">Üniteleri keşfet, konunu seç</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">Dersleri ünite ünite takip et. Her başlıkta kısa ön bilgiye göz at, konu anlatımını aç ve TYT temel bilgilerinden AYT yorum düzeyine ilerle. Yalnızca gerçekten yayımlanmış dersler bağlantı olarak gösterilir.</p>
          </div>
          <div className="flex gap-2">
            <div className="rounded-xl border border-white bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-lg font-black tabular-nums text-slate-950 dark:text-white">{periods.length}</p>
              <p className="text-[10px] font-bold text-slate-500">Ünite</p>
            </div>
            <div className="rounded-xl border border-white bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-lg font-black tabular-nums text-slate-950 dark:text-white">{topics.length}</p>
              <p className="text-[10px] font-bold text-slate-500">Ders</p>
            </div>
          </div>
        </div>
        <div className="mt-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(190px,.48fr)]">
          <label className="relative">
            <span className="sr-only">Konu veya ünite ara</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Konu, ünite veya kısa açıklama ara..." className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white" />
          </label>
          <label className="flex h-12 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
            <Filter className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="sr-only">Üniteye göre filtrele</span>
            <select value={selectedPeriod} onChange={(event) => setSelectedPeriod(event.target.value)} className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-700 outline-none dark:text-slate-200">
              <option value="Tümü">Bütün üniteler</option>
              {periods.map((period) => <option key={period.id} value={period.id}>{period.title}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-500" aria-live="polite">{visibleCount} konu gösteriliyor · {topics.length} mevcut ders</p>
          <button type="button" onClick={toggleAll} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-slate-800">
            {allExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            {allExpanded ? "Üniteleri kapat" : "Üniteleri aç"}
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-3" aria-label="Ders çalışma adımları">
        {[{n:"01",title:"Üniteyi seç",body:"Konuları tarihsel sırayla keşfet."},{n:"02",title:"Dersi oku",body:"Özet ve ayrıntılı anlatımı birlikte kullan."},{n:"03",title:"Kendini dene",body:"Varsa konuya özel alıştırmayla pekiştir."}].map((step) => <div key={step.n} className="flex items-start gap-3 rounded-xl border border-violet-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-black text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{step.n}</span><span><strong className="block text-xs font-black text-slate-900 dark:text-white">{step.title}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{step.body}</span></span></div>)}
      </div>

      {grouped.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {grouped.map(({ period, rows }, index) => {
            const isOpen = expanded.has(period.id);
            return (
              <article key={period.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-violet-200 dark:border-slate-800 dark:bg-slate-900">
                <button type="button" aria-expanded={isOpen} onClick={() => togglePeriod(period.id)} className="flex min-h-20 w-full items-center gap-3 p-4 text-left transition hover:bg-violet-50/60 dark:hover:bg-violet-400/5 sm:p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-sm font-black text-white shadow-md shadow-violet-600/15">{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-black uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{period.start_year && period.end_year ? period.start_year + "–" + period.end_year : "Ünite"}</span>
                    <span className="mt-0.5 block font-black leading-5 text-slate-950 dark:text-white">{period.title}</span>
                    <span className="mt-1 block text-[10px] font-semibold text-slate-400">Üniteyi aç · dersleri sırayla çalış</span>
                    <span className="mt-1 block text-xs font-semibold text-slate-500">{rows.length} ders</span>
                  </span>
                  {isOpen ? <ChevronUp className="h-5 w-5 shrink-0 text-violet-700 dark:text-violet-300" /> : <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />}
                </button>
                {isOpen ? (
                  <div className="border-t border-slate-100 dark:border-slate-800">
                    {period.summary ? <p className="px-4 pb-3 pt-3 text-xs leading-5 text-slate-500 sm:px-5">{period.summary}</p> : null}
                    {rows.length ? (
                      <ol className="divide-y divide-slate-100 dark:divide-slate-800">
                        {rows.map((topic) => {
                          const hasPractice = practiceSlugs.includes(topic.slug);
                          return (
                            <li key={topic.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:gap-3 sm:px-5">
                              <Link href={"/tarih/konular/" + topic.slug + "?duzey=" + activeLevel} className="flex min-w-0 flex-1 items-start gap-3 rounded-xl transition hover:bg-violet-50/60 dark:hover:bg-violet-400/5">
                                <BookOpenText className="mt-0.5 h-4 w-4 shrink-0 text-violet-600 dark:text-violet-300" />
                                <span className="min-w-0 flex-1">
                                  <span className="block text-sm font-black text-slate-900 dark:text-white">{topic.title}</span>
                                  <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-slate-500">{topic.summary}</span>
                                </span>
                              </Link>
                              <div className="flex flex-wrap items-center gap-1.5 pl-7 sm:pl-0">
                                <Link href={"/tarih/konular/" + topic.slug + "?duzey=" + activeLevel + "&tab=ozet"} className="inline-flex min-h-8 items-center rounded-lg border border-[#e4e8ed] bg-white px-2.5 text-[10px] font-extrabold text-[#4b5c72] hover:border-[#c8d3df]">Konu</Link>
                                {hasPractice ? (
                                  <Link href={"/tarih/konular/" + topic.slug + "?duzey=" + activeLevel + "#history-practice"} className="inline-flex min-h-8 items-center gap-1 rounded-lg bg-[#e9f3ea] px-2.5 text-[10px] font-extrabold text-[#386448] hover:bg-[#dcecdf]">
                                    <Sparkles className="h-3 w-3" /> Test · 10 soru
                                  </Link>
                                ) : (
                                  <span className="inline-flex min-h-8 items-center rounded-lg bg-slate-100 px-2.5 text-[10px] font-bold text-slate-400 dark:bg-slate-800">Test paketi yok</span>
                                )}
                                <span aria-disabled="true" title="Bu konu için henüz video kaynağı tanımlanmadı." className="inline-flex min-h-8 cursor-not-allowed items-center rounded-lg bg-slate-100 px-2.5 text-[10px] font-bold text-slate-400 dark:bg-slate-800">Video yakında</span>
                              </div>
                            </li>
                          );
                        })}
                      </ol>
                    ) : (
                      <p className="px-5 pb-5 text-sm text-slate-500">Bu ünitede şu an yayımlanmış bir konu anlatımı bulunmuyor. Hazırlık haritasındaki başlıklar içerik yerine geçmez.</p>
                    )}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-6 text-center text-sm leading-6 text-slate-600 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-slate-300">Aramana uygun bir ders bulunamadı. Arama kelimesini veya ünite filtresini değiştir.</div>
      )}
    </section>
  );
}
