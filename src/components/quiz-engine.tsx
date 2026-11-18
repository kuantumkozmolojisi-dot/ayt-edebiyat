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
};
type QuizResult = {
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  saved: boolean;
  questionResults: Record<string, { correctOption: string; selectedOption: string | null; correctText: string; selectedText: string | null; explanation: string; optionExplanations: Record<string, string> }>;
};

export function QuizEngine({ quiz }: { quiz: any }) {
  const questions: Question[] = quiz.questions ?? [];
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [requiresLogin, setRequiresLogin] = useState(false);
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
    setRequiresLogin(false);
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
      const message = err instanceof Error ? err.message : "Sonuç kaydedilemedi.";
      setRequiresLogin(message.toLowerCase().includes("giriş yapmalısın") || message.toLowerCase().includes("önce giriş yapmalısın"));
      setError(message);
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

  const options = (question: Question) => [
    { key: "A", text: question.option_a },
    { key: "B", text: question.option_b },
    { key: "C", text: question.option_c },
    { key: "D", text: question.option_d },
    { key: "E", text: question.option_e }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <span role="timer" aria-live="polite">
          Süre: {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}
        </span>
        <Button onClick={finishQuiz} disabled={submitted || saving}>
          {saving ? "Kaydediliyor..." : submitted ? "Tamamlandı" : "Testi Bitir"}
        </Button>
      </div>

      {questions.map((question, index) => {
        const feedback = result?.questionResults[question.id];
        return (
          <Card key={question.id}>
            <CardHeader>
              <CardTitle className="text-base">{index + 1}. {question.body}</CardTitle>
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
                    className={`w-full rounded-md border p-3 text-left text-sm transition-colors ${
                      isCorrect ? "border-green-500 bg-green-500/10" :
                      isWrong ? "border-red-500 bg-red-500/10" :
                      selected ? "border-primary bg-primary/10" : "hover:bg-accent"
                    }`}
                  >
                    <strong>{option.key})</strong> {option.text}
                  </button>
                );
              })}
              {feedback && (
                <div className={`mt-3 space-y-2 rounded-lg border p-4 text-sm ${feedback.selectedOption === feedback.correctOption ? "border-green-500/40 bg-green-500/5" : "border-red-500/40 bg-red-500/5"}`}>
                  <p className="font-semibold">
                    {feedback.selectedOption === feedback.correctOption ? "Doğru cevap!" : feedback.selectedOption ? "Yanlış cevap — birlikte inceleyelim" : "Boş bırakıldı — doğru cevabı öğren"}
                  </p>
                  {feedback.selectedOption && feedback.selectedOption !== feedback.correctOption && (
                    <p><strong>Senin seçimin:</strong> {feedback.selectedOption}) {feedback.selectedText}. Bu seçenek sorunun istediği bilgiyle örtüşmüyor.</p>
                  )}
                  <p><strong>Doğru cevap:</strong> {feedback.correctOption}) {feedback.correctText}</p>
                  <div>
                    <p className="font-semibold">Neden?</p>
                    <p className="leading-relaxed">{feedback.explanation}</p>
                  </div>
                  {feedback.selectedOption && feedback.selectedOption !== feedback.correctOption && (
                    <p className="text-muted-foreground leading-relaxed">Karşılaştırma: Sorudaki anahtar bilgi, açıklamada belirtilen özellik/kişi/eser ile eşleşir. Seçtiğin seçenek bu eşleşmeyi karşılamadığı için doğru kabul edilmez.</p>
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
        <div role="alert" className="space-y-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm">
          <p className="font-semibold text-destructive">{error}</p>
          {requiresLogin ? (
            <div className="flex flex-wrap gap-2">
              <a href={`/giris?next=%2Ftestler%2F${quiz.slug}`} className="inline-flex items-center rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground">Giriş yap</a>
              <a href="/kayit" className="inline-flex items-center rounded-lg border px-4 py-2 font-semibold">Hesap oluştur</a>
            </div>
          ) : <p className="text-muted-foreground">Cevapların ekranda duruyor. Yeniden denemek için tekrar gönderebilirsin.</p>}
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
                Sonuç hesabınla kaydedilmedi. İlerleme geçmişini saklamak için giriş yapabilir veya kayıt olabilirsin.
                {" "}<a className="underline" href="/giris">Giriş yap</a>
                {" · "}<a className="underline" href="/kayit">Kayıt ol</a>
              </p>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
