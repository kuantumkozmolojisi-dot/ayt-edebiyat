"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clock3, Flag, RotateCcw, XCircle } from "lucide-react";
import type { SubjectPracticeQuestion } from "@/lib/subject-practice-question-bank";

type Props = {
  subject: "Tarih" | "Fizik";
  title: string;
  description: string;
  questions: SubjectPracticeQuestion[];
  durationMinutes: number;
  accent: "amber" | "sky";
};

function formatTime(seconds: number) {
  const safe = Math.max(0, seconds);
  return String(Math.floor(safe / 60)).padStart(2, "0") + ":" + String(safe % 60).padStart(2, "0");
}

const accentClasses = {
  amber: {
    eyebrow: "text-amber-800 dark:text-amber-300",
    progress: "bg-amber-600",
    selected: "border-amber-500 bg-amber-50 ring-2 ring-amber-100 dark:bg-amber-400/10 dark:ring-amber-400/10",
    primary: "bg-amber-800 hover:bg-amber-900",
    soft: "bg-amber-50 text-amber-950 dark:bg-amber-400/10 dark:text-amber-100"
  },
  sky: {
    eyebrow: "text-sky-800 dark:text-sky-300",
    progress: "bg-sky-600",
    selected: "border-sky-500 bg-sky-50 ring-2 ring-sky-100 dark:bg-sky-400/10 dark:ring-sky-400/10",
    primary: "bg-sky-800 hover:bg-sky-900",
    soft: "bg-sky-50 text-sky-950 dark:bg-sky-400/10 dark:text-sky-100"
  }
};

export function SubjectPracticeTest({ subject, title, description, questions, durationMinutes, accent }: Props) {
  const tone = accentClasses[accent];
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [remaining, setRemaining] = useState(durationMinutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    if (submitted) return;
    const timer = window.setInterval(() => setRemaining((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [submitted]);

  useEffect(() => {
    if (remaining === 0 && !submitted) setSubmitted(true);
  }, [remaining, submitted]);

  const current = questions[index];
  const selected = answers[index] ?? null;
  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    answers.forEach((answer, questionIndex) => {
      if (answer === null) blank += 1;
      else if (answer === questions[questionIndex]?.answer) correct += 1;
      else wrong += 1;
    });
    return { correct, wrong, blank, net: correct - wrong / 4 };
  }, [answers, questions]);

  const chooseAnswer = (optionIndex: number) => {
    if (submitted) return;
    setAnswers((previous) => previous.map((value, questionIndex) => questionIndex === index ? optionIndex : value));
  };

  const restart = () => {
    setIndex(0);
    setAnswers(questions.map(() => null));
    setRemaining(durationMinutes * 60);
    setSubmitted(false);
    setShowFinishConfirm(false);
    setReviewIndex(0);
  };

  const finish = () => {
    setSubmitted(true);
    setShowFinishConfirm(false);
    setReviewIndex(0);
  };

  if (!questions.length || !current) return null;

  if (submitted) {
    const reviewed = questions[reviewIndex];
    const chosen = answers[reviewIndex];
    return (
      <div className="space-y-5">
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className={"p-5 sm:p-7 " + tone.soft}>
            <p className="text-[10px] font-black uppercase tracking-[.17em]">Deneme tamamlandı · {subject}</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight">{title}</h2>
            <p className="mt-1 text-sm opacity-80">Yanıtların bu önizleme oturumunda hesaplandı; öğrenci deneme geçmişine veya veritabanına kaydedilmedi.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4 sm:p-6">
            <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-400/10"><p className="text-xs font-bold text-emerald-800 dark:text-emerald-200">Doğru</p><p className="mt-1 text-3xl font-black tabular-nums text-emerald-950 dark:text-emerald-100">{stats.correct}</p></div>
            <div className="rounded-2xl bg-rose-50 p-4 dark:bg-rose-400/10"><p className="text-xs font-bold text-rose-800 dark:text-rose-200">Yanlış</p><p className="mt-1 text-3xl font-black tabular-nums text-rose-950 dark:text-rose-100">{stats.wrong}</p></div>
            <div className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800"><p className="text-xs font-bold text-slate-600 dark:text-slate-300">Boş</p><p className="mt-1 text-3xl font-black tabular-nums text-slate-950 dark:text-white">{stats.blank}</p></div>
            <div className="rounded-2xl bg-violet-50 p-4 dark:bg-violet-400/10"><p className="text-xs font-bold text-violet-800 dark:text-violet-200">Net</p><p className="mt-1 text-3xl font-black tabular-nums text-violet-950 dark:text-violet-100">{stats.net.toFixed(2).replace(".", ",")}</p></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-4 dark:border-slate-800 sm:px-6">
            <p className="text-xs leading-5 text-muted-foreground">Net hesabı: doğru − yanlış / 4. Boş cevaplar neti etkilemez.</p>
            <button type="button" onClick={restart} className={"inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-extrabold text-white " + tone.primary}><RotateCcw className="h-4 w-4" /> Yeniden çöz</button>
          </div>
        </section>

        <section className="space-y-3" aria-labelledby="review-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div><p className={"text-[10px] font-black uppercase tracking-[.16em] " + tone.eyebrow}>Ayrıntılı değerlendirme</p><h2 id="review-heading" className="mt-1 text-xl font-black">Soruları ve açıklamaları incele</h2></div>
            <span className="text-xs font-bold text-muted-foreground">{reviewIndex + 1} / {questions.length}</span>
          </div>
          <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10">
            {questions.map((question, questionIndex) => {
              const value = answers[questionIndex];
              const correct = value === question.answer;
              const className = value === null
                ? "border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                : correct
                  ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200"
                  : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200";
              return <button key={question.id} type="button" onClick={() => setReviewIndex(questionIndex)} aria-label={(questionIndex + 1) + ". soruyu incele"} aria-pressed={reviewIndex === questionIndex} className={"min-h-10 rounded-lg border text-xs font-black " + className + (reviewIndex === questionIndex ? " ring-2 ring-violet-500 ring-offset-1" : "")}>{questionIndex + 1}</button>;
            })}
          </div>
          <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-black text-muted-foreground">SORU {reviewIndex + 1} · {reviewed.topic}</span>
              {chosen === null ? <span className="rounded-full bg-slate-100 px-3 py-1 text-[10px] font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">Boş bırakıldı</span> : chosen === reviewed.answer ? <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-black text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">Doğru cevap</span> : <span className="rounded-full bg-rose-100 px-3 py-1 text-[10px] font-black text-rose-800 dark:bg-rose-400/10 dark:text-rose-200">Yanlış cevap</span>}
            </div>
            <h3 className="mt-3 text-base font-extrabold leading-7">{reviewed.prompt}</h3>
            <div className="mt-4 space-y-2">
              {reviewed.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === reviewed.answer;
                const wasChosen = optionIndex === chosen;
                const resultClass = isCorrect
                  ? "border-emerald-300 bg-emerald-50/70 dark:border-emerald-400/30 dark:bg-emerald-400/10"
                  : wasChosen
                    ? "border-rose-300 bg-rose-50/70 dark:border-rose-400/30 dark:bg-rose-400/10"
                    : "border-slate-200 dark:border-slate-800";
                return (
                  <div key={optionIndex} className={"rounded-xl border p-3 " + resultClass}>
                    <div className="flex items-start gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[11px] font-black text-slate-700 dark:bg-slate-800 dark:text-slate-100">{String.fromCharCode(65 + optionIndex)}</span>
                      <p className="flex-1 text-sm font-semibold leading-6">{option}</p>
                      {isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" /> : wasChosen ? <XCircle className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-300" /> : null}
                    </div>
                    <p className="ml-8 mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{reviewed.optionExplanations[optionIndex]}</p>
                  </div>
                );
              })}
            </div>
            <div className={"mt-4 rounded-2xl p-4 text-sm leading-6 " + tone.soft}>
              <p className="font-black">Çözüm özeti</p><p className="mt-1">{reviewed.explanation}</p>
              <p className="mt-3 text-xs font-bold">Ölçülen kazanım: {reviewed.learningObjective}</p>
              <a href={reviewed.sourceUrl} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold underline underline-offset-4">Kaynağı incele: {reviewed.sourceTitle} <ArrowRight className="h-3 w-3" /></a>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <button type="button" disabled={reviewIndex === 0} onClick={() => setReviewIndex((value) => value - 1)} className="inline-flex min-h-10 items-center gap-1 rounded-xl border px-3 text-xs font-bold disabled:opacity-40"><ArrowLeft className="h-4 w-4" /> Önceki</button>
              <button type="button" disabled={reviewIndex === questions.length - 1} onClick={() => setReviewIndex((value) => value + 1)} className="inline-flex min-h-10 items-center gap-1 rounded-xl border px-3 text-xs font-bold disabled:opacity-40">Sonraki <ArrowRight className="h-4 w-4" /></button>
            </div>
          </article>
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className={"flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6 " + tone.soft}>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black uppercase tracking-[.17em]">{subject} · özgün soru paketi</p>
            <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{title}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 opacity-80">{description}</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-current/10 bg-white/70 px-3 py-2 text-sm font-black tabular-nums dark:bg-slate-950/40"><Clock3 className="h-4 w-4" /> {formatTime(remaining)}</div>
        </div>
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-muted-foreground">
            <span>Soru {index + 1} / {questions.length}</span><span>{answers.filter((value) => value !== null).length} yanıtlandı · {questions.length - answers.filter((value) => value !== null).length} boş</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className={"h-full rounded-full transition-all " + tone.progress} style={{ width: String(((index + 1) / questions.length) * 100) + "%" }} /></div>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
            <span className="rounded-full bg-slate-100 px-2.5 py-1 dark:bg-slate-800">{current.difficulty === "easy" ? "Kolay" : current.difficulty === "hard" ? "Zor" : "Orta"}</span><span>5 seçenekli · {current.topic}</span>
          </div>
          <h3 className="mt-4 text-base font-extrabold leading-7 sm:text-lg">{current.prompt}</h3>
          <div className="mt-4 grid gap-2.5">
            {current.options.map((option, optionIndex) => {
              const isSelected = selected === optionIndex;
              return <button key={optionIndex} type="button" onClick={() => chooseAnswer(optionIndex)} aria-pressed={isSelected} className={"flex min-h-12 items-start gap-3 rounded-xl border px-3.5 py-3 text-left text-sm leading-6 transition " + (isSelected ? tone.selected : "border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800")}>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-[11px] font-black text-slate-700 dark:bg-slate-800 dark:text-slate-100">{String.fromCharCode(65 + optionIndex)}</span><span className="min-w-0 flex-1 pt-0.5">{option}</span>{isSelected ? <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" /> : null}
              </button>;
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <button type="button" disabled={index === 0} onClick={() => setIndex((value) => value - 1)} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700"><ArrowLeft className="h-4 w-4" /> Önceki</button>
            {index < questions.length - 1
              ? <button type="button" onClick={() => setIndex((value) => value + 1)} className={"inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-extrabold text-white " + tone.primary}>Sonraki <ArrowRight className="h-4 w-4" /></button>
              : <button type="button" onClick={() => setShowFinishConfirm(true)} className={"inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-extrabold text-white " + tone.primary}><Flag className="h-4 w-4" /> Testi bitir</button>}
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2"><BookOpen className={"h-4 w-4 " + tone.eyebrow} /><h3 className="text-sm font-extrabold">Soru haritası</h3><span className="ml-auto text-[10px] font-semibold text-muted-foreground">Yanıt durumuna göre işaretlenir</span></div>
        <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-10">
          {questions.map((question, questionIndex) => <button key={question.id} type="button" onClick={() => setIndex(questionIndex)} aria-label={(questionIndex + 1) + ". soruya git"} aria-current={index === questionIndex ? "step" : undefined} className={"min-h-10 rounded-lg border text-xs font-black transition " + (index === questionIndex ? "border-violet-500 bg-violet-600 text-white" : answers[questionIndex] !== null ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200" : "border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300")}>{questionIndex + 1}</button>)}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
          <p className="text-xs leading-5 text-muted-foreground">Boş bıraktığın sorulara daha sonra dönebilirsin. Yanlış cevaplar 0,25 net götürür.</p>
          <button type="button" onClick={() => setShowFinishConfirm(true)} className="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-extrabold"><Flag className="h-4 w-4" /> Testi bitir</button>
        </div>
      </section>

      {showFinishConfirm ? (
        <div className="fixed inset-0 z-[90] flex items-end justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:items-center">
          <button type="button" aria-label="Pencereyi kapat" onClick={() => setShowFinishConfirm(false)} className="absolute inset-0" />
          <section role="dialog" aria-modal="true" aria-labelledby="finish-subject-test-title" className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6">
            <p className={"text-[10px] font-black uppercase tracking-[.16em] " + tone.eyebrow}>Testi tamamla</p><h2 id="finish-subject-test-title" className="mt-2 text-xl font-black">Yanıtlarını teslim etmek istiyor musun?</h2>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-400/10"><p className="text-[10px] font-bold text-emerald-800 dark:text-emerald-200">Yanıtlanan</p><p className="mt-1 text-2xl font-black text-emerald-950 dark:text-emerald-100">{answers.filter((value) => value !== null).length}</p></div>
              <div className="rounded-xl bg-slate-100 p-3 dark:bg-slate-800"><p className="text-[10px] font-bold text-slate-600 dark:text-slate-300">Boş</p><p className="mt-1 text-2xl font-black">{answers.filter((value) => value === null).length}</p></div>
              <div className="rounded-xl bg-sky-50 p-3 dark:bg-sky-400/10"><p className="text-[10px] font-bold text-sky-800 dark:text-sky-200">Kalan</p><p className="mt-1 text-2xl font-black text-sky-950 dark:text-sky-100">{formatTime(remaining)}</p></div>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">Testi bitirdiğinde sonuçların ve her seçeneğin açıklaması açılır. Bu önizleme oturumu kalıcı öğrenci geçmişine kaydedilmez.</p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => setShowFinishConfirm(false)} className="min-h-11 flex-1 rounded-xl border border-slate-200 px-3 text-sm font-bold dark:border-slate-700">Teste dön</button>
              <button type="button" onClick={finish} className={"min-h-11 flex-1 rounded-xl px-3 text-sm font-extrabold text-white " + tone.primary}>Sonuçları gör</button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}