"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3 } from "lucide-react";

const targets = [
  { label: "TYT", date: new Date("2027-06-19T00:00:00+03:00").getTime() },
  { label: "AYT", date: new Date("2027-06-20T00:00:00+03:00").getTime() }
];

export function CompactExamCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const daysLeft = (date: number) => now === null ? "—" : String(Math.max(0, Math.ceil((date - now) / 86_400_000)));

  return (
    <section aria-label="2027 YKS geri sayımı" className="compact-exam-countdown flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200/70 bg-white/75 px-4 py-3 shadow-sm shadow-violet-950/[.035] backdrop-blur-xl dark:border-violet-300/15 dark:bg-slate-900/75 sm:px-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">
          <CalendarDays className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Hedefine kalan süre</p>
          <p className="text-sm font-extrabold text-slate-900 dark:text-white sm:text-base">2027 YKS</p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        {targets.map((target) => (
          <div key={target.label} className="rounded-xl border border-slate-200/80 bg-slate-50/80 px-3 py-2 text-center dark:border-slate-700 dark:bg-slate-950/60">
            <p className="text-[9px] font-black tracking-[.15em] text-slate-500 dark:text-slate-400">{target.label}</p>
            <p className="mt-0.5 text-lg font-black tabular-nums leading-none text-slate-950 dark:text-white">{daysLeft(target.date)} <span className="text-[10px] font-bold text-slate-500">gün</span></p>
          </div>
        ))}
        <span className="hidden items-center gap-1 text-[10px] font-semibold text-slate-400 md:inline-flex"><Clock3 className="h-3.5 w-3.5" /> Her dakika güncellenir</span>
      </div>
    </section>
  );
}
