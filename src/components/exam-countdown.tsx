"use client";

import { useEffect, useState } from "react";
import { CalendarClock, Clock3, GraduationCap } from "lucide-react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

const exams = [
  {
    id: "tyt",
    label: "TYT",
    title: "Temel Yeterlilik Testi",
    dateLabel: "19 Haziran 2027 · Cumartesi",
    target: new Date("2027-06-19T00:00:00+03:00").getTime(),
    tone: "from-violet-600 to-indigo-600",
    accent: "text-violet-700 dark:text-violet-200"
  },
  {
    id: "ayt",
    label: "AYT",
    title: "Alan Yeterlilik Testleri",
    dateLabel: "20 Haziran 2027 · Pazar",
    target: new Date("2027-06-20T00:00:00+03:00").getTime(),
    tone: "from-sky-600 to-cyan-600",
    accent: "text-sky-700 dark:text-sky-200"
  }
];

function getRemaining(target: number, now: number): Parts {
  const totalSeconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-0 rounded-xl border border-slate-200/80 bg-white/80 px-2 py-3 text-center shadow-sm dark:border-slate-700 dark:bg-slate-950/45 sm:px-3">
      <span className="block text-2xl font-black tabular-nums tracking-tight text-slate-950 dark:text-white sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-1 block text-[9px] font-extrabold uppercase tracking-[.13em] text-slate-500 dark:text-slate-400 sm:text-[10px]">{label}</span>
    </div>
  );
}

export function ExamCountdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section aria-labelledby="exam-countdown-title" className="relative overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-white via-violet-50/80 to-sky-50/80 p-5 shadow-sm dark:border-violet-400/15 dark:from-slate-900 dark:via-violet-950/25 dark:to-sky-950/20 sm:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-violet-300/20 blur-3xl dark:bg-violet-400/10" />
      <div className="relative">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-black tracking-[.2em] text-violet-700 dark:text-violet-300">
              <CalendarClock className="h-4 w-4" /> HEDEFİNİ GÖR · GERİ SAYIM BAŞLASIN
            </p>
            <h2 id="exam-countdown-title" className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">2027 YKS'ye kalan süre</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300 sm:text-sm">TYT ve AYT için ayrı ayrı, saniye saniye güncellenen sayaç.</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] font-extrabold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            CANLI SAYAÇ
          </span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {exams.map((exam) => {
            const remaining = now === null ? null : getRemaining(exam.target, now);
            return (
              <article key={exam.id} className="rounded-2xl border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur-sm dark:border-slate-700/80 dark:bg-slate-900/65 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${exam.tone} text-white shadow-lg`}>
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className={`text-xl font-black tracking-tight ${exam.accent}`}>{exam.label}</h3>
                      <p className="truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400">{exam.title}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-xl bg-slate-100 px-2.5 py-1.5 text-[10px] font-extrabold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{exam.dateLabel}</span>
                </div>
                <div className="mt-4 grid grid-cols-4 gap-2" aria-live="off" aria-label={`${exam.label} sınav gününe kalan süre`}>
                  <TimeUnit value={remaining?.days ?? 0} label="Gün" />
                  <TimeUnit value={remaining?.hours ?? 0} label="Saat" />
                  <TimeUnit value={remaining?.minutes ?? 0} label="Dakika" />
                  <TimeUnit value={remaining?.seconds ?? 0} label="Saniye" />
                </div>
                {remaining && remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0 && (
                  <p className="mt-3 text-center text-xs font-extrabold text-emerald-700 dark:text-emerald-300">Sınav günü geldi. Başarılar!</p>
                )}
              </article>
            );
          })}
        </div>
        <p className="mt-4 flex items-start gap-2 text-[10px] leading-5 text-slate-500 dark:text-slate-400">
          <Clock3 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ÖSYM'nin açıkladığı resmî tarihler esas alınmıştır. Sayaç, Türkiye saatiyle sınav gününün 00.00 anına geri sayar; sınav oturum saatleri açıklandığında ayrıca güncellenmelidir.
        </p>
      </div>
    </section>
  );
}
