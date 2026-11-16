"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";

type PeriodQuickCheckProps = {
  periodName: string;
  periodSummary: string | null;
  periods: string[];
};

export function PeriodQuickCheck({ periodName, periodSummary, periods }: PeriodQuickCheckProps) {
  const question = useMemo(() => {
    const otherPeriods = [...new Set(periods)].filter((name) => name !== periodName);
    const options = [periodName, ...otherPeriods].slice(0, 4);
    // Keep the correct answer position varied without relying on period-specific content.
    const correctIndex = options.length > 1 ? Math.min(1, options.length - 1) : 0;
    const shuffled = [...options];
    [shuffled[0], shuffled[correctIndex]] = [shuffled[correctIndex], shuffled[0]];
    return { options: shuffled, answer: correctIndex };
  }, [periodName, periods]);

  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-6 sm:p-8">
      <p className="text-sm font-semibold text-amber-900">Mini kontrol</p>
      <h2 className="mt-2 text-2xl font-bold">Kendini dene</h2>
      <p className="mt-4 font-medium leading-7">
        İncelediğin dönem <strong>{periodName}</strong>. Bu sayfada hangi edebiyat döneminin özelliklerini öğreniyorsun?
      </p>
      <div className="mt-4 grid gap-2">
        {question.options.map((option, index) => {
          const isCorrect = revealed && index === question.answer;
          const isWrong = revealed && selected === index && index !== question.answer;
          return (
            <button key={option} type="button" disabled={revealed} onClick={() => setSelected(index)}
              className={`rounded-xl border px-4 py-3 text-left text-sm transition ${selected === index ? "border-slate-900 bg-white ring-2 ring-slate-900/10" : "border-amber-200 bg-white/70 hover:bg-white"} ${isCorrect ? "border-emerald-500 bg-emerald-50" : ""} ${isWrong ? "border-rose-400 bg-rose-50" : ""}`}>
              <span className="mr-2 font-bold">{String.fromCharCode(65 + index)}.</span>{option}
              {isCorrect && <CheckCircle2 className="float-right text-emerald-700" size={18} />}
              {isWrong && <XCircle className="float-right text-rose-700" size={18} />}
            </button>
          );
        })}
      </div>
      {!revealed ? (
        <button type="button" disabled={selected === null} onClick={() => setRevealed(true)}
          className="mt-4 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">
          Cevabı kontrol et
        </button>
      ) : (
        <div className="mt-4 rounded-xl bg-white p-4 text-sm leading-6">
          <p className="font-bold">{selected === question.answer ? "Doğru cevap!" : "Bu kez olmadı."} Doğru seçenek: {String.fromCharCode(65 + question.answer)}</p>
          <p className="mt-1 text-muted-foreground">{periodSummary || `${periodName} hakkında dönem sayfasındaki bilgileri gözden geçir.`}</p>
          <button type="button" onClick={() => { setSelected(null); setRevealed(false); }}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-primary"><RotateCcw size={15} /> Yeniden dene</button>
        </div>
      )}
    </div>
  );
}
