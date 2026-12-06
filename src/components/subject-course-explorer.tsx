"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpenText, ChevronDown, ChevronUp, Filter, Search, X } from "lucide-react";

export type SubjectCatalogTopic = {
  id?: string;
  title: string;
  href: string;
  summary?: string | null;
  status?: string;
  practiceHref?: string;
  practiceLabel?: string;
};

export type SubjectCatalogUnit = {
  id: string;
  title: string;
  summary?: string;
  sourceUrl?: string;
  topics: SubjectCatalogTopic[];
};

export type SubjectCatalogSection = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  meta?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  topics?: SubjectCatalogTopic[];
  units?: SubjectCatalogUnit[];
};

type Props = {
  sections: SubjectCatalogSection[];
  theme?: "violet" | "emerald" | "sky";
  searchPlaceholder?: string;
  heading?: string;
  description?: string;
};

const tones = {
  violet: {
    eyebrow: "text-violet-700 dark:text-violet-300",
    icon: "bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200",
    focus: "focus:border-violet-400 focus:ring-violet-500/10",
    button: "text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10",
    badge: "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200",
    border: "hover:border-violet-200 dark:hover:border-violet-400/25",
    selected: "border-violet-200 bg-violet-50/70 dark:border-violet-400/20 dark:bg-violet-400/5"
  },
  emerald: {
    eyebrow: "text-emerald-700 dark:text-emerald-300",
    icon: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200",
    focus: "focus:border-emerald-400 focus:ring-emerald-500/10",
    button: "text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-400/10",
    badge: "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200",
    border: "hover:border-emerald-200 dark:hover:border-emerald-400/25",
    selected: "border-emerald-200 bg-emerald-50/70 dark:border-emerald-400/20 dark:bg-emerald-400/5"
  },
  sky: {
    eyebrow: "text-sky-700 dark:text-sky-300",
    icon: "bg-sky-100 text-sky-900 dark:bg-sky-400/10 dark:text-sky-200",
    focus: "focus:border-sky-400 focus:ring-sky-500/10",
    button: "text-sky-700 hover:bg-sky-50 dark:text-sky-300 dark:hover:bg-sky-400/10",
    badge: "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200",
    border: "hover:border-sky-200 dark:hover:border-sky-400/25",
    selected: "border-sky-200 bg-sky-50/70 dark:border-sky-400/20 dark:bg-sky-400/5"
  }
} as const;

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
}

function topicMatches(topic: SubjectCatalogTopic, unitTitle: string, section: SubjectCatalogSection, needle: string) {
  if (!needle) return true;
  return normalize([topic.title, topic.summary ?? "", unitTitle, section.title, section.eyebrow ?? "", section.description ?? ""].join(" ")).includes(needle);
}

function TopicRows({ topics, tone }: { topics: SubjectCatalogTopic[]; tone: Props["theme"] }) {
  const palette = tones[tone ?? "violet"];
  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {topics.map((topic, index) => (
        <li key={topic.id ?? topic.href} className="flex items-start gap-3 px-4 py-3.5 transition hover:bg-slate-50/80 dark:hover:bg-slate-800/40 sm:px-5">
          <span className={"mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-black " + palette.icon}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1">
            <Link href={topic.href} className="block text-sm font-bold leading-5 text-slate-900 underline-offset-4 hover:underline dark:text-white">
              {topic.title}
            </Link>
            {topic.summary ? <span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">{topic.summary}</span> : null}
            {topic.practiceHref ? (
              <Link href={topic.practiceHref} className={"mt-2 inline-flex min-h-7 items-center rounded-lg px-2.5 text-[10px] font-extrabold " + palette.badge}>
                {topic.practiceLabel ?? "Konu testini çöz"} <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            ) : null}
          </span>
          {topic.status ? <span className="mt-0.5 shrink-0 rounded-md bg-slate-100 px-2 py-1 text-[9px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{topic.status}</span> : null}
          <Link href={topic.href} aria-label={topic.title + " konusunu aç"} className={"mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full " + palette.button}>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SubjectCourseExplorer({
  sections,
  theme = "violet",
  searchPlaceholder = "Konu, ünite veya açıklama ara...",
  heading = "Üniteleri keşfet, konunu seç",
  description = "Aradığın konuyu yazabilir, ders düzeyine veya üniteye göre filtreleyebilirsin."
}: Props) {
  const palette = tones[theme];
  const [query, setQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState("Tümü");
  const [selectedUnit, setSelectedUnit] = useState("Tümü");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(
    sections.flatMap((section) => (section.units ?? []).slice(0, 1).map((unit) => section.id + "::" + unit.id))
  ));

  const unitOptions = useMemo(() => sections.flatMap((section) => (section.units ?? []).map((unit) => ({
    value: section.id + "::" + unit.id,
    label: section.title + " · " + unit.title
  }))), [sections]);

  const filteredSections = useMemo(() => {
    const needle = normalize(query.trim());
    return sections
      .filter((section) => selectedSection === "Tümü" || section.id === selectedSection)
      .map((section) => {
        const directTopics = (section.topics ?? []).filter((topic) => topicMatches(topic, "", section, needle));
        const units = (section.units ?? [])
          .filter((unit) => selectedUnit === "Tümü" || selectedUnit === section.id + "::" + unit.id)
          .map((unit) => ({
            ...unit,
            visibleTopics: unit.topics.filter((topic) => topicMatches(topic, unit.title, section, needle))
          }))
          .filter((unit) => unit.visibleTopics.length > 0);
        const visibleCount = directTopics.length + units.reduce((sum, unit) => sum + unit.visibleTopics.length, 0);
        return { ...section, visibleTopics: directTopics, visibleUnits: units, visibleCount };
      })
      .filter((section) => section.visibleCount > 0);
  }, [sections, query, selectedSection, selectedUnit]);

  const visibleCount = filteredSections.reduce((sum, section) => sum + section.visibleCount, 0);
  const totalCount = sections.reduce((sum, section) => sum + (section.topics?.length ?? 0) + (section.units ?? []).reduce((unitSum, unit) => unitSum + unit.topics.length, 0), 0);
  const allUnitKeys = filteredSections.flatMap((section) => section.visibleUnits.map((unit) => section.id + "::" + unit.id));
  const allExpanded = allUnitKeys.length > 0 && allUnitKeys.every((key) => expanded.has(key));

  function toggleUnit(key: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function resetFilters() {
    setQuery("");
    setSelectedSection("Tümü");
    setSelectedUnit("Tümü");
  }

  function toggleAll() {
    setExpanded((current) => {
      const next = new Set(current);
      if (allExpanded) allUnitKeys.forEach((key) => next.delete(key));
      else allUnitKeys.forEach((key) => next.add(key));
      return next;
    });
  }

  return (
    <section className="space-y-4" aria-label="Ders konuları ve üniteler">
      <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-slate-50 via-white to-slate-50 p-4 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className={"text-[10px] font-black uppercase tracking-[.16em] " + palette.eyebrow}>DERS KATALOĞU</p>
            <h2 className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">{heading}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white/90 px-3 py-2 dark:border-slate-700 dark:bg-slate-950/60">
            <p className="text-lg font-black tabular-nums text-slate-950 dark:text-white">{totalCount}</p>
            <p className="text-[10px] font-bold text-slate-500">Konu başlığı</p>
          </div>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(180px,.48fr)]">
          <label className="relative">
            <span className="sr-only">Konu veya ünite ara</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder={searchPlaceholder}
              className={"h-12 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:ring-4 dark:border-slate-700 dark:bg-slate-950 dark:text-white " + palette.focus}
            />
          </label>
          <label className="flex h-12 min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
            <Filter className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="sr-only">Ders düzeyine göre filtrele</span>
            <select value={selectedSection} onChange={(event) => { setSelectedSection(event.target.value); setSelectedUnit("Tümü"); }} className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-slate-700 outline-none dark:text-slate-200">
              <option value="Tümü">Tüm ders düzeyleri</option>
              {sections.map((section) => <option key={section.id} value={section.id}>{section.title}</option>)}
            </select>
          </label>
        </div>
        {unitOptions.length > 0 ? (
          <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(180px,.48fr)]">
            <label className="flex h-11 min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
              <BookOpenText className="h-4 w-4 shrink-0 text-slate-400" />
              <span className="sr-only">Üniteye göre filtrele</span>
              <select value={selectedUnit} onChange={(event) => setSelectedUnit(event.target.value)} className="min-w-0 flex-1 bg-transparent text-xs font-semibold text-slate-700 outline-none dark:text-slate-200">
                <option value="Tümü">Bütün üniteler</option>
                {unitOptions.filter((unit) => selectedSection === "Tümü" || unit.value.startsWith(selectedSection + "::")).map((unit) => <option key={unit.value} value={unit.value}>{unit.label}</option>)}
              </select>
            </label>
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center text-xs font-semibold text-slate-500" aria-live="polite">{visibleCount} / {totalCount} konu gösteriliyor</p>
              <button type="button" onClick={toggleAll} className={"inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-bold " + palette.button}>
                {allExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                {allExpanded ? "Üniteleri kapat" : "Üniteleri aç"}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-slate-500" aria-live="polite">{visibleCount} / {totalCount} konu gösteriliyor</p>
            <button type="button" onClick={resetFilters} className={"inline-flex min-h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-bold " + palette.button}><X className="h-3.5 w-3.5" /> Filtreleri temizle</button>
          </div>
        )}
        {(query || selectedSection !== "Tümü" || selectedUnit !== "Tümü") ? (
          <div className="mt-2 flex justify-end">
            <button type="button" onClick={resetFilters} className={"inline-flex min-h-8 items-center gap-1 rounded-lg px-2 text-[11px] font-bold " + palette.button}><X className="h-3 w-3" /> Aramayı ve filtreleri temizle</button>
          </div>
        ) : null}
      </div>

      {filteredSections.length ? (
        <div className="grid gap-3 lg:grid-cols-2">
          {filteredSections.map((section, sectionIndex) => (
            <article key={section.id} className={"min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition dark:border-slate-800 dark:bg-slate-900 " + palette.border}>
              <div className={"flex items-start gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-5 " + palette.selected}>
                <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black " + palette.icon}>{String(sectionIndex + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  {section.eyebrow ? <p className={"text-[9px] font-black uppercase tracking-[.13em] " + palette.eyebrow}>{section.eyebrow}</p> : null}
                  <h3 className="mt-0.5 text-sm font-black leading-5 text-slate-950 dark:text-white">{section.title}</h3>
                  {section.description ? <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-400">{section.description}</p> : null}
                  <p className="mt-1 text-[10px] font-bold text-slate-500">{section.visibleCount} konu</p>
                </div>
                {section.sourceUrl ? <a href={section.sourceUrl} target="_blank" rel="noreferrer" className={"shrink-0 rounded-lg px-2 py-1.5 text-[10px] font-bold " + palette.badge}>{section.sourceLabel ?? "Kaynak"}</a> : null}
              </div>

              {section.visibleTopics.length ? <TopicRows topics={section.visibleTopics} tone={theme} /> : null}

              {section.visibleUnits.map((unit, unitIndex) => {
                const key = section.id + "::" + unit.id;
                const open = query.trim().length > 0 || selectedUnit === key || expanded.has(key);
                return (
                  <div key={key} className="border-b border-slate-100 last:border-b-0 dark:border-slate-800">
                    <button type="button" aria-expanded={open} onClick={() => toggleUnit(key)} className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/50 sm:px-5">
                      <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-black " + palette.icon}>{String(unitIndex + 1).padStart(2, "0")}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-black text-slate-900 dark:text-white">{unit.title}</span>
                        <span className="mt-0.5 block text-[10px] font-semibold text-slate-500">{unit.visibleTopics.length} konu</span>
                      </span>
                      {open ? <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" /> : <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />}
                    </button>
                    {open ? (
                      <>
                        {unit.summary ? <p className="px-4 pb-2 text-xs leading-5 text-slate-500 sm:px-5">{unit.summary}</p> : null}
                        <TopicRows topics={unit.visibleTopics} tone={theme} />
                        {unit.sourceUrl ? <div className="border-t border-slate-100 px-4 py-2.5 dark:border-slate-800 sm:px-5"><a href={unit.sourceUrl} target="_blank" rel="noreferrer" className={"text-[10px] font-bold underline underline-offset-4 " + palette.eyebrow}>Bu ünitenin resmî kaynağını aç</a></div> : null}
                      </>
                    ) : null}
                  </div>
                );
              })}
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-7 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <Search className="mx-auto h-6 w-6 text-slate-400" />
          <h3 className="mt-2 text-sm font-black text-slate-900 dark:text-white">Aramana uygun konu bulunamadı</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">Arama kelimesini veya ders/ünite filtresini değiştirmeyi dene.</p>
          <button type="button" onClick={resetFilters} className={"mt-3 inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-bold " + palette.button}><X className="h-3.5 w-3.5" /> Filtreleri temizle</button>
        </div>
      )}
    </section>
  );
}
