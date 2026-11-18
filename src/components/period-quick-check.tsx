"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle, ChevronRight, Trophy } from "lucide-react";
import { checkPeriodQuestionAnswer } from "@/app/donemler/actions";

type QuizQuestion = {
  id: string;
  body: string;
  options: string[];
  difficulty?: string | null;
  source?: string | null;
};
type AnswerResult = { isCorrect: boolean; correctOption: number; explanation: string };
type Props = { periodName: string; periodSlug: string; questions: QuizQuestion[] };

export function PeriodQuickCheck({ periodName, periodSlug, questions }: Props) {
  const quiz = useMemo(() => questions.slice(0, 5), [questions]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const finished = index >= quiz.length;
  const current = finished ? null : quiz[index];

  async function chooseOption(optionIndex: number) {
    if (!current || busy || result) return;
    setBusy(true);
    setError("");
    try {
      const response = await checkPeriodQuestionAnswer(current.id, optionIndex);
      if (!response.ok) {
        setError(response.message);
        return;
      }
      setSelected(optionIndex);
      setResult({
        isCorrect: response.isCorrect,
        correctOption: response.correctOption,
        explanation: response.explanation
      });
      setAnswers((old) => [...old, response.isCorrect]);
    } catch {
      setError("Cevap kontrol edilirken bağlantı hatası oluştu. Tekrar deneyebilirsin.");
    } finally {
      setBusy(false);
    }
  }

  function next() {
    if (!result) return;
    setIndex((old) => old + 1);
    setSelected(null);
    setResult(null);
    setError("");
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setResult(null);
    setAnswers([]);
    setError("");
  }

  if (!quiz.length) {
    return <div className="rounded-3xl border bg-muted/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">Kendini dene</h2><p className="mt-2 text-sm text-muted-foreground">Bu dönem için henüz yayımlanmış ve doğrulanmış soru bulunmuyor.</p></div>;
  }

  if (finished) {
    const score = answers.filter(Boolean).length;
    return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
      <div className="flex items-center gap-3"><span className="rounded-2xl bg-violet-100 p-3 text-violet-700"><Trophy size={24}/></span><div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">Mini deneme tamamlandı</p><h2 className="text-2xl font-bold text-slate-950">{periodName}</h2></div></div>
      <p className="mt-5 text-4xl font-black text-slate-900">{score} / {quiz.length}</p><p className="mt-1 text-sm text-slate-600">{score === quiz.length ? "Harika! Tüm soruları doğru yaptın." : "Yanlışlarını açıklamalarıyla tekrar et; bilgini pekiştir."}</p>
      <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white"><RotateCcw size={16}/> Yeniden çöz</button>
    </section>;
  }

  if (!current) return null;

  return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">AYT mini deneme</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Bilgini ölç · {periodName}</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">Soru {index + 1} / {quiz.length}</span></div>
    <div className="mt-5 h-2 overflow-hidden rounded-full bg-violet-100"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all" style={{width:`${((index + 1) / quiz.length) * 100}%`}}/></div>
    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500"><span className="rounded-full bg-white px-2.5 py-1">{current.difficulty === "hard" ? "Zor" : current.difficulty === "easy" ? "Temel" : "Orta"}</span><span>·</span><span>5 seçenekli soru</span></div>
    <h3 className="mt-4 text-base font-semibold leading-7 text-slate-900 sm:text-lg">{current.body}</h3>
    <div className="mt-4 grid gap-2">{current.options.map((option, i) => {
      const correct = Boolean(result) && i === result?.correctOption;
      const wrong = Boolean(result) && i === selected && i !== result?.correctOption;
      return <button key={i} type="button" disabled={busy || Boolean(result)} onClick={() => chooseOption(i)} className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-6 transition ${correct ? "border-emerald-500 bg-emerald-50 text-emerald-950" : wrong ? "border-rose-400 bg-rose-50 text-rose-950" : selected === i ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200" : "border-slate-200 bg-white/90 hover:border-violet-300 hover:bg-white"}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black">{String.fromCharCode(65+i)}</span><span className="flex-1">{option}</span>{correct && <CheckCircle2 className="mt-1 shrink-0 text-emerald-700" size={18} />}{wrong && <XCircle className="mt-1 shrink-0 text-rose-700" size={18}/>}</button>;
    })}</div>
    {busy && <p role="status" className="mt-3 text-sm text-muted-foreground">Cevabın kontrol ediliyor…</p>}
    {error && <div className="mt-4 rounded-xl border border-rose-300 bg-rose-50 p-3 text-sm text-rose-800" role="alert">{error}</div>}
    {result && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6"><p className={result.isCorrect ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>{result.isCorrect ? "Doğru cevap!" : `Doğru cevap: ${String.fromCharCode(65 + result.correctOption)}`}</p><p className="mt-1 text-slate-700">{result.explanation}</p>{current.source && <p className="mt-2 text-xs text-slate-500">Kaynak: {current.source}</p>}</div>}
    <div className="mt-5 flex items-center justify-between gap-3"><p className="text-xs text-slate-500">Doğru: {answers.filter(Boolean).length} · Yanlış: {answers.filter((x) => !x).length}</p>{result && <button type="button" onClick={next} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white">{index === quiz.length - 1 ? "Sonucu gör" : "Sonraki soru"}<ChevronRight size={16}/></button>}</div>
  </section>;
}
