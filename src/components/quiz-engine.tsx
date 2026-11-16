"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Option = { key: string; text: string };
type Question = {
  id: string;
  body: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  correct_option: string;
  explanation: string;
};

export function QuizEngine({ quiz }: { quiz: any }) {
  const questions: Question[] = quiz.questions;
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(quiz.duration_minutes * 60);

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  const result = useMemo(() => {
    const correct = questions.filter((q) => answers[q.id] === q.correct_option).length;
    const wrong = questions.filter((q) => answers[q.id] && answers[q.id] !== q.correct_option).length;
    const blank = questions.length - correct - wrong;
    return { correct, wrong, blank, net: correct - wrong / 4 };
  }, [answers, questions]);

  function choose(questionId: string, option: string) {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-lg border p-4">
        <span>Süre: {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}</span>
        <Button onClick={() => setSubmitted(true)} disabled={submitted}>Testi Bitir</Button>
      </div>

      {questions.map((question, index) => {
        const options: Option[] = [
          { key: "A", text: question.option_a },
          { key: "B", text: question.option_b },
          { key: "C", text: question.option_c },
          { key: "D", text: question.option_d },
          { key: "E", text: question.option_e }
        ];

        return (
          <Card key={question.id}>
            <CardHeader>
              <CardTitle className="text-base">{index + 1}. {question.body}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {options.map((option) => {
                const selected = answers[question.id] === option.key;
                const isCorrect = submitted && option.key === question.correct_option;
                const isWrong = submitted && selected && option.key !== question.correct_option;

                return (
                  <button
                    key={option.key}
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
              {submitted && <p className="mt-3 rounded-md bg-muted p-3 text-sm">Çözüm: {question.explanation}</p>}
            </CardContent>
          </Card>
        );
      })}

      {submitted && (
        <Card>
          <CardHeader><CardTitle>Sonuç</CardTitle></CardHeader>
          <CardContent>
            Doğru: {result.correct} · Yanlış: {result.wrong} · Boş: {result.blank} · Net: {result.net.toFixed(2)}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
