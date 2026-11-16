"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Work = { id: string; title: string; author: string };
type Question = { work: Work; options: string[] };

const TOTAL_QUESTIONS = 10;
const STORAGE_KEY = "ayt-edebiyat-eslestirme-v1";

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeQuestions(works: Work[]): Question[] {
  const usable = works.filter((work) => work.title && work.author);
  const selected = shuffle(usable).slice(0, Math.min(TOTAL_QUESTIONS, usable.length));
  return selected.map((work) => ({
    work,
    options: shuffle([
      work.author,
      ...shuffle(Array.from(new Set(usable.map((item) => item.author).filter((name) => name !== work.author)))).slice(0, 3)
    ])
  }));
}

export function AuthorWorkGame({ works }: { works: Work[] }) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [totalGames, setTotalGames] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      setBestScore(Number(saved.bestScore) || 0);
      setTotalGames(Number(saved.totalGames) || 0);
    } catch {
      // Bozuk yerel kayıt oyunun açılmasını engellemez.
    }
  }, []);

  const question = questions[current];
  const correct = selected !== null && selected === question?.work.author;

  function startGame() {
    setQuestions(makeQuestions(works));
    setCurrent(0);
    setScore(0);
    setStreak(0);
    setSelected(null);
    setFinished(false);
    setStarted(true);
  }

  function choose(author: string) {
    if (selected || !question) return;
    setSelected(author);
    if (author === question.work.author) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((value) => value + 10 + (nextStreak % 3 === 0 ? 5 : 0));
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    if (current + 1 >= questions.length) {
      const finalScore = score;
      const nextBest = Math.max(bestScore, finalScore);
      const nextGames = totalGames + 1;
      setBestScore(nextBest);
      setTotalGames(nextGames);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestScore: nextBest, totalGames: nextGames }));
      } catch {
        // Depolama kapalıysa oyun yine tamamlanır.
      }
      setFinished(true);
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
  }

  const progress = questions.length ? ((current + (selected ? 1 : 0)) / questions.length) * 100 : 0;

  if (works.length < 4) {
    return <Card><CardContent className="p-6 text-sm text-muted-foreground">Oyun için en az dört yazarlı eser kaydı gerekiyor.</CardContent></Card>;
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">En iyi puanın</p><p className="mt-1 text-2xl font-bold">{bestScore}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Oynanan tur</p><p className="mt-1 text-2xl font-bold">{totalGames}</p></CardContent></Card>
        <Card className="col-span-2 sm:col-span-1"><CardContent className="p-4"><p className="text-xs text-muted-foreground">Tur başına</p><p className="mt-1 text-2xl font-bold">10 soru</p></CardContent></Card>
      </div>

      {!started && (
        <Card>
          <CardHeader><CardTitle>Yazarını bul, puanları topla!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">Ekrana gelen eserin yazarını dört seçenek arasından seç. Her doğru cevap 10 puan. Üç doğru cevabı arka arkaya bilirsen ekstra 5 puan kazanırsın.</p>
            <Button onClick={startGame} className="w-full sm:w-auto">Oyuna Başla</Button>
          </CardContent>
        </Card>
      )}

      {started && !finished && question && (
        <Card>
          <CardHeader className="space-y-3">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>Soru {current + 1} / {questions.length}</span>
              <span className="font-semibold text-foreground">Puan: {score}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: progress + "%" }} /></div>
            <CardTitle className="text-xl">Bu eserin yazarı kimdir?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl border bg-muted/40 p-6 text-center">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Eser</p>
              <p className="mt-2 text-2xl font-bold">{question.work.title}</p>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options.map((author) => {
                const isAnswer = author === question.work.author;
                const isChosen = selected === author;
                const style = selected && isAnswer
                  ? "border-green-600 bg-green-500/10 text-green-800 dark:text-green-300"
                  : selected && isChosen
                    ? "border-red-600 bg-red-500/10 text-red-800 dark:text-red-300"
                    : "border-border hover:border-primary hover:bg-accent";
                return (
                  <button key={author} type="button" disabled={Boolean(selected)} onClick={() => choose(author)}
                    className={"min-h-14 rounded-lg border p-3 text-left text-sm font-medium transition-colors " + style}>
                    {author}
                  </button>
                );
              })}
            </div>
            {selected && (
              <div role="status" className="space-y-3 rounded-lg bg-muted p-4">
                <p className="font-semibold">{correct ? "Doğru cevap! +10 puan" + ((streak % 3 === 0) ? " · +5 seri bonusu" : "") : "Bu kez olmadı. Doğru cevap: " + question.work.author}</p>
                <Button onClick={nextQuestion} className="w-full">{current + 1 === questions.length ? "Sonuçları Gör" : "Sonraki Soru"}</Button>
              </div>
            )}
            <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Doğru seri: {streak}</span><span>Her 3 doğruya +5 bonus</span></div>
          </CardContent>
        </Card>
      )}

      {finished && (
        <Card>
          <CardHeader><CardTitle>Tur tamamlandı!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl bg-primary/5 p-6 text-center">
              <p className="text-sm text-muted-foreground">Bu turdaki puanın</p>
              <p className="my-2 text-5xl font-extrabold">{score}</p>
              <p className="text-sm text-muted-foreground">En iyi puanın: {bestScore}</p>
            </div>
            <p className="text-sm text-muted-foreground">Güzel çalışma! Bir tur daha oynayarak yazar-eser bilgini pekiştirebilirsin.</p>
            <Button onClick={startGame} className="w-full">Yeniden Oyna</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
