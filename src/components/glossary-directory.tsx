"use client";

import { useMemo, useState } from "react";
import { Search, X, ExternalLink } from "lucide-react";

type Term = {
  id: string;
  term: string;
  definition: string;
  example: string | null;
  category?: string | null;
};

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC")
    .replace(/[âá]/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/\\s+/g, " ").trim();
}

export function GlossaryDirectory({ terms, initialQuery = "" }: { terms: Term[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [letter, setLetter] = useState("all");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = normalize(query);
    return terms.map((item) => {
      const term = normalize(item.term);
      const definition = normalize(item.definition);
      const example = normalize(item.example ?? "");
      const categoryText = normalize(item.category ?? "");
      const starts = letter === "all" || item.term.trim().charAt(0).toLocaleUpperCase("tr") === letter;
      const inCategory = category === "all" || item.category === category;
      const score = !q ? 0
        : term === q ? 0
        : term.startsWith(q) ? 1
        : term.includes(q) ? 2
        : definition.includes(q) ? 3
        : example.includes(q) ? 4
        : categoryText.includes(q) ? 5
        : Infinity;
      return { item, starts, inCategory, score };
    }).filter(({ starts, inCategory, score }) => starts && inCategory && Number.isFinite(score))
      .sort((a, b) => a.score - b.score || a.item.term.localeCompare(b.item.term, "tr"))
      .map(({ item }) => item);
  }, [terms, query, letter, category]);

  const letters = Array.from(new Set(terms.map((item) => item.term.trim().charAt(0).toLocaleUpperCase("tr"))))
    .sort((a, b) => a.localeCompare(b, "tr"));
  const categories = Array.from(new Set(terms.map((item) => item.category).filter((item): item is string => Boolean(item))))
    .sort((a, b) => a.localeCompare(b, "tr"));

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-900">
        <label htmlFor="glossary-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kavram ara</label>
        <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
          <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
          <input
            id="glossary-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Örn. mazmun, aruz, redif..."
            aria-label="Edebiyat kavramı ara"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Aramayı temizle" className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-violet-700"><X className="h-4 w-4" /></button>}
        </div>

        {categories.length > 0 && (
          <div className="mt-4" role="group" aria-label="Kavram kategorisi">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">Konu başlığı</p>
            <div className="flex flex-wrap gap-1.5">
              <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={category === "all" ? "alphabet-chip alphabet-chip-active" : "alphabet-chip"}>Tüm kategoriler</button>
              {categories.map((item) => (
                <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "alphabet-chip alphabet-chip-active" : "alphabet-chip"}>{item}</button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4" role="group" aria-label="İlk harf filtresi">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">Alfabetik filtre</p>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" aria-pressed={letter === "all"} onClick={() => setLetter("all")} className={letter === "all" ? "alphabet-chip alphabet-chip-active" : "alphabet-chip"}>Tümü</button>
            {letters.map((item) => (
              <button key={item} type="button" aria-pressed={letter === item} onClick={() => setLetter(item)} className={letter === item ? "alphabet-chip alphabet-chip-active" : "alphabet-chip"}>{item}</button>
            ))}
          </div>
        </div>
        <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800">
          <strong className="text-slate-900 dark:text-white">{filtered.length}</strong> / {terms.length} kavram gösteriliyor
        </p>
      </div>

      {filtered.length ? (
        <div className="grid gap-3 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="glossary-term-card">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">{item.term}</h2>
                  {item.category && <span className="mt-2 inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">{item.category}</span>}
                </div>
                <span className="glossary-letter shrink-0">{item.term.trim().charAt(0).toLocaleUpperCase("tr")}</span>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{item.definition}</p>
              {item.example && <p className="mt-3 rounded-xl bg-violet-50/80 p-3 text-xs leading-5 text-violet-950 dark:bg-violet-400/10 dark:text-violet-100"><strong>Örnek:</strong> {item.example}</p>}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-slate-500 dark:border-slate-700">
          <p>“{query}” için seçili filtrelerde eşleşme bulunamadı.</p>
          {query.trim().length >= 2 && <a href={"/yazim-rehberi?ara=" + encodeURIComponent(query.trim())} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-800">TDK ve doğru yazım arşivinde ara <ExternalLink className="h-3.5 w-3.5" /></a>}
        </div>
      )}
    </section>
  );
}
