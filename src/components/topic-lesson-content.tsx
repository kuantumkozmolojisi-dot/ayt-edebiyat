import { BookOpenCheck, Lightbulb, GraduationCap } from "lucide-react";

type LessonSection = { title: string; lines: string[] };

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

function RichLine({ line }: { line: string }) {
  const isBullet = line.startsWith("- ");
  const content = isBullet ? line.slice(2) : line;
  const parts = content.split(/(https?:\/\/[^\s)]+)/g);

  return (
    <div className={isBullet ? "flex gap-3 text-sm leading-7 text-slate-700 dark:text-slate-300" : "text-sm leading-7 text-slate-700 dark:text-slate-300"}>
      {isBullet && <span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />}
      <span>
        {parts.map((part, index) =>
          /^https?:\/\//.test(part) ? (
            <a key={index} href={part} target="_blank" rel="noreferrer" className="break-all font-medium text-violet-700 underline underline-offset-2 dark:text-violet-300">{part}</a>
          ) : part
        )}
      </span>
    </div>
  );
}

export function TopicLessonContent({ content }: { content: string | null }) {
  const sections = splitSections(content ?? "");
  if (!sections.length) {
    return <p className="text-sm leading-7 text-muted-foreground">Bu konunun ayrıntılı anlatımı hazırlanıyor.</p>;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 rounded-2xl border border-violet-100 bg-violet-50/70 px-4 py-3 text-sm text-violet-950 dark:border-violet-900 dark:bg-violet-950/30 dark:text-violet-100">
        <BookOpenCheck size={18} className="shrink-0" />
        <span>Konuyu bölüm bölüm çalış. Önemli ayrımları ve örnekleri özellikle not al.</span>
      </div>
      <div className="reading-lesson-grid grid gap-4 lg:grid-cols-2">
        {sections.map((section, index) => (
          <section key={section.title} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xs font-extrabold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="pt-1 text-base font-bold leading-6 text-slate-950 dark:text-white">{section.title}</h3>
            </div>
            <div className="space-y-2.5">
              {section.lines.map((line, lineIndex) => <RichLine key={lineIndex} line={line} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function TopicExamNotes({ content }: { content: string | null }) {
  const lines = (content ?? "").split("\n").map((line) => line.trim()).filter(Boolean);
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
        <div className="mb-3 flex items-center gap-2 text-amber-950 dark:text-amber-100">
          <Lightbulb size={19} />
          <h3 className="font-bold">Sınavda dikkat et</h3>
        </div>
        <div className="space-y-2.5">
          {lines.map((line, index) => <RichLine key={index} line={line.startsWith("- ") ? line : "- " + line} />)}
        </div>
      </div>
      <div className="flex items-start gap-3 rounded-2xl border bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <GraduationCap className="mt-0.5 shrink-0" size={19} />
        <p>Bu notlar hızlı tekrar içindir. Önce ayrıntılı anlatımı öğrenip ardından soru çözerek bilgiyi pekiştir.</p>
      </div>
    </div>
  );
}
