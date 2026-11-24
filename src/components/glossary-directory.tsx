"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";

type Term = { id: string; term: string; definition: string; example: string | null };

export function GlossaryDirectory({ terms, initialQuery = "" }: { terms: Term[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [letter, setLetter] = useState("all");
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr");
    return terms.filter((item) => {
      const starts = letter === "all" || item.term.trim().charAt(0).toLocaleUpperCase("tr") === letter;
      const matches = !q || item.term.toLocaleLowerCase("tr").includes(q) ||
        item.definition.toLocaleLowerCase("tr").includes(q) ||
        (item.example ?? "").toLocaleLowerCase("tr").includes(q);
      return starts && matches;
    }).sort((a,b) => a.term.localeCompare(b.term,"tr"));
  }, [terms, query, letter]);
  const letters = Array.from(new Set(terms.map((item) => item.term.trim().charAt(0).toLocaleUpperCase("tr")))).sort((a,b)=>a.localeCompare(b,"tr"));

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm sm:p-5 dark:border-slate-700 dark:bg-slate-900">
        <label htmlFor="glossary-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kavram ara</label>
        <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
          <Search className="h-5 w-5 shrink-0 text-violet-500" />
          <input id="glossary-search" value={query} onChange={(event)=>setQuery(event.target.value)} placeholder="Örn. mazmun, aruz, redif..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
          {query && <button type="button" onClick={()=>setQuery("")} aria-label="Aramayı temizle" className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-violet-700"><X className="h-4 w-4"/></button>}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button type="button" onClick={()=>setLetter("all")} className={letter==="all"?"alphabet-chip alphabet-chip-active":"alphabet-chip"}>Tümü</button>
          {letters.map((item)=><button key={item} type="button" onClick={()=>setLetter(item)} className={letter===item?"alphabet-chip alphabet-chip-active":"alphabet-chip"}>{item}</button>)}
        </div>
        <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filtered.length}</strong> / {terms.length} kavram gösteriliyor</p>
      </div>
      {filtered.length ? <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((item)=>(
          <article key={item.id} className="glossary-term-card">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">{item.term}</h2>
              <span className="glossary-letter">{item.term.trim().charAt(0).toLocaleUpperCase("tr")}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{item.definition}</p>
            {item.example && <p className="mt-3 rounded-xl bg-violet-50/80 p-3 text-xs leading-5 text-violet-950 dark:bg-violet-400/10 dark:text-violet-100"><strong>Örnek:</strong> {item.example}</p>}
          </article>
        ))}
      </div> : <div className="rounded-2xl border border-dashed p-10 text-center text-sm text-slate-500">Bu aramaya uygun kavram bulunamadı.</div>}
    </section>
  );
}
