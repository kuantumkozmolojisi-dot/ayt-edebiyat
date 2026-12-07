import { BookOpenCheck, Lightbulb, GraduationCap } from "lucide-react";

type LessonSection = { title: string; lines: string[] };
type LessonTheme = "violet" | "emerald" | "sky";

const lessonTones: Record<LessonTheme, { icon: string; bullet: string }> = {
  violet: { icon: "text-violet-600 dark:text-violet-300", bullet: "bg-violet-500" },
  emerald: { icon: "text-emerald-600 dark:text-emerald-300", bullet: "bg-emerald-500" },
  sky: { icon: "text-sky-600 dark:text-sky-300", bullet: "bg-sky-500" }
};

function splitSections(content: string): LessonSection[] {
  const sections: LessonSection[] = [];
  let current: LessonSection = { title: "Konu anlatımı", lines: [] };

  for (const rawLine of (content ?? "").split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("## ")) {
      if (current.lines.length) sections.push(current);
      current = { title: line.slice(3).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.lines.length) sections.push(current);
  return sections;
}

function RichLine({ line, bulletColor }: { line: string; bulletColor: string }) {
  const isBullet = line.startsWith("- ");
  const content = isBullet ? line.slice(2) : line;
  const parts = content.split(/(https?:\/\/[^\s)]+)/g);

  return (
    <p className={"max-w-3xl text-[15px] leading-8 text-slate-700 dark:text-slate-300 " + (isBullet ? "flex items-start gap-3" : "")}>
      {isBullet ? (
        <span className={"mt-[13px] h-1.5 w-1.5 shrink-0 rounded-full " + bulletColor} aria-hidden="true" />
      ) : null}
      <span>
        {parts.map((part, index) =>
          /^https?:\/\//.test(part) ? (
            <a
              key={index}
              href={part}
              target="_blank"
              rel="noreferrer"
              className="break-all font-semibold text-violet-700 underline decoration-violet-300 underline-offset-4 dark:text-violet-300"
            >
              {part}
            </a>
          ) : part
        )}
      </span>
    </p>
  );
}

export function TopicLessonContent({
  content,
  theme = "violet"
}: {
  content: string | null;
  theme?: LessonTheme;
}) {
  const sections = splitSections(content ?? "");
  const tone = lessonTones[theme];

  if (!sections.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Bu konunun ayrıntılı anlatımı hazırlanıyor.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-900">
        <BookOpenCheck size={18} className={"mt-0.5 shrink-0 " + tone.icon} />
        <p className="text-xs leading-5 text-slate-600 dark:text-slate-300">
          Konuyu sırayla oku. Önemli kavramları ve örnekleri kendi notlarına ekle.
        </p>
      </div>
      <article className="rounded-2xl border border-slate-200 bg-white px-4 py-2 dark:border-slate-800 dark:bg-slate-900 sm:px-7">
        {sections.map((section, index) => (
          <section
            key={section.title + "-" + index}
            className="border-b border-slate-100 py-5 last:border-b-0 dark:border-slate-800 sm:py-7"
          >
            <div className="mb-3 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="pt-1 text-base font-extrabold leading-6 text-slate-950 dark:text-white sm:text-lg">
                {section.title}
              </h3>
            </div>
            <div className="space-y-3 pl-0 sm:pl-11">
              {section.lines.map((line, lineIndex) => (
                <RichLine key={lineIndex} line={line} bulletColor={tone.bullet} />
              ))}
            </div>
          </section>
        ))}
      </article>
    </div>
  );
}

export function TopicExamNotes({ content }: { content: string | null }) {
  const lines = (content ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (!lines.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 px-4 py-6 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        Bu konu için sınav notları hazırlanıyor.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <aside className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-400/15 dark:bg-amber-400/5 sm:p-5">
        <div className="mb-3 flex items-center gap-2 text-amber-950 dark:text-amber-100">
          <Lightbulb size={18} className="shrink-0" />
          <h3 className="text-sm font-extrabold">Sınavda dikkat et</h3>
        </div>
        <div className="space-y-2.5">
          {lines.map((line, index) => (
            <RichLine
              key={index}
              line={line.startsWith("- ") ? line : "- " + line}
              bulletColor="bg-amber-500"
            />
          ))}
        </div>
      </aside>
      <div className="flex items-start gap-3 px-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
        <GraduationCap className="mt-0.5 h-4 w-4 shrink-0" />
        <p>Bu notlar hızlı tekrar içindir. Önce ayrıntılı anlatımı öğrenip ardından soru çözerek bilgiyi pekiştir.</p>
      </div>
    </div>
  );
}
