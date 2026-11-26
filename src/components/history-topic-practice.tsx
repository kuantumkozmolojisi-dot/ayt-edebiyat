"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { HistoryPracticeQuestion } from "@/lib/history-question-bank";

export function HistoryTopicPractice({ questions, topicTitle }: { questions: HistoryPracticeQuestion[]; topicTitle: string }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const current = questions[index];
  const correctCount = useMemo(() => results.filter(Boolean).length, [results]);

  if (!questions.length) return null;

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setResults([]);
    setFinished(false);
  };

  const checkAnswer = () => {
    if (selected === null || checked) return;
    setResults((previous) => [...previous, selected === current.answer]);
    setChecked(true);
  };

  const next = () => {
    if (index === questions.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected(null);
    setChecked(false);
  };

  return (
    <section className="history-practice-panel overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-white shadow-sm dark:border-violet-300/15 dark:bg-slate-900" aria-labelledby="history-practice-heading">
      <div className="border-b border-violet-100 bg-gradient-to-r from-violet-50 via-white to-amber-50/60 px-5 py-5 dark:border-violet-300/10 dark:from-violet-950/35 dark:via-slate-900 dark:to-amber-950/10 sm:px-7">
        <p className="text-[10px] font-black uppercase tracking-[.17em] text-violet-700 dark:text-violet-300">Konuya özel alıştırma</p>
        <h2 id="history-practice-heading" className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white">10 soruyla kendini dene</h2>
        <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{topicTitle} · Özgün, beş seçenekli konu soruları</p>
      </div>

      <div className="p-5 sm:p-7">
        {finished ? (
          <div className="py-5 text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200"><CheckCircle2 className="h-7 w-7" /></span>
            <p className="mt-4 text-sm font-bold text-violet-700 dark:text-violet-300">Alıştırma tamamlandı</p>
            <p className="mt-1 text-4xl font-black tabular-nums text-slate-950 dark:text-white">{correctCount} <span className="text-lg text-slate-400">/ {questions.length}</span></p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{correctCount >= 8 ? "Çok iyi! Konuyu büyük ölçüde kavramışsın." : correctCount >= 5 ? "İyi ilerleme. Yanlışlarını gözden geçirip tekrar dene." : "Konu özetine dönüp yeniden çalışman faydalı olabilir."}</p>
            <button type="button" onClick={restart} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-violet-800"><RotateCcw className="h-4 w-4" /> Yeniden çöz</button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400">Soru {index + 1} / {questions.length}</span>
              <span className="text-xs font-bold tabular-nums text-violet-700 dark:text-violet-300">{Math.round(((index + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 transition-all" style={{ width: ((index + 1) / questions.length) * 100 + "%" }} /></div>
            <h3 className="mt-6 text-base font-extrabold leading-7 text-slate-950 dark:text-white sm:text-lg">{current.prompt}</h3>
            <div className="mt-4 grid gap-2.5">
              {current.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === current.answer;
                const isSelected = selected === optionIndex;
                const resultClass = checked
                  ? isCorrect ? "border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-100"
                    : isSelected ? "border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-100"
                    : "border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400"
                  : isSelected ? "border-violet-400 bg-violet-50 text-violet-950 dark:border-violet-400/50 dark:bg-violet-400/10 dark:text-violet-100"
                  : "border-slate-200 bg-white text-slate-800 hover:border-violet-300 hover:bg-violet-50/60 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-violet-400/40";
                return (
                  <button key={optionIndex} type="button" disabled={checked} onClick={() => setSelected(optionIndex)} className={"flex min-h-12 items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-6 transition " + resultClass}>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-black text-slate-600 dark:bg-slate-800 dark:text-slate-200">{String.fromCharCode(65 + optionIndex)}</span>
                    <span className="min-w-0 flex-1 pt-0.5">{option}</span>
                    {checked && isCorrect ? <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" /> : null}
                    {checked && isSelected && !isCorrect ? <XCircle className="mt-1 h-4 w-4 shrink-0" /> : null}
                  </button>
                );
              })}
            </div>
            {checked ? <div className="mt-4 rounded-2xl border border-violet-200/70 bg-violet-50/70 p-4 text-sm leading-6 text-violet-950 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100"><p className="font-black">{selected === current.answer ? "Doğru cevap!" : "Doğru cevap: " + String.fromCharCode(65 + current.answer)}</p><p className="mt-1">{current.explanation}</p></div> : null}
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-slate-500">Kontrol edilen: {results.length}/{questions.length}</span>
              {!checked ? <button type="button" disabled={selected === null} onClick={checkAnswer} className="min-h-11 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-40">Cevabı kontrol et</button> : <button type="button" onClick={next} className="min-h-11 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-violet-800">{index === questions.length - 1 ? "Sonucu gör" : "Sonraki soru"}</button>}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
