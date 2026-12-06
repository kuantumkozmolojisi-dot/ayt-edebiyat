import type { HistorySource } from "@/lib/history-queries";
import { isAytHeading, type HistoryLevel } from "@/lib/history-level";

type ContentMode = "all" | "summary" | "lesson" | "exam";

function sectionsOf(value: string) {
  const result: { title: string; lines: string[] }[] = [];
  let current = { title: "Konu anlatımı", lines: [] as string[] };
  for (const raw of (value ?? "").split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("## ")) {
      if (current.lines.length) result.push(current);
      current = { title: line.slice(3).trim(), lines: [] };
    } else current.lines.push(line);
  }
  if (current.lines.length) result.push(current);
  return result;
}

function ContentLine({ value }: { value: string }) {
  const bullet = value.startsWith("- ");
  const text = bullet ? value.slice(2) : value;
  const parts = text.split(/(https:\/\/[^\s)]+)/g);
  return (
    <p className={bullet ? "flex gap-3 text-sm leading-7 text-slate-700 dark:text-slate-300" : "text-sm leading-7 text-slate-700 dark:text-slate-300"}>
      {bullet ? <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-600" /> : null}
      <span>{parts.map((part, index) => /^https:\/\//.test(part)
        ? <a key={index} href={part} target="_blank" rel="noreferrer" className="break-all font-semibold text-violet-700 underline dark:text-violet-300">{part}</a>
        : part)}</span>
    </p>
  );
}

function SectionList({ sections }: { sections: { title: string; lines: string[] }[] }) {
  return (
    <>
      {sections.map((section, index) => {
        const ayt = isAytHeading(section.title);
        const tagged = ayt || /^TYT(\s|·|:|-)/.test(section.title);
        const heading = section.title.replace(/^(TYT|AYT)\s*[·:-]\s*/, "");
        return (
          <section key={section.title + index} className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-xs font-black text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{String(index + 1).padStart(2, "0")}</span>
              <div className="min-w-0 flex-1">
                {tagged && !ayt ? <span className="mb-1 inline-flex rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">TYT · Temel düzey</span> : null}
                {ayt ? <span className="mb-1 inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">AYT · Derinleştirme</span> : null}
                <h2 className="pt-1 font-black">{heading}</h2>
              </div>
            </div>
            <div className="space-y-2.5">{section.lines.map((line, lineIndex) => <ContentLine key={lineIndex} value={line} />)}</div>
          </section>
        );
      })}
    </>
  );
}

const emptyBox = "rounded-2xl border border-dashed border-violet-200 bg-violet-50/60 p-5 text-sm text-slate-600 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-slate-300";

export function HistoryArticleContent({
  summary,
  content,
  examNotes,
  sources,
  mode = "all",
  level
}: {
  summary?: string | null;
  content?: string | null;
  examNotes?: string | null;
  sources?: HistorySource[] | null;
  mode?: ContentMode;
  level?: HistoryLevel;
}) {
  const allSections = sectionsOf(content ?? "");
  const coreSections = allSections.filter((section) => !isAytHeading(section.title));
  const aytSections = allSections.filter((section) => isAytHeading(section.title));
  const sections = level === "tyt" ? coreSections : level === "ayt" && aytSections.length ? aytSections : allSections;
  const showCoreFold = level === "ayt" && aytSections.length > 0 && coreSections.length > 0;
  // Sınav notlarında "AYT:" ile başlayan maddeler yalnızca AYT görünümünde yer alır.
  const notes = (examNotes ?? "")
    .split("\n")
    .map((line) => line.trim().replace(/^- /, ""))
    .filter((line) => line && !(level === "tyt" && line.startsWith("AYT:")));
  const safeSources = (Array.isArray(sources) ? sources : []).filter(
    (source) => source && typeof source.title === "string" && /^https:\/\//i.test(source.url ?? "")
  );
  const showSummary = mode === "all" || mode === "summary";
  const showLesson = mode === "all" || mode === "lesson";
  const showExam = mode === "all" || mode === "exam";

  return (
    <div className="space-y-6">
      {showSummary ? (
        summary ? <section className="rounded-3xl border border-violet-100 bg-gradient-to-br from-[#faf8ff] via-white to-[#f0f8ff] p-5 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-7">
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Büyük resim · kısa özet</p>
          <p className="mt-3 whitespace-pre-line text-base leading-8 text-slate-800 dark:text-slate-200">{summary}</p>
        </section> : <p className={emptyBox}>Bu konu için kısa özet henüz eklenmedi.</p>
      ) : null}

      {showLesson ? (
        <div className="space-y-4">
          {sections.length ? <SectionList sections={sections} /> : <p className={emptyBox}>Bu konu için ayrıntılı anlatım henüz eklenmedi.</p>}
          {showCoreFold ? (
            <details className="rounded-2xl border border-sky-200 bg-sky-50/50 p-3 dark:border-sky-900 dark:bg-sky-950/20">
              <summary className="flex min-h-11 cursor-pointer items-center px-2 text-sm font-black text-sky-900 dark:text-sky-200">Temel anlatımı (TYT) da göster</summary>
              <div className="mt-3 space-y-4"><SectionList sections={coreSections} /></div>
            </details>
          ) : null}
        </div>
      ) : null}

      {showExam ? (
        notes.length ? <section className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5 dark:border-violet-900 dark:bg-violet-950/30">
          <h2 className="font-black text-violet-950 dark:text-violet-100">Sınavda dikkat et</h2>
          <ul className="mt-3 space-y-2">{notes.map((note, index) => <li key={index} className="flex gap-3 text-sm leading-7 text-violet-950 dark:text-violet-100"><span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-700" /><span>{note}</span></li>)}</ul>
        </section> : <p className={emptyBox}>Bu konu için sınav notları henüz eklenmedi.</p>
      ) : null}

      {safeSources.length ? <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="font-black">Kaynaklar ve ileri okuma</h2>
        <ul className="mt-3 space-y-2">{safeSources.map((source, index) => <li key={source.url + index}>
          <a href={source.url} target="_blank" rel="noreferrer" className="text-sm font-semibold text-violet-700 underline dark:text-violet-300">{source.title}</a>
          {source.kind ? <span className="ml-2 text-xs text-slate-500">({source.kind})</span> : null}
        </li>)}</ul>
      </section> : null}
    </div>
  );
}
