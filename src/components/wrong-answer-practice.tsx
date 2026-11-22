"use client";

import { useState } from "react";
import Link from "next/link";
import { checkWrongAnswerForReview } from "@/app/panel/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ReviewQuestion = {
  id: string;
  body: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  topicTitle?: string | null;
  periodName?: string | null;
};

type Feedback = {
  correct: boolean;
  correctOption: string;
  correctText: string;
  selectedOption: string;
  selectedText: string;
  explanation: string;
};

export function WrongAnswerPractice({ questions }: { questions: ReviewQuestion[] }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!questions.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Tekrar edilecek yanlış soru yok</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>Bir test çözüp yanlış yaptığın sorular bu alana otomatik eklenecek.</p>
          <Link href="/testler" className="inline-flex min-h-10 items-center rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">Testlere git</Link>
        </CardContent>
      </Card>
    );
  }

  if (finished) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Tekrar turu tamamlandı!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-3xl font-black tabular-nums">{correctCount} / {questions.length}</p>
          <p className="text-sm text-muted-foreground">Soruların kaçını bu kez doğru çözdün.</p>
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => {
              setIndex(0);
              setSelected("");
              setFeedback(null);
              setError("");
              setCorrectCount(0);
              setFinished(false);
            }}>Tekrar baştan çöz</Button>
            <Link href="/yanlislarim" className="inline-flex min-h-10 items-center rounded-lg border px-4 py-2 text-sm font-semibold hover:bg-accent">Hata defterine dön</Link>
          </div>
        </CardContent>
      </Card>
    );
  }

  const question = questions[index];
  const options = [
    { key: "A", text: question.option_a },
    { key: "B", text: question.option_b },
    { key: "C", text: question.option_c },
    { key: "D", text: question.option_d },
    { key: "E", text: question.option_e }
  ].filter((option) => option.text);

  async function checkAnswer() {
    if (!selected || checking || feedback) return;
    setChecking(true);
    setError("");
    try {
      const result = await checkWrongAnswerForReview(question.id, selected);
      setFeedback(result);
      if (result.correct) setCorrectCount((value) => value + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Cevap kontrol edilemedi.");
    } finally {
      setChecking(false);
    }
  }

  function nextQuestion() {
    if (index + 1 >= questions.length) {
      setFinished(true);
      return;
    }
    setIndex((value) => value + 1);
    setSelected("");
    setFeedback(null);
    setError("");
  }

  return (
    <div className="space-y-5">
      <Card className="border-violet-100 dark:border-slate-700">
        <CardContent className="space-y-3 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-bold">Yanlış soru tekrarı</span>
            <span className="tabular-nums text-muted-foreground">{index + 1} / {questions.length}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-violet-600 transition-all" style={{ width: `${((index + 1) / questions.length) * 100}%` }} />
          </div>
          <p className="text-xs text-muted-foreground">Daha önce yanlış yaptığın soruları yeniden cevapla. Cevabını kontrol ettiğinde açıklamayı görebilirsin.</p>
        </CardContent>
      </Card>

      <Card className="study-content-card overflow-hidden">
        <CardHeader>
          <div className="mb-2 flex flex-wrap gap-2 text-xs text-muted-foreground">
            {question.topicTitle && <span className="rounded-full bg-muted px-3 py-1">{question.topicTitle}</span>}
            {question.periodName && <span className="rounded-full bg-muted px-3 py-1">{question.periodName}</span>}
          </div>
          <CardTitle className="text-base leading-7">{question.body}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-2">
            {options.map((option) => {
              const isCorrect = feedback?.correctOption === option.key;
              const isSelected = selected === option.key;
              const wrongSelection = Boolean(feedback && isSelected && !feedback.correct);
              return (
                <button
                  key={option.key}
                  type="button"
                  disabled={checking || Boolean(feedback)}
                  aria-pressed={isSelected}
                  onClick={() => setSelected(option.key)}
                  className={`w-full rounded-xl border p-4 text-left text-sm leading-6 transition-colors ${
                    isCorrect
                      ? "border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-400/10 dark:text-emerald-100"
                      : wrongSelection
                        ? "border-rose-500 bg-rose-50 text-rose-950 dark:bg-rose-400/10 dark:text-rose-100"
                        : isSelected
                          ? "border-violet-500 bg-violet-50 text-violet-950 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100"
                          : "border-border bg-background hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-400/5"
                  }`}
                >
                  <strong>{option.key})</strong> {option.text}
                </button>
              );
            })}
          </div>

          {feedback && (
            <div className={`space-y-2 rounded-xl border p-4 text-sm ${feedback.correct ? "border-emerald-200 bg-emerald-50/70 dark:border-emerald-400/20 dark:bg-emerald-400/5" : "border-rose-200 bg-rose-50/70 dark:border-rose-400/20 dark:bg-rose-400/5"}`}>
              <p className="font-bold">{feedback.correct ? "Bu kez doğru cevap! 🎉" : "Bu soru hâlâ üzerinde çalışmanı istiyor."}</p>
              <p><strong>Doğru cevap:</strong> {feedback.correctOption}) {feedback.correctText}</p>
              {feedback.explanation && <p className="leading-relaxed text-muted-foreground">{feedback.explanation}</p>}
            </div>
          )}

          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}

          {!feedback ? (
            <Button onClick={checkAnswer} disabled={!selected || checking} className="w-full sm:w-auto">
              {checking ? "Kontrol ediliyor..." : "Cevabı kontrol et"}
            </Button>
          ) : (
            <Button onClick={nextQuestion} className="w-full sm:w-auto">
              {index + 1 === questions.length ? "Tekrarı tamamla" : "Sonraki soru"}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
