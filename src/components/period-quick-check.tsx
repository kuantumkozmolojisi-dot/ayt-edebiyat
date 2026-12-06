"use client";

import { useMemo, useState } from "react";
import { checkPeriodQuickQuestion } from "@/app/period-actions";
import { CheckCircle2, RotateCcw, XCircle, ChevronRight, Trophy } from "lucide-react";

type QuizQuestion = {
  id: string;
  body: string;
  options: string[];
  difficulty?: string;
  source?: string | null;
};
type Props = { periodName: string; periodSlug: string; questions: QuizQuestion[] };

export function PeriodQuickCheck({ periodName, questions }: Props) {
  // Only database questions that passed source and editorial review are shown.
  const quiz = useMemo(() => questions.slice(0, 5), [questions]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; correctOption: string; explanation: string } | null>(null);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  const current = quiz[index]!;
  const revealed = selected !== null;
  const finished = index >= quiz.length;

  if (!quiz.length) return <div className="rounded-3xl border bg-muted/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">Kendini dene</h2><p className="mt-2 text-sm text-muted-foreground">Bu dönem için doğrulanmış soru henüz eklenmedi. Soru havuzu hazırlanıyor.</p></div>;

  const chooseAnswer = async (selectedIndex: number) => {
    if (selected !== null || checking) return;
    setSelected(selectedIndex);
    setCheckError("");

    setChecking(true);
    try {
      const result = await checkPeriodQuickQuestion(current.id, String.fromCharCode(65 + selectedIndex));
      setFeedback({
        isCorrect: Boolean(result.isCorrect),
        correctOption: String(result.correctOption),
        explanation: String(result.explanation ?? "")
      });
    } catch (error) {
      setSelected(null);
      setCheckError(error instanceof Error ? error.message : "Cevap kontrol edilemedi. Yeniden dene.");
    } finally {
      setChecking(false);
    }
  };

  const next = () => {
    if (selected === null || !feedback || checking) return;
    setAnswers((old) => [...old, feedback.isCorrect]);
    setSelected(null);
    setFeedback(null);
    setIndex((old) => old + 1);
  };
  const restart = () => {
    setIndex(0);
    setSelected(null);
    setFeedback(null);
    setAnswers([]);
    setChecking(false);
    setCheckError("");
  };

  if (finished) {
    const score = answers.filter(Boolean).length;
    return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
      <div className="flex items-center gap-3"><span className="rounded-2xl bg-violet-100 p-3 text-violet-700"><Trophy size={24}/></span><div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">Mini deneme tamamlandı</p><h2 className="text-2xl font-bold text-slate-950">{periodName}</h2></div></div>
      <p className="mt-5 text-4xl font-black text-slate-900">{score} / {quiz.length}</p><p className="mt-1 text-sm text-slate-600">{score === quiz.length ? "Harika! Tüm soruları doğru yaptın." : "Yanlışlarını açıklamalarıyla tekrar et; bilgini pekiştir."}</p>
      <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white"><RotateCcw size={16}/> Yeniden çöz</button>
    </section>;
  }

  return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">AYT mini deneme</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Bilgini ölç · {periodName}</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">Soru {index + 1} / {quiz.length}</span></div>
    <div className="mt-5 h-2 overflow-hidden rounded-full bg-violet-100"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all" style={{width:`${((index + 1) / quiz.length) * 100}%`}}/></div>
    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500"><span className="rounded-full bg-white px-2.5 py-1">{current.difficulty === "hard" ? "Zor" : current.difficulty === "easy" ? "Temel" : "Orta"}</span><span>·</span><span>5 seçenekli soru</span></div>
    <h3 className="mt-4 text-base font-semibold leading-7 text-slate-900 sm:text-lg">{current.body}</h3>
    <div className="mt-4 grid gap-2">{current.options.map((option, i) => {
      const letter = String.fromCharCode(65 + i);
      const correct = revealed && feedback?.correctOption === letter;
      const wrong = revealed && feedback && i === selected && !feedback.isCorrect;
      return <button key={i} type="button" disabled={revealed} onClick={() => void chooseAnswer(i)} className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-6 transition ${correct ? "border-emerald-500 bg-emerald-50 text-emerald-950" : wrong ? "border-rose-400 bg-rose-50 text-rose-950" : selected === i ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200" : "border-slate-200 bg-white/90 hover:border-violet-300 hover:bg-white"}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black">{letter}</span><span className="flex-1">{option}</span>{correct && <CheckCircle2 className="mt-1 shrink-0 text-emerald-700" size={18} />}{wrong && <XCircle className="mt-1 shrink-0 text-rose-700" size={18}/>}</button>;
    })}</div>
    {checking && <p role="status" className="mt-4 text-sm text-slate-600">Cevabın kontrol ediliyor...</p>}
    {checkError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{checkError}</p>}
    {revealed && feedback && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6"><p className={feedback.isCorrect ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>{feedback.isCorrect ? "Doğru cevap!" : `Doğru cevap: ${feedback.correctOption}`}</p><p className="mt-1 text-slate-700">{feedback.explanation}</p>{current.source && <p className="mt-2 text-xs text-slate-500">Kaynak: {current.source}</p>}</div>}
    <div className="mt-5 flex items-center justify-between gap-3"><p className="text-xs text-slate-500">Doğru: {answers.filter(Boolean).length} · Yanlış: {answers.filter((x) => !x).length}</p><button type="button" disabled={selected === null || !feedback || checking} onClick={next} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{index === quiz.length - 1 ? "Sonucu gör" : "Sonraki soru"}<ChevronRight size={16}/></button></div>
  </section>;
}
