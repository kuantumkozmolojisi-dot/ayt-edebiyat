"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BookOpen, CalendarDays } from "lucide-react";
import { AUTHOR_HIGHLIGHTS } from "@/lib/author-highlights";
import { getAuthorHref } from "@/lib/author-url";

type Work = { id: string; title: string; slug: string; genre: string | null; summary: string; publish_year: number | null };
type Author = { id: string; name: string; slug: string; bio: string; birth_year: number | null; death_year: number | null; works: Work[] };

export function PeriodAuthorCatalog({ authors, periodSlug, periodName }: { authors: Author[]; periodSlug: string; periodName: string }) {
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr");
    if (!term) return authors;
    return authors.filter((author) =>
      author.name.toLocaleLowerCase("tr").includes(term) ||
      author.works.some((work) => work.title.toLocaleLowerCase("tr").includes(term) || (work.genre ?? "").toLocaleLowerCase("tr").includes(term))
    );
  }, [authors, search]);
  const workCount = filtered.reduce((sum, author) => sum + author.works.length, 0);
  const accents = ["border-l-cyan-500 bg-cyan-50/60", "border-l-violet-500 bg-violet-50/60", "border-l-amber-500 bg-amber-50/60", "border-l-emerald-500 bg-emerald-50/60", "border-l-rose-500 bg-rose-50/60"];

  return <div className="space-y-4">
    <div className="rounded-2xl border bg-white p-3 shadow-sm sm:p-4">
      <label htmlFor="period-author-search" className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">Bu dönemde ara</label>
      <div className="flex items-center gap-2 rounded-xl border bg-slate-50 px-3">
        <Search size={18} className="shrink-0 text-slate-400" />
        <input id="period-author-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Yazar veya eser adı yaz..." className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
        {search && <button type="button" onClick={() => setSearch("")} className="rounded-lg px-2 py-1 text-xs font-semibold text-violet-700">Temizle</button>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-600">
        <span className="rounded-full bg-violet-50 px-3 py-1.5 font-semibold text-violet-800">{filtered.length} yazar</span>
        <span className="rounded-full bg-emerald-50 px-3 py-1.5 font-semibold text-emerald-800">{workCount} eser</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5"><CalendarDays size={13}/> Kronolojik sıralama</span>
      </div>
    </div>
    {filtered.length ? <div className="grid gap-3 md:grid-cols-2">
      {filtered.map((author, index) => {
        const highlight = AUTHOR_HIGHLIGHTS[author.slug];
        return (
          <article key={author.id} className={"rounded-2xl border border-l-4 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md " + accents[index % accents.length]}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-500">Sanatçı · {String(index + 1).padStart(2, "0")}</p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Link href={getAuthorHref(author.slug)} className="inline-block font-bold text-slate-950 underline-offset-4 hover:underline">{author.name}</Link>
                  {highlight && <span className="rounded-full border border-amber-200 bg-amber-100 px-2.5 py-1 text-[10px] font-bold text-amber-900">{highlight.label}</span>}
                </div>
                <p className="mt-1 text-xs text-slate-600">{author.birth_year || author.death_year ? (author.birth_year ?? "?") + "–" + (author.death_year ?? "?") : "Yaşam tarihleri kesin değil"}</p>
                {highlight && <p className="mt-2 text-xs leading-5 text-amber-950">{highlight.short}</p>}
              </div>
              <span className="shrink-0 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-slate-600">{String(author.works.length).padStart(2, "0")} eser</span>
            </div>
            <div className="my-3 h-px bg-slate-300/70" />
            <p className="mb-2 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500"><BookOpen size={12}/> Eserleri · yazılış / basım sırası</p>
            {author.works.length ? <ol className="space-y-2">{author.works.map((work, workIndex) => <li key={work.id} className="flex gap-2 text-sm">
              <span className="w-5 shrink-0 pt-0.5 text-xs font-bold tabular-nums text-slate-400">{String(workIndex + 1).padStart(2, "0")}</span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <Link href={"/eserler/" + work.slug} className="font-semibold text-slate-900 hover:underline">{work.title}</Link>
                  {work.publish_year && <span className="text-[11px] font-medium text-slate-500">{periodSlug === "gecis-donemi" || periodSlug === "islamiyet-oncesi" ? "≈ " : ""}{work.publish_year}</span>}
                </span>
                <span className="block text-xs text-slate-600">{work.genre ?? "Tür belirtilmemiş"}</span>
              </span>
            </li>)}</ol> : <p className="text-sm text-slate-600">Bu yazar için henüz eser kaydı eklenmemiş.</p>}
          </article>
        );
      })}
    </div> : <div className="rounded-2xl border border-dashed bg-slate-50 p-6 text-center text-sm text-slate-600">“{search}” için {periodName} içinde sonuç bulunamadı.</div>}
  </div>;
}
