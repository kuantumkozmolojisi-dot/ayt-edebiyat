"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { saveQuizAttempt } from "@/app/panel/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Question = {
  id: string;
  body: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  explanation: string;
  optionExplanations?: Record<string, string>;
  source_title?: string | null;
  source_url?: string | null;
};
type QuizResult = {
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  saved: boolean;
  saveNotice?: string;
  questionResults: Record<string, {
    correctOption: string;
    selectedOption: string | null;
    correctText: string;
    selectedText: string | null;
    explanation: string;
    optionExplanations: Record<string, string>;
    sourceTitle?: string | null;
    sourceUrl?: string | null;
  }>;
};

export function QuizEngine({ quiz }: { quiz: any }) {
  const questions: Question[] = quiz.questions ?? [];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<QuizResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(quiz.duration_minutes * 60);
  const startedAt = useRef(Date.now());
  const finishStarted = useRef(false);
  const autoFinishAttempted = useRef(false);

  const finishQuiz = useCallback(async () => {
    if (finishStarted.current || submitted) return;
    finishStarted.current = true;
    setSaving(true);
    setError("");
    try {
      const elapsedSeconds = Math.min(
        quiz.duration_minutes * 60,
        Math.max(0, Math.floor((Date.now() - startedAt.current) / 1000))
      );
      const saved = await saveQuizAttempt(quiz.id, answers, elapsedSeconds);
      setResult(saved);
      setSubmitted(true);
    } catch (err) {
      finishStarted.current = false;
      setError(err instanceof Error ? err.message : "Sonuç kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }, [answers, quiz.duration_minutes, quiz.id, submitted]);

  useEffect(() => {
    if (submitted || saving || secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, submitted, saving]);

  useEffect(() => {
    if (secondsLeft === 0 && !submitted && !saving && !autoFinishAttempted.current) {
      autoFinishAttempted.current = true;
      void finishQuiz();
    }
  }, [secondsLeft, submitted, saving, finishQuiz]);

  function choose(questionId: string, option: string) {
    if (submitted || saving) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  }

  const answeredCount = Object.keys(answers).length;\n  const progressPercent = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;\n\n  const options = (question: Question) => [
    { key: "A", text: question.option_a },
    { key: "B", text: question.option_b },
    { key: "C", text: question.option_c },
    { key: "D", text: question.option_d },
    { key: "E", text: question.option_e }
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-violet-100 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <div className={`rounded-xl px-3 py-2 text-sm font-black tabular-nums ${secondsLeft <= 60 ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200" : "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"}`}>
              <span className="block text-[9px] font-extrabold tracking-[.14em] opacity-65">KALAN SÜRE</span>
              <span role="timer" aria-live="polite" className="text-lg">{Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}</span>
            </div>
            <div>
              <p className="text-sm font-black">{answeredCount} / {questions.length} soru yanıtlandı</p>
              <p className="mt-1 text-xs text-muted-foreground">{submitted ? "Test tamamlandı" : "Yanıtlarını seç, bitirdiğinde sonuçları görüntüle."}</p>
            </div>
          </div>
          <Button onClick={finishQuiz} disabled={submitted || saving} className="h-11 rounded-xl bg-violet-700 px-5 font-extrabold text-white hover:bg-violet-800">
            {saving ? "Kaydediliyor..." : submitted ? "Tamamlandı" : "Testi Bitir"}
          </Button>
        </div>
        <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-violet-100 dark:bg-slate-800">
          <div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300" style={{width: progressPercent + "%"}} />
        </div>
      </div>

      {questions.map((question, index) => {
        const feedback = result?.questionResults[question.id];
        return (
          <Card key={question.id} className="study-content-card overflow-hidden">
            <CardHeader>
              <CardTitle className="text-base font-extrabold leading-7"><span className="mr-2 inline-flex h-8 min-w-8 items-center justify-center rounded-xl bg-violet-100 px-2 text-xs font-black text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">{index + 1}</span>{question.body}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {options(question).map((option) => {
                const selected = answers[question.id] === option.key;
                const isCorrect = Boolean(feedback && option.key === feedback.correctOption);
                const isWrong = Boolean(feedback && selected && option.key !== feedback.correctOption);
                return (
                  <button
                    key={option.key}
                    type="button"
                    aria-pressed={selected}
                    disabled={submitted || saving}
                    onClick={() => choose(question.id, option.key)}
                    className={`w-full rounded-xl border p-4 text-left text-sm leading-6 transition-all ${
                      isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-400/10 dark:text-emerald-100" :
                      isWrong ? "border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-400/10 dark:text-rose-100" :
                      selected ? "border-violet-500 bg-violet-50 text-violet-950 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100 dark:ring-violet-400/10" :
                      "border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-violet-400/5"
                    }`}
                  >
                    <strong>{option.key})</strong> {option.text}
                  </button>
                );
              })}
              {feedback && (
                <div className={`mt-4 space-y-3 rounded-2xl border p-4 text-sm ${feedback.selectedOption === feedback.correctOption ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-400/20 dark:bg-emerald-400/5" : "border-rose-200 bg-rose-50/70 dark:border-rose-400/20 dark:bg-rose-400/5"}`}>
                  <p className="font-semibold">
                    {feedback.selectedOption === feedback.correctOption ? "Doğru cevap!" : feedback.selectedOption ? "Yanlış cevap — birlikte inceleyelim" : "Boş bırakıldı — doğru cevabı öğren"}
                  </p>
                  {feedback.selectedOption && feedback.selectedOption !== feedback.correctOption && (
                    <div className="space-y-1">
                      <p><strong>Senin seçimin:</strong> {feedback.selectedOption}) {feedback.selectedText}</p>
                      <p className="leading-relaxed">{feedback.optionExplanations?.[feedback.selectedOption] ?? "Bu seçeneğin neden yanlış olduğu için ayrıca açıklama girilmemiş."}</p>
                    </div>
                  )}
                  <p><strong>Doğru cevap:</strong> {feedback.correctOption}) {feedback.correctText}</p>
                  <div>
                    <p className="font-semibold">Neden?</p>
                    <p className="leading-relaxed">{feedback.explanation}</p>
                  </div>

                  {feedback.sourceUrl && (
                    <p className="text-xs text-muted-foreground">
                      Kaynak kontrolü: <a className="underline underline-offset-2" href={feedback.sourceUrl} target="_blank" rel="noopener noreferrer">{feedback.sourceTitle ?? "Kaynağı aç"}</a>
                    </p>
                  )}
                  {Object.keys(feedback.optionExplanations ?? {}).length > 0 && (
                    <div className="border-t pt-3">
                      <p className="mb-2 font-semibold">Tüm seçeneklerin açıklaması</p>
                      <div className="space-y-2">
                        {(["A", "B", "C", "D", "E"] as const).map((key) => (
                          <p key={key} className="leading-relaxed">
                            <strong>{key})</strong> {feedback.optionExplanations?.[key] ?? "Bu seçenek için ayrıca açıklama girilmemiş."}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      {error && (
        <div role="alert" className="rounded-md border border-destructive p-4 text-sm text-destructive">
          Test tamamlanamadı: {error} Lütfen tekrar dene.
        </div>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>{result.saved ? "Sonucun kaydedildi" : "Test sonucu hesaplandı"}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p>Doğru: {result.correct} · Yanlış: {result.wrong} · Boş: {result.blank} · Net: {result.net.toFixed(2)}</p>
            {!result.saved && (
              <p className="text-sm text-muted-foreground">
                {result.saveNotice ?? <>Sonuç hesabına kaydedilmedi. İlerleme geçmişini saklamak için giriş yapabilir veya kayıt olabilirsin.{" "}<a className="underline" href="/giris">Giriş yap</a>{" · "}<a className="underline" href="/kayit">Kayıt ol</a></>}
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
