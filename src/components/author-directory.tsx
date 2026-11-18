"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BookOpen, ArrowUpRight } from "lucide-react";
import { AUTHOR_HIGHLIGHTS } from "@/lib/author-highlights";
import { getAuthorHref } from "@/lib/author-url";

type Related = { name: string; slug?: string } | null;
type Work = { id?: string; title: string; slug: string; genre: string | null };
export type AuthorDirectoryEntry = {
  id: string;
  name: string;
  slug: string;
  bio: string;
  birth_year: number | null;
  death_year: number | null;
  periods: Related | Related[];
  movements: Related | Related[];
  works: Work[];
};

function firstRelation(value: Related | Related[]): Related {
  return Array.isArray(value) ? value[0] ?? null : value;
}

function initials(name: string) {
  return name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("tr");
}

export function AuthorDirectory({ authors }: { authors: AuthorDirectoryEntry[] }) {
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState("all");
  const [movement, setMovement] = useState("all");

  const periodOptions = useMemo(() => Array.from(new Set(authors.map((author) => firstRelation(author.periods)?.name).filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b, "tr")), [authors]);
  const movementOptions = useMemo(() => Array.from(new Set(authors.map((author) => firstRelation(author.movements)?.name).filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b, "tr")), [authors]);

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr");
    return authors.filter((author) => {
      const authorPeriod = firstRelation(author.periods)?.name ?? "";
      const authorMovement = firstRelation(author.movements)?.name ?? "";
      const matchesPeriod = period === "all" || authorPeriod === period;
      const matchesMovement = movement === "all" || authorMovement === movement;
      const matchesSearch = !term ||
        author.name.toLocaleLowerCase("tr").includes(term) ||
        author.bio.toLocaleLowerCase("tr").includes(term) ||
        authorPeriod.toLocaleLowerCase("tr").includes(term) ||
        authorMovement.toLocaleLowerCase("tr").includes(term) ||
        author.works.some((work) => work.title.toLocaleLowerCase("tr").includes(term));
      return matchesPeriod && matchesMovement && matchesSearch;
    });
  }, [authors, search, period, movement]);

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_220px]">
          <div>
            <label htmlFor="author-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Yazar, eser veya dönem ara</label>
            <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100">
              <Search size={17} className="shrink-0 text-slate-400" />
              <input id="author-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Örn. Ahmet Haşim, Piyale..." className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400" />
              {search && <button type="button" onClick={() => setSearch("")} className="text-xs font-semibold text-violet-700">Temizle</button>}
            </div>
          </div>
          <div>
            <label htmlFor="author-period-filter" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Döneme göre</label>
            <select id="author-period-filter" value={period} onChange={(event) => setPeriod(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-violet-400">
              <option value="all">Tüm dönemler</option>
              {periodOptions.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="author-movement-filter" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Akıma göre</label>
            <select id="author-movement-filter" value={movement} onChange={(event) => setMovement(event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-violet-400">
              <option value="all">Tüm akımlar</option>
              {movementOptions.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <span><strong className="text-slate-900">{filtered.length}</strong> / {authors.length} yazar ve şair</span>
          <button type="button" onClick={() => { setSearch(""); setPeriod("all"); setMovement("all"); }} className="rounded-lg px-2 py-1 font-semibold text-violet-700 hover:bg-violet-50">Filtreleri sıfırla</button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-600">Aramana uygun yazar bulunamadı. Farklı bir kelime deneyebilirsin.</div>
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse text-left">
                <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Yazar / şair</th>
                    <th className="px-5 py-3">Dönem ve akım</th>
                    <th className="px-5 py-3">Kayıtlı eserler</th>
                    <th className="px-5 py-3">Yaşam</th>
                    <th className="px-5 py-3"><span className="sr-only">Detay</span></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((author) => {
                    const authorPeriod = firstRelation(author.periods);
                    const authorMovement = firstRelation(author.movements);
                    const highlight = AUTHOR_HIGHLIGHTS[author.slug];
                    return (
                      <tr key={author.id} className="align-top transition hover:bg-violet-50/40">
                        <td className="px-5 py-4">
                          <Link href={getAuthorHref(author.slug)} className="font-semibold text-slate-950 underline-offset-4 hover:text-violet-700 hover:underline">{author.name}</Link>
                          {highlight && <span className="mt-2 inline-flex rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900">{highlight.label}</span>}
                          <p className="mt-1 line-clamp-2 max-w-xs text-xs leading-5 text-slate-500">{author.bio}</p>
                        </td>
                        <td className="px-5 py-4">
                          {authorPeriod && <span className="mb-1 block text-sm text-slate-700">{authorPeriod.name}</span>}
                          {authorMovement && <span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-800">{authorMovement.name}</span>}
                          {!authorPeriod && !authorMovement && <span className="text-xs text-slate-400">Bilgi eklenmemiş</span>}
                        </td>
                        <td className="px-5 py-4">
                          {author.works.length > 0 ? (
                            <div className="space-y-1">
                              {author.works.slice(0, 2).map((work) => <Link key={work.slug} href={"/eserler/" + work.slug} className="block max-w-xs text-sm text-slate-700 hover:text-violet-700 hover:underline">{work.title}</Link>)}
                              {author.works.length > 2 && <span className="text-[11px] text-slate-500">+{author.works.length - 2} eser</span>}
                            </div>
                          ) : <span className="text-xs text-slate-400">Eser kaydı yok</span>}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-sm tabular-nums text-slate-600">{author.birth_year ?? "?"}–{author.death_year ?? "?"}</td>
                        <td className="px-5 py-4"><Link href={getAuthorHref(author.slug)} aria-label={author.name + " ayrıntıları"} className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:underline">İncele <ArrowUpRight size={13}/></Link></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 md:hidden">
            {filtered.map((author) => {
              const authorPeriod = firstRelation(author.periods);
              const authorMovement = firstRelation(author.movements);
              const highlight = AUTHOR_HIGHLIGHTS[author.slug];
              return (
                <article key={author.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xs font-extrabold text-violet-800">{initials(author.name)}</div>
                    <div className="min-w-0 flex-1">
                      <Link href={getAuthorHref(author.slug)} className="font-bold text-slate-950 hover:text-violet-700">{author.name}</Link>
                      <p className="mt-1 text-xs text-slate-500">{author.birth_year ?? "?"}–{author.death_year ?? "?"}</p>
                    </div>
                  </div>
                  {highlight && <div className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900">{highlight.label}</div>}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {authorPeriod && <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-700">{authorPeriod.name}</span>}
                    {authorMovement && <span className="rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-semibold text-violet-800">{authorMovement.name}</span>}
                  </div>
                  {author.works.length > 0 && <div className="mt-3 border-t border-slate-100 pt-3"><p className="mb-1 flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500"><BookOpen size={12}/> Eserler</p><p className="text-xs leading-5 text-slate-700">{author.works.slice(0, 2).map((work) => work.title).join(" · ")}{author.works.length > 2 ? " +" + (author.works.length - 2) + " eser" : ""}</p></div>}
                  <Link href={getAuthorHref(author.slug)} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-700">Yazar bilgisine git <ArrowUpRight size={13}/></Link>
                </article>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
