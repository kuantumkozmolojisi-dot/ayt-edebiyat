"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpenText, Search, SlidersHorizontal } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ReadingMode } from "@/components/reading-mode";

export type TopicSummaryItem = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  periods: { name: string; slug: string }[] | { name: string; slug: string } | null;
};

function getPeriodName(topic: TopicSummaryItem) {
  const relation = topic.periods;
  if (Array.isArray(relation)) return relation[0]?.name ?? "";
  return relation?.name ?? "";
}

export function TopicSummaryLibrary({ topics }: { topics: TopicSummaryItem[] }) {
  const [search, setSearch] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState("all");

  const periods = useMemo(
    () => Array.from(new Set(topics.map((topic) => getPeriodName(topic)).filter(Boolean))).sort((a, b) => a.localeCompare(b, "tr")),
    [topics]
  );

  const filteredTopics = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("tr-TR");
    return topics.filter((topic) => {
      const periodName = getPeriodName(topic);
      const matchesPeriod = selectedPeriod === "all" || periodName === selectedPeriod;
      const searchable = [topic.title, periodName, topic.summary ?? ""].join(" ").toLocaleLowerCase("tr-TR");
      return matchesPeriod && (!query || searchable.includes(query));
    });
  }, [topics, search, selectedPeriod]);

  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-[2rem] border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-6 shadow-sm dark:border-violet-400/15 dark:from-violet-950/40 dark:via-slate-900 dark:to-indigo-950/30 sm:p-8">
        <div className="pointer-events-none absolute -right-12 -top-16 size-52 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-500/10" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-xs font-bold text-violet-800 shadow-sm dark:border-violet-400/20 dark:bg-slate-900/80 dark:text-violet-200">
            <BookOpenText className="h-4 w-4" /> Rahat tekrar alanı
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Konuları acele etmeden, tek tek tekrar et.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            Özetler artık konu kartlarının içine sıkıştırılmıyor. Burada her başlığın kısa özetini daha geniş aralıklarla okuyabilir, ardından ayrıntılı anlatıma veya AYT notlarına geçebilirsin.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="rounded-xl border border-white/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/80">{topics.length} konu özeti</span>
            <span className="rounded-xl border border-white/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/80">{periods.length} edebiyat dönemi</span>
            <span className="rounded-xl border border-white/80 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/80">Telefon ve bilgisayara uyumlu</span>
          </div>
        </div>
      </section>

      <section aria-label="Özetleri ara ve filtrele" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(220px,0.45fr)]">
          <label className="block">
            <span className="mb-2 block text-sm font-bold">Konu özeti ara</span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Örn. Tanzimat, halk edebiyatı, şiir..."
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-2 flex items-center gap-2 text-sm font-bold"><SlidersHorizontal className="h-4 w-4 text-violet-600" /> Döneme göre filtrele</span>
            <select
              value={selectedPeriod}
              onChange={(event) => setSelectedPeriod(event.target.value)}
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="all">Tüm dönemler</option>
              {periods.map((period) => <option key={period} value={period}>{period}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span>{filteredTopics.length} / {topics.length} özet gösteriliyor</span>
          {(search || selectedPeriod !== "all") && (
            <button type="button" onClick={() => { setSearch(""); setSelectedPeriod("all"); }} className="font-bold text-violet-700 hover:underline dark:text-violet-300">
              Filtreleri temizle
            </button>
          )}
        </div>
      </section>

      {filteredTopics.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredTopics.map((topic, index) => (
            <article id={topic.slug} key={topic.id} className="scroll-mt-24">
              <Card className="group h-full overflow-hidden border-slate-200/80 bg-white transition duration-200 hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5 dark:border-slate-800 dark:bg-slate-900">
                <div className="h-1 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-400 opacity-80" />
                <CardContent className="flex h-full flex-col p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-violet-800 dark:bg-violet-950/60 dark:text-violet-200">
                      Özet {String(topics.findIndex((item) => item.id === topic.id) + 1).padStart(2, "0")}
                    </span>
                    {getPeriodName(topic) && <span className="max-w-full rounded-full bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{getPeriodName(topic)}</span>}
                  </div>
                  <h3 className="mt-4 text-xl font-extrabold leading-7 tracking-tight text-slate-950 dark:text-white">{topic.title}</h3>
                  <div className="mt-5 flex-1 rounded-2xl border border-violet-100/80 bg-violet-50/55 px-5 py-5 dark:border-violet-400/10 dark:bg-violet-400/[0.06] sm:px-6 sm:py-6">
                    <ReadingMode title={topic.title + " · Kısa özet"}>
                      <p className="text-[15px] leading-8 text-slate-700 dark:text-slate-200 sm:text-base sm:leading-9 whitespace-pre-line">
                        {topic.summary || "Bu konu için kısa özet hazırlanıyor."}
                      </p>
                    </ReadingMode>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link href={`/konular/${topic.slug}?tab=detay`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm shadow-violet-600/15 transition hover:bg-violet-700">
                      Ayrıntılı anlatım <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <Link href={`/konular/${topic.slug}?tab=sinav`} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">
                      AYT notları
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
          <Search className="mx-auto h-8 w-8 text-slate-400" />
          <h3 className="mt-3 text-lg font-bold">Özet bulunamadı</h3>
          <p className="mt-1 text-sm text-muted-foreground">Arama kelimesini veya dönem filtresini değiştirmeyi dene.</p>
        </div>
      )}
    </div>
  );
}
