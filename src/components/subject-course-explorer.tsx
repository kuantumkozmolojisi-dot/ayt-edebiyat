"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, ExternalLink, Search, X } from "lucide-react";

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
  shortLabel?: string;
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
  sectionMode?: "tabs" | "accordion";
  initialSection?: string;
};

const ALL = "Tümü";

const tones = {
  violet: {
    accent: "text-violet-700 dark:text-violet-300",
    icon: "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200",
    active: "border-violet-600 bg-violet-600 text-white shadow-sm shadow-violet-600/15",
    hover: "hover:border-violet-200 hover:bg-violet-50/70 dark:hover:border-violet-400/20 dark:hover:bg-violet-400/5",
    dot: "bg-violet-500",
    focus: "focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10"
  },
  emerald: {
    accent: "text-emerald-700 dark:text-emerald-300",
    icon: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200",
    active: "border-emerald-700 bg-emerald-700 text-white shadow-sm shadow-emerald-700/15",
    hover: "hover:border-emerald-200 hover:bg-emerald-50/70 dark:hover:border-emerald-400/20 dark:hover:bg-emerald-400/5",
    dot: "bg-emerald-500",
    focus: "focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-500/10"
  },
  sky: {
    accent: "text-sky-700 dark:text-sky-300",
    icon: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-200",
    active: "border-sky-700 bg-sky-700 text-white shadow-sm shadow-sky-700/15",
    hover: "hover:border-sky-200 hover:bg-sky-50/70 dark:hover:border-sky-400/20 dark:hover:bg-sky-400/5",
    dot: "bg-sky-500",
    focus: "focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-500/10"
  }
} as const;

function normalize(value: string) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i");
}

function topicMatches(
  topic: SubjectCatalogTopic,
  unitTitle: string,
  section: SubjectCatalogSection,
  needle: string
) {
  if (!needle) return true;
  return normalize([
    topic.title,
    topic.summary ?? "",
    unitTitle,
    section.title,
    section.eyebrow ?? "",
    section.description ?? ""
  ].join(" ")).includes(needle);
}

function TopicRows({
  topics,
  theme
}: {
  topics: SubjectCatalogTopic[];
  theme: Props["theme"];
}) {
  const tone = tones[theme ?? "violet"];

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
      {topics.map((topic) => (
        <li key={topic.id ?? topic.href} className="px-3 py-1 sm:px-4">
          <div className="flex min-w-0 items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-slate-50 dark:hover:bg-slate-800/45">
            <span className={"h-2 w-2 shrink-0 rounded-full " + tone.dot} aria-hidden="true" />
            <Link
              href={topic.href}
              className="min-w-0 flex-1 text-sm font-semibold leading-6 text-slate-800 underline-offset-4 hover:underline dark:text-slate-100"
            >
              {topic.title}
              {topic.summary ? (
                <span className="mt-0.5 block text-xs font-normal leading-5 text-slate-500 dark:text-slate-400">
                  {topic.summary}
                </span>
              ) : null}
            </Link>
            {topic.status ? (
              <span className="mt-1 shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300 sm:mt-0">
                {topic.status}
              </span>
            ) : null}
            {topic.practiceHref ? (
              <Link
                href={topic.practiceHref}
                className={"hidden shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold sm:inline-flex " + tone.icon}
              >
                {topic.practiceLabel ?? "Test"}
                <ArrowRight className="h-3 w-3" />
              </Link>
            ) : null}
            <Link
              href={topic.href}
              aria-label={topic.title + " konusunu aç"}
              className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition " + tone.accent}
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {topic.practiceHref ? (
            <Link
              href={topic.practiceHref}
              className={"mb-2 ml-7 inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-bold sm:hidden " + tone.icon}
            >
              {topic.practiceLabel ?? "Test"}
              <ArrowRight className="h-3 w-3" />
            </Link>
          ) : null}
        </li>
      ))}
    </ul>
  );
}

export function SubjectCourseExplorer({
  sections,
  theme = "violet",
  searchPlaceholder = "Konu veya ünite ara...",
  heading = "Konunu bul",
  description = "Konu adını yaz veya ilgili bölümü aç.",
  sectionMode = "tabs",
  initialSection = ALL
}: Props) {
  const tone = tones[theme];
  const [query, setQuery] = useState("");
  const [selectedSection, setSelectedSection] = useState(initialSection);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(() => new Set());
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(() => new Set());

  const searching = query.trim().length > 0;
  // While searching, include matches from every level/path instead of silently
  // limiting results to the initially selected Physics pathway.
  const effectiveSection = searching && sectionMode === "tabs" ? ALL : selectedSection;

  const filteredSections = useMemo(() => {
    const needle = normalize(query.trim());
    return sections
      .filter((section) => effectiveSection === ALL || section.id === effectiveSection)
      .map((section) => {
        const visibleTopics = (section.topics ?? []).filter((topic) =>
          topicMatches(topic, "", section, needle)
        );
        const visibleUnits = (section.units ?? [])
          .map((unit) => ({
            ...unit,
            visibleTopics: unit.topics.filter((topic) =>
              topicMatches(topic, unit.title, section, needle)
            )
          }))
          .filter((unit) => unit.visibleTopics.length > 0);
        const visibleCount = visibleTopics.length + visibleUnits.reduce(
          (sum, unit) => sum + unit.visibleTopics.length,
          0
        );
        return { ...section, visibleTopics, visibleUnits, visibleCount };
      })
      .filter((section) => section.visibleCount > 0);
  }, [sections, query, effectiveSection]);

  const visibleCount = filteredSections.reduce((sum, section) => sum + section.visibleCount, 0);
  const totalCount = sections.reduce(
    (sum, section) =>
      sum +
      (section.topics?.length ?? 0) +
      (section.units ?? []).reduce((unitSum, unit) => unitSum + unit.topics.length, 0),
    0
  );
  const totalUnits = sections.reduce((sum, section) => sum + (section.units?.length ?? 0), 0);
  const showTabs = sectionMode === "tabs" && sections.length > 1;

  function toggleSection(id: string) {
    setExpandedSections((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function toggleUnit(key: string) {
    setExpandedUnits((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function clearSearch() {
    setQuery("");
  }

  function selectSection(id: string) {
    setSelectedSection(id);
    setQuery("");
  }

  return (
    <section className="space-y-4" aria-label="Ders konu kataloğu">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <BookOpen className={"h-4 w-4 " + tone.accent} />
              <p className={"text-[10px] font-black uppercase tracking-[.16em] " + tone.accent}>
                KONU KATALOĞU
              </p>
            </div>
            <h2 className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white sm:text-xl">
              {heading}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
              {description}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-3 py-2 text-right dark:bg-slate-800/70">
            <p className="text-lg font-black tabular-nums text-slate-900 dark:text-white">{totalCount}</p>
            <p className="text-[10px] font-semibold text-slate-500">konu başlığı</p>
          </div>
        </div>

        <label className={"mt-4 flex min-h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3 transition dark:border-slate-700 dark:bg-slate-950/60 " + tone.focus}>
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <span className="sr-only">Konu veya ünite ara</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={searchPlaceholder}
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          {query ? (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Aramayı temizle"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-white dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </label>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-slate-500" aria-live="polite">
            {visibleCount} / {totalCount} konu gösteriliyor
          </p>
          <p className="text-[10px] text-slate-400">
            {totalUnits > 0 ? totalUnits + " ünite" : sections.length + " dönem"}
            {searching && showTabs ? " · Arama tüm çalışma yollarında" : ""}
          </p>
        </div>
      </div>

      {showTabs ? (
        <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-none" aria-label="Çalışma yolu seç">
          <button
            type="button"
            onClick={() => selectSection(ALL)}
            aria-pressed={selectedSection === ALL && !searching}
            className={
              "min-h-10 shrink-0 rounded-xl border px-3.5 text-xs font-bold transition " +
              (selectedSection === ALL && !searching
                ? tone.active
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300")
            }
          >
            Tüm yollar
          </button>
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => selectSection(section.id)}
              aria-pressed={selectedSection === section.id && !searching}
              title={section.title}
              className={
                "min-h-10 shrink-0 rounded-xl border px-3.5 text-xs font-bold transition " +
                (selectedSection === section.id && !searching
                  ? tone.active
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300")
              }
            >
              {section.shortLabel ?? section.title}
            </button>
          ))}
        </nav>
      ) : null}

      {filteredSections.length ? (
        <div className="space-y-3">
          {filteredSections.map((section) => {
            const canCollapseSection =
              sectionMode === "accordion" || (sectionMode === "tabs" && effectiveSection === ALL);
            const sectionOpen = searching || !canCollapseSection || expandedSections.has(section.id);
            const sectionCount = section.visibleCount;

            return (
              <article
                key={section.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                {canCollapseSection ? (
                  <button
                    type="button"
                    aria-expanded={sectionOpen}
                    onClick={() => toggleSection(section.id)}
                    className={"flex min-h-[76px] w-full items-center gap-3 px-4 py-3 text-left transition " + tone.hover}
                  >
                    <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black " + tone.icon}>
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      {section.eyebrow ? (
                        <span className={"block text-[9px] font-black uppercase tracking-[.14em] " + tone.accent}>
                          {section.eyebrow}
                        </span>
                      ) : null}
                      <span className="mt-0.5 block text-sm font-extrabold leading-5 text-slate-900 dark:text-white">
                        {section.title}
                      </span>
                      {section.description ? (
                        <span className="mt-0.5 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                          {section.description}
                        </span>
                      ) : null}
                    </span>
                    <span className="shrink-0 text-right">
                      <span className="block text-sm font-black tabular-nums text-slate-800 dark:text-slate-100">{sectionCount}</span>
                      <span className="block text-[10px] text-slate-500">konu</span>
                    </span>
                    <ChevronDown className={"h-4 w-4 shrink-0 text-slate-400 transition " + (sectionOpen ? "rotate-180" : "")} />
                  </button>
                ) : (
                  <div className="border-b border-slate-100 px-4 py-4 dark:border-slate-800">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-black " + tone.icon}>
                        <BookOpen className="h-4 w-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        {section.eyebrow ? (
                          <p className={"break-words text-[9px] font-black uppercase tracking-[.14em] " + tone.accent}>
                            {section.eyebrow}
                          </p>
                        ) : null}
                        <h3 className="mt-1 break-words text-base font-extrabold leading-6 text-slate-900 dark:text-white">{section.title}</h3>
                        {section.description ? (
                          <p className="mt-1 break-words text-sm leading-6 text-slate-500 dark:text-slate-400">{section.description}</p>
                        ) : null}
                      </div>
                    </div>
                    {section.sourceUrl ? (
                      <a
                        href={section.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={"ml-[52px] mt-3 inline-flex max-w-[calc(100%-52px)] items-center gap-1.5 rounded-lg px-3 py-2 text-[10px] font-bold whitespace-normal break-words " + tone.icon}
                      >
                        <span className="min-w-0 break-words">{section.sourceLabel ?? "MEB kaynağı"}</span>
                        <ExternalLink className="h-3 w-3 shrink-0" />
                      </a>
                    ) : null}
                  </div>
                )}

                {sectionOpen ? (
                  <div>
                    {section.visibleTopics.length ? (
                      <TopicRows topics={section.visibleTopics} theme={theme} />
                    ) : null}

                    {section.visibleUnits.length ? (
                      <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {section.visibleUnits.map((unit) => {
                          const key = section.id + "::" + unit.id;
                          const unitOpen = searching || expandedUnits.has(key);
                          return (
                            <div key={key}>
                              <div className="flex items-center gap-2 px-3 py-1 sm:px-4">
                                <button
                                  type="button"
                                  aria-expanded={unitOpen}
                                  onClick={() => toggleUnit(key)}
                                  className={"flex min-h-[62px] min-w-0 flex-1 items-center gap-3 rounded-xl px-2 py-2 text-left transition " + tone.hover}
                                >
                                  <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-lg " + tone.icon}>
                                    <BookOpen className="h-4 w-4" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-sm font-bold leading-5 text-slate-800 dark:text-slate-100">{unit.title}</span>
                                    {unit.summary ? (
                                      <span className="mt-0.5 block text-xs leading-5 text-slate-500 dark:text-slate-400">{unit.summary}</span>
                                    ) : null}
                                  </span>
                                  <span className="shrink-0 text-right">
                                    <span className="block text-xs font-bold tabular-nums text-slate-700 dark:text-slate-200">{unit.visibleTopics.length}</span>
                                    <span className="block text-[9px] text-slate-400">konu</span>
                                  </span>
                                  <ChevronDown className={"h-4 w-4 shrink-0 text-slate-400 transition " + (unitOpen ? "rotate-180" : "")} />
                                </button>
                                {unit.sourceUrl ? (
                                  <a
                                    href={unit.sourceUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={unit.title + " resmî kaynağını aç"}
                                    title="MEB kaynağını aç"
                                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                  </a>
                                ) : null}
                              </div>
                              {unitOpen ? (
                                <div className="pb-2 pl-2 sm:pl-4">
                                  {unit.summary ? (
                                    <p className="px-5 pb-2 text-xs leading-5 text-slate-500 dark:text-slate-400">{unit.summary}</p>
                                  ) : null}
                                  <TopicRows topics={unit.visibleTopics} theme={theme} />
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-10 text-center dark:border-slate-700 dark:bg-slate-900">
          <Search className="mx-auto h-6 w-6 text-slate-300" />
          <h3 className="mt-3 text-sm font-extrabold text-slate-900 dark:text-white">Aramana uygun konu bulunamadı</h3>
          <p className="mt-1 text-xs leading-5 text-slate-500">Konu adını, üniteyi veya seçili çalışma yolunu değiştirmeyi dene.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedSection(ALL);
            }}
            className={"mt-3 inline-flex min-h-9 items-center gap-2 rounded-lg px-3 text-xs font-bold " + tone.accent}
          >
            <X className="h-3.5 w-3.5" />
            Aramayı temizle ve tüm yolları göster
          </button>
        </div>
      )}
    </section>
  );
}
