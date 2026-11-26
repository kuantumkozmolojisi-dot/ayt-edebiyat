"use client";

import { useMemo, useState } from "react";
import { ArrowDownUp, Search, X } from "lucide-react";
import type { HistoryEvent } from "@/lib/history-queries";

type Props = { events: HistoryEvent[] };
type EraFilter = "all" | "bce" | "ce" | "unknown";

export function HistoryChronologyExplorer({ events }: Props) {
  const [search, setSearch] = useState("");
  const [periodId, setPeriodId] = useState("all");
  const [era, setEra] = useState<EraFilter>("all");
  const [newestFirst, setNewestFirst] = useState(false);

  const periodOptions = useMemo(() => {
    const pairs = events
      .filter((event) => event.period?.id && event.period.title)
      .map((event) => ({ id: event.period!.id, title: event.period!.title }));
    return Array.from(new Map(pairs.map((item) => [item.id, item.title])).entries())
      .map(([id, title]) => ({ id, title }))
      .sort((a, b) => a.title.localeCompare(b.title, "tr"));
  }, [events]);

  const visibleEvents = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    return events
      .filter((event) => {
        const searchable = [
          event.title,
          event.date_label,
          event.summary,
          event.period?.title ?? ""
        ].join(" ").toLocaleLowerCase("tr-TR");
        if (term && !searchable.includes(term)) return false;
        if (periodId !== "all" && event.period?.id !== periodId) return false;
        if (era === "bce" && !(event.event_year !== null && event.event_year < 0)) return false;
        if (era === "ce" && !(event.event_year !== null && event.event_year > 0)) return false;
        if (era === "unknown" && event.event_year !== null) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.event_year === null && b.event_year !== null) return 1;
        if (a.event_year !== null && b.event_year === null) return -1;
        if (a.event_year !== null && b.event_year !== null && a.event_year !== b.event_year) {
          return newestFirst ? b.event_year - a.event_year : a.event_year - b.event_year;
        }
        return a.sort_order - b.sort_order;
      });
  }, [events, search, periodId, era, newestFirst]);

  const hasFilters = search.length > 0 || periodId !== "all" || era !== "all";

  function clearFilters() {
    setSearch("");
    setPeriodId("all");
    setEra("all");
  }

  if (events.length === 0) {
    return (
      <section className="rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 p-6 dark:border-amber-900 dark:bg-amber-950/20">
        <h2 className="font-black text-amber-950 dark:text-amber-100">Kronoloji hazırlanıyor</h2>
        <p className="mt-2 text-sm leading-7 text-amber-950/80 dark:text-amber-100/80">
          Tarihî olaylar, tarih sırası ve kaynak doğrulaması tamamlandıktan sonra eklenecek.
          Yayımlanmış olaylar eklendiğinde bu alanda aranabilir ve dönemlerine göre süzülebilir.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(170px,0.55fr)_minmax(170px,0.55fr)]">
          <label className="block min-w-0">
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Olay veya dönem ara</span>
            <span className="relative block">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Örn. Malazgirt, Osmanlı..."
                className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-amber-900/30"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Dönem</span>
            <select
              value={periodId}
              onChange={(event) => setPeriodId(event.target.value)}
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-amber-900/30"
            >
              <option value="all">Tüm dönemler</option>
              {periodOptions.map((period) => <option key={period.id} value={period.id}>{period.title}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-bold text-slate-600 dark:text-slate-300">Tarih aralığı</span>
            <select
              value={era}
              onChange={(event) => setEra(event.target.value as EraFilter)}
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-amber-900/30"
            >
              <option value="all">Tüm tarihler</option>
              <option value="bce">MÖ</option>
              <option value="ce">MS</option>
              <option value="unknown">Tarihi kesin olmayan</option>
            </select>
          </label>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-xs font-semibold text-slate-500">
            {visibleEvents.length} / {events.length} olay gösteriliyor
          </p>
          <div className="flex items-center gap-2">
            {hasFilters && (
              <button type="button" onClick={clearFilters} className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-3.5 w-3.5" /> Filtreleri temizle
              </button>
            )}
            <button
              type="button"
              onClick={() => setNewestFirst((value) => !value)}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-700 hover:border-amber-300 hover:bg-amber-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-amber-400/10"
            >
              <ArrowDownUp className="h-3.5 w-3.5" />
              {newestFirst ? "Eskiden yeniye" : "Yeniden eskiye"}
            </button>
          </div>
        </div>
      </div>

      {visibleEvents.length ? (
        <ol className="relative space-y-4 border-l-2 border-amber-200 pl-5 dark:border-amber-900">
          {visibleEvents.map((event) => {
            const sources = (Array.isArray(event.sources) ? event.sources : [])
              .filter((source) => source && typeof source.title === "string" && /^https:\/\//i.test(source.url ?? ""));
            return (
              <li key={event.id} className="relative">
                <span aria-hidden="true" className="absolute -left-[1.72rem] top-5 h-3 w-3 rounded-full border-2 border-white bg-amber-600 dark:border-slate-950" />
                <article className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                    <time>{event.date_label}</time>
                    {event.period?.title ? <span className="text-slate-400">· {event.period.title}</span> : null}
                  </div>
                  <h2 className="mt-2 font-black">{event.title}</h2>
                  {event.summary ? <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{event.summary}</p> : null}
                  {sources.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <p className="mb-2 text-[10px] font-black uppercase tracking-[.14em] text-slate-500">Kaynaklar</p>
                      <ul className="flex flex-wrap gap-x-4 gap-y-2">
                        {sources.map((source, index) => (
                          <li key={source.url + index}>
                            <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-amber-800 underline underline-offset-2 dark:text-amber-300">
                              {source.title}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
          <p className="font-bold">Bu filtrelerle eşleşen olay yok.</p>
          <p className="mt-1 text-sm text-slate-500">Arama terimini veya tarih filtresini değiştirebilirsin.</p>
          <button type="button" onClick={clearFilters} className="mt-3 min-h-10 rounded-xl bg-amber-100 px-4 text-xs font-black text-amber-950 hover:bg-amber-200 dark:bg-amber-400/10 dark:text-amber-100">
            Filtreleri temizle
          </button>
        </div>
      )}
    </section>
  );
}
