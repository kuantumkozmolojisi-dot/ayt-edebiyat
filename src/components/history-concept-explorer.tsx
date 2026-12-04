"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BookMarked, BookOpenText, ChevronDown, ChevronUp, Clock3,
  Crown, Filter, Landmark, Search, Scale, ScrollText, Sparkles, X
} from "lucide-react";
import type { HistoryConcept } from "@/lib/history-queries";
import { HISTORY_CURRICULUM } from "@/lib/history-curriculum";

const CATEGORY_ICONS: Record<string, typeof BookMarked> = {
  "Tarih bilimine giriş": Clock3,
  "İlk Çağ medeniyetleri": Landmark,
  "İlk Türk devletleri": Crown,
  "İslam ve Orta Çağ": BookOpenText,
  "Türk-İslam ve Selçuklu": ScrollText,
  "Osmanlı tarihi": Landmark,
  "Modernleşme ve dünya": Scale,
  "Cumhuriyet ve inkılaplar": Sparkles
};

const TOPIC_TITLES = new Map<string, string>(
  HISTORY_CURRICULUM.flatMap((period) => period.topics.map((topic) => [topic.slug, topic.title] as const))
);

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}

function firstLetter(term: string) {
  return term.trim().charAt(0).toLocaleUpperCase("tr-TR");
}

function conceptCategory(concept: HistoryConcept) {
  return concept.category ?? concept.period?.title ?? "Diğer kavramlar";
}

function conceptPeriodSlug(concept: HistoryConcept) {
  return concept.period?.slug ?? "donem-belirtilmemis";
}

function conceptPeriodTitle(concept: HistoryConcept) {
  return concept.period?.title ?? "Dönemi belirtilmemiş";
}

export function HistoryConceptExplorer({ concepts }: { concepts: HistoryConcept[] }) {
  const [query, setQuery] = useState("");
  const [selectedPeriods, setSelectedPeriods] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [letter, setLetter] = useState("Tümü");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  const periodOptions = useMemo(() => {
    const counts = new Map<string, { slug: string; title: string; sortOrder: number; count: number }>();
    concepts.forEach((concept) => {
      const slug = conceptPeriodSlug(concept);
      const existing = counts.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        counts.set(slug, {
          slug,
          title: conceptPeriodTitle(concept),
          sortOrder: concept.period?.sort_order ?? Number.MAX_SAFE_INTEGER,
          count: 1
        });
      }
    });
    return [...counts.values()].sort((a, b) =>
      a.sortOrder - b.sortOrder || a.title.localeCompare(b.title, "tr")
    );
  }, [concepts]);

  const categoryOptions = useMemo(() => {
    const counts = new Map<string, number>();
    concepts.forEach((concept) => counts.set(conceptCategory(concept), (counts.get(conceptCategory(concept)) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], "tr"));
  }, [concepts]);

  const periodTitleBySlug = useMemo(
    () => new Map(periodOptions.map((period) => [period.slug, period.title])),
    [periodOptions]
  );

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return concepts
      .filter((concept) => selectedPeriods.length === 0 || selectedPeriods.includes(conceptPeriodSlug(concept)))
      .filter((concept) => selectedCategory === "Tümü" || conceptCategory(concept) === selectedCategory)
      .filter((concept) => letter === "Tümü" || firstLetter(concept.term) === letter)
      .filter((concept) => {
        if (!needle) return true;
        const haystack = [
          concept.term,
          concept.definition,
          concept.context_note,
          ...(concept.alternate_terms ?? [])
        ].join(" ");
        return normalize(haystack).includes(needle);
      })
      .sort((a, b) => a.term.localeCompare(b.term, "tr"));
  }, [concepts, query, selectedPeriods, selectedCategory, letter]);

  const letters = useMemo(() => {
    const available = new Set(
      concepts
        .filter((concept) => selectedPeriods.length === 0 || selectedPeriods.includes(conceptPeriodSlug(concept)))
        .filter((concept) => selectedCategory === "Tümü" || conceptCategory(concept) === selectedCategory)
        .filter((concept) => {
          const needle = normalize(query.trim());
          if (!needle) return true;
          return normalize([concept.term, concept.definition, concept.context_note, ...(concept.alternate_terms ?? [])].join(" ")).includes(needle);
        })
        .map((concept) => firstLetter(concept.term))
    );
    return [...available].sort((a, b) => a.localeCompare(b, "tr"));
  }, [concepts, selectedPeriods, selectedCategory, query]);

  const grouped = useMemo(() => {
    const groups = new Map<string, HistoryConcept[]>();
    filtered.forEach((concept) => {
      const key = firstLetter(concept.term);
      groups.set(key, [...(groups.get(key) ?? []), concept]);
    });
    return [...groups.entries()];
  }, [filtered]);

  function toggleExpanded(slug: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setSelectedPeriods([]);
    setSelectedCategory("Tümü");
    setLetter("Tümü");
  }

  const periodLabel = selectedPeriods.length === 0
    ? "Bütün dönemler"
    : selectedPeriods.length === 1
      ? periodTitleBySlug.get(selectedPeriods[0]) ?? "1 dönem seçili"
      : selectedPeriods.length + " dönem seçili";

  function togglePeriod(slug: string) {
    setSelectedPeriods((current) =>
      current.includes(slug)
        ? current.filter((selected) => selected !== slug)
        : [...current, slug]
    );
    setLetter("Tümü");
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10 sm:space-y-8">
      <section className="relative isolate overflow-hidden rounded-[1.7rem] border border-violet-200/80 bg-gradient-to-br from-[#f9f6ff] via-white to-[#eef7ff] p-5 shadow-[0_20px_65px_-45px_rgba(91,65,180,.45)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-16 -z-10 h-64 w-64 rounded-full border border-violet-300/60 shadow-[0_0_0_22px_rgba(139,92,246,.035),0_0_0_46px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[.16em] text-violet-800 dark:border-violet-400/20 dark:bg-slate-900 dark:text-violet-200">
            <BookMarked className="h-3.5 w-3.5" /> Tarih çalışma araçları
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Tarih Kavramları</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            Terimleri ezberlemekle kalma; hangi dönemde, hangi kurumda ve hangi tarihsel ihtiyaçla kullanıldıklarını da öğren. Aradığın kavrama ulaş, bağlamını aç ve ilgili konuyla ilişkilendir.
          </p>
          <div className="mt-6 grid max-w-xl grid-cols-3 gap-2">
            <div className="rounded-2xl border border-white/90 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-2xl font-black tabular-nums text-slate-950 dark:text-white">{concepts.length}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">Kavram</p>
            </div>
            <div className="rounded-2xl border border-white/90 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-2xl font-black tabular-nums text-slate-950 dark:text-white">{periodOptions.length}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">Dönem</p>
            </div>
            <div className="rounded-2xl border border-white/90 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-950/50">
              <p className="text-2xl font-black tabular-nums text-slate-950 dark:text-white">{new Set(concepts.flatMap((item) => item.related_topic_slugs ?? [])).size}</p>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-slate-500">Konu bağlantısı</p>
            </div>
          </div>
        </div>
      </section>

      {concepts.some((concept) => concept.is_preview_draft) ? (
        <aside role="note" className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
          <p><strong>Önizleme sözlüğü:</strong> Yeni eklenen kavramlar yalnızca bu korumalı önizleme için hazırlanmıştır. Veritabanına yazılmamış ve Production'da yayımlanmamıştır; son editoryal onaydan önce canlıya alınmayacaktır.</p>
        </aside>
      ) : null}

      <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5" aria-label="Kavram arama ve filtreleri">
        <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(170px,.48fr)_auto]">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Kavram ara</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => { setQuery(event.target.value); setLetter("Tümü"); }}
              placeholder="Kavram, tanım veya eş anlamlı terim ara..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-10 text-sm font-medium outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-violet-500 dark:focus:bg-slate-950"
            />
            {query ? <button type="button" onClick={() => setQuery("")} aria-label="Aramayı temizle" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-slate-800"><X className="h-4 w-4" /></button> : null}
          </label>
          <label className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 dark:border-slate-700 dark:bg-slate-950">
            <span className="sr-only">Tarih alanı seç</span>
            <select value={selectedCategory} onChange={(event) => { setSelectedCategory(event.target.value); setLetter("Tümü"); }} className="min-w-0 flex-1 bg-transparent text-xs font-bold text-slate-700 outline-none dark:text-slate-200">
              <option value="Tümü">Bütün alanlar</option>
              {categoryOptions.map(([name, count]) => <option key={name} value={name}>{name} ({count})</option>)}
            </select>
          </label>
          <div className="flex min-h-12 items-center gap-2 rounded-xl bg-violet-50 px-3.5 text-xs font-semibold text-violet-900 dark:bg-violet-400/10 dark:text-violet-200">
            <Filter className="h-4 w-4" />
            <span>{periodLabel}</span>
            <span className="rounded-full bg-white/80 px-2 py-1 tabular-nums dark:bg-slate-900">{filtered.length}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="text-[10px] font-black uppercase tracking-[.14em] text-slate-500">Döneme göre keşfet</p><p className="text-[10px] font-medium text-slate-500">Birden fazla dönem seçebilirsin</p></div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button type="button" onClick={() => { setSelectedPeriods([]); setLetter("Tümü"); }} aria-pressed={selectedPeriods.length === 0} className={selectedPeriods.length === 0 ? "shrink-0 rounded-full bg-violet-600 px-3.5 py-2 text-xs font-extrabold text-white" : "shrink-0 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>
              Tümü <span className="ml-1 opacity-75">{concepts.length}</span>
            </button>
            {periodOptions.map(({ slug, title, count }) => (
              <button key={slug} type="button" onClick={() => togglePeriod(slug)} aria-pressed={selectedPeriods.includes(slug)} className={selectedPeriods.includes(slug) ? "shrink-0 rounded-full bg-violet-600 px-3.5 py-2 text-xs font-extrabold text-white" : "shrink-0 rounded-full border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>
                {title} <span className="ml-1 opacity-75">{count}</span>
              </button>
            ))}
          </div>
          {selectedPeriods.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
              <span>Seçili:</span>
              {selectedPeriods.map((slug) => <button key={slug} type="button" onClick={() => togglePeriod(slug)} className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 font-bold text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{periodTitleBySlug.get(slug) ?? slug}<X className="h-3 w-3" /><span className="sr-only">seçimini kaldır</span></button>)}
              <button type="button" onClick={() => setSelectedPeriods([])} className="ml-auto font-bold text-violet-700 underline underline-offset-2 dark:text-violet-300">Seçimleri temizle</button>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="mr-1 text-[10px] font-black uppercase tracking-[.14em] text-slate-500">Alfabetik</span>
          <button type="button" onClick={() => setLetter("Tümü")} aria-pressed={letter === "Tümü"} className={letter === "Tümü" ? "rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-black text-white dark:bg-white dark:text-slate-900" : "rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}>Tümü</button>
          {letters.map((item) => (
            <button key={item} type="button" onClick={() => setLetter(item)} aria-pressed={letter === item} className={letter === item ? "h-8 min-w-8 rounded-lg bg-violet-600 px-2 text-xs font-black text-white" : "h-8 min-w-8 rounded-lg px-2 text-xs font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"}>{item}</button>
          ))}
          <button type="button" onClick={resetFilters} className="ml-auto inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"><X className="h-3 w-3" /> Temizle</button>
        </div>
      </section>

      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">Kavram arşivi</p>
          <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">Terimler ve tarihsel bağlamları</h2>
        </div>
        <p className="text-xs font-semibold text-slate-500">{filtered.length} sonuç gösteriliyor</p>
      </div>

      {filtered.length ? (
        <div className="space-y-7">
          {grouped.map(([initial, items]) => (
            <section key={initial} id={"harf-" + initial} className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-sm font-black text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{initial}</span>
                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                <span className="text-[10px] font-bold tabular-nums text-slate-400">{items.length} kavram</span>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                {items.map((item) => {
                  const isOpen = expanded.has(item.slug);
                  const Icon = CATEGORY_ICONS[conceptCategory(item)] ?? BookMarked;
                  return (
                    <article key={item.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-violet-200 hover:shadow-[0_12px_35px_-28px_rgba(91,65,180,.5)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-violet-700">
                      <div className="p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200"><Icon className="h-5 w-5" /></span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[9px] font-black uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{conceptCategory(item)}</span>
                              {item.is_preview_draft ? <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-bold text-amber-800 dark:bg-amber-400/10 dark:text-amber-200">Önizleme</span> : null}
                            </div>
                            <h3 className="mt-1 text-base font-black leading-6 text-slate-950 dark:text-white">{item.term}</h3>
                            {item.period?.title ? <p className="mt-1 text-[10px] font-semibold text-slate-500">{item.period.title}</p> : null}
                          </div>
                        </div>
                        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300">{item.definition}</p>
                        {item.alternate_terms?.length ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {item.alternate_terms.map((term) => <span key={term} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400">{term}</span>)}
                          </div>
                        ) : null}
                        <button type="button" onClick={() => toggleExpanded(item.slug)} aria-expanded={isOpen} className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-lg text-xs font-extrabold text-violet-700 hover:text-violet-900 dark:text-violet-300 dark:hover:text-violet-100">
                          {isOpen ? "Bağlamı kapat" : "Tarihsel bağlamı ve kaynakları gör"}
                          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                        </button>
                      </div>
                      {isOpen ? (
                        <div className="space-y-4 border-t border-slate-100 bg-slate-50/80 px-4 py-4 dark:border-slate-800 dark:bg-slate-950/50 sm:px-5">
                          <div>
                            <p className="text-[10px] font-black uppercase tracking-[.13em] text-slate-500">Tarihsel bağlam</p>
                            <p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-700 dark:text-slate-300">{item.context_note || "Bu terimin dönemsel kullanımı, ilgili tarihsel bağlam içinde değerlendirilmelidir."}</p>
                          </div>
                          {item.related_topic_slugs?.length ? (
                            <div>
                              <p className="text-[10px] font-black uppercase tracking-[.13em] text-slate-500">İlgili konu anlatımları</p>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {item.related_topic_slugs.map((slug) => (
                                  <Link key={slug} href={"/tarih/konular/" + slug} className="inline-flex items-center gap-1.5 rounded-lg border border-violet-200 bg-white px-2.5 py-2 text-[11px] font-bold text-violet-800 hover:bg-violet-50 dark:border-violet-400/20 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-400/10">
                                    <BookOpenText className="h-3.5 w-3.5" /> {TOPIC_TITLES.get(slug) ?? slug}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ) : null}
                          {item.sources?.length ? (
                            <div>
                              <p className="text-[10px] font-black uppercase tracking-[.13em] text-slate-500">Başvurulan kaynaklar</p>
                              <ul className="mt-2 space-y-1.5">
                                {item.sources.map((source) => (
                                  <li key={source.url}>
                                    <a href={source.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-2 text-xs font-semibold leading-5 text-violet-700 underline decoration-violet-300 underline-offset-2 hover:text-violet-900 dark:text-violet-300">
                                      <BookMarked className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {source.title}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-7 text-center dark:border-violet-400/20 dark:bg-violet-400/5">
          <Search className="mx-auto h-8 w-8 text-violet-500" />
          <h3 className="mt-3 font-black text-slate-900 dark:text-white">Aradığın kavram bulunamadı</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">Farklı bir kelime deneyebilir veya dönem filtresini temizleyebilirsin.</p>
          <button type="button" onClick={resetFilters} className="mt-4 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-violet-700">Filtreleri temizle</button>
        </section>
      )}

      <p className="text-center text-[11px] leading-5 text-slate-500 dark:text-slate-400">
        Kavramlar öğretim amacıyla özgün biçimde açıklanmıştır. Dönemsel kullanımlar değişebileceğinden her terim, ilgili kaynak ve konu bağlamı içinde değerlendirilmelidir.
      </p>
    </div>
  );
}
