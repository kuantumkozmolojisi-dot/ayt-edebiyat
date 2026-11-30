import Link from "next/link";
import { HISTORY_LEVELS, type HistoryLevel } from "@/lib/history-level";

export function HistoryLevelSwitch({ active, hrefFor }: { active: HistoryLevel; hrefFor: (level: HistoryLevel) => string }) {
  return (
    <nav aria-label="Sınav düzeyi" className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      {HISTORY_LEVELS.map((level) => {
        const selected = active === level.id;
        return (
          <Link
            key={level.id}
            href={hrefFor(level.id)}
            aria-current={selected ? "true" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center rounded-xl px-2 py-2 text-center transition ${selected ? (level.id === "tyt" ? "bg-sky-700 text-white shadow-md" : "bg-violet-600 text-white shadow-md") : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}
          >
            <span className="text-sm font-black sm:text-base">{level.label}</span>
            <span className={`mt-0.5 text-[11px] leading-4 ${selected ? "text-white/85" : "text-slate-500 dark:text-slate-400"}`}>{level.caption}</span>
          </Link>
        );
      })}
    </nav>
  );
}
