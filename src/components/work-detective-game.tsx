"use client";

import { useEffect, useState } from "react";
import { saveAuthorWorkGame } from "@/app/oyunlar/yazar-eser/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Work = { id: string; title: string; author: string };
type Question = { author: string; correctWork: Work; options: Work[] };
const STORAGE_KEY = "ayt-edebiyat-eser-dedektifi-v1";
const TOTAL_QUESTIONS = 10;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeQuestions(works: Work[]): Question[] {
  const valid = works.filter((work) => work.id && work.title && work.author);
  const authors = shuffle(Array.from(new Set(valid.map((work) => work.author))));
  const targets = authors.slice(0, TOTAL_QUESTIONS);
  if (targets.length < TOTAL_QUESTIONS || valid.length < TOTAL_QUESTIONS * 4) return [];

  const correctWorks = targets.map((author) => shuffle(valid.filter((work) => work.author === author))[0]);
  const usedIds = new Set(correctWorks.map((work) => work.id));
  const distractors = shuffle(valid.filter((work) => !usedIds.has(work.id)));
  const questions: Question[] = [];

  for (let index = 0; index < targets.length; index++) {
    const author = targets[index];
    const wrong: Work[] = [];
    for (const candidate of distractors) {
      if (wrong.length === 3) break;
      if (usedIds.has(candidate.id) || candidate.author === author) continue;
      wrong.push(candidate);
      usedIds.add(candidate.id);
    }
    if (wrong.length !== 3) return [];
    questions.push({
      author,
      correctWork: correctWorks[index],
      options: shuffle([correctWorks[index], ...wrong])
    });
  }
  return questions;
}

type Props = { works: Work[]; isAuthenticated: boolean; initialBestScore: number; initialTotalGames: number };

export function WorkDetectiveGame({ works, isAuthenticated, initialBestScore, initialTotalGames }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useState(initialBestScore);
  const [totalGames, setTotalGames] = useState(initialTotalGames);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [savedToAccount, setSavedToAccount] = useState(false);

  useEffect(() => {
    if (isAuthenticated) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      setBestScore(Number(saved.bestScore) || 0);
      setTotalGames(Number(saved.totalGames) || 0);
    } catch {
      // Bozuk yerel kayıt oyunu engellemez.
    }
  }, [isAuthenticated]);

  const question = questions[current];
  const isCorrect = Boolean(question && selected === question.correctWork.id);

  function startGame() {
    const nextQuestions = makeQuestions(works);
    setQuestions(nextQuestions);
    setCurrent(0);
    setScore(0);
    setStreak(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
    setSavedToAccount(false);
    setSaveError("");
    setStarted(nextQuestions.length > 0);
  }

  function choose(workId: string) {
    if (selected || !question) return;
    setSelected(workId);
    setAnswers((previous) => ({ ...previous, [current]: workId }));
    if (workId === question.correctWork.id) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setScore((value) => value + 10 + (nextStreak % 3 === 0 ? 5 : 0));
    } else {
      setStreak(0);
    }
  }

  async function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent((value) => value + 1);
      setSelected(null);
      return;
    }

    setSaving(true);
    setSaveError("");
    try {
      const submitted = questions.map((item, index) => ({
        workId: answers[index] ?? "",
        selectedAuthor: item.author
      }));
      const result = await saveAuthorWorkGame(submitted);
      if (result.saved) {
        setScore(result.score);
        setBestScore(result.bestScore);
        setTotalGames(result.totalGames);
        setSavedToAccount(true);
      } else {
        const nextBest = Math.max(bestScore, score);
        const nextGames = totalGames + 1;
        setBestScore(nextBest);
        setTotalGames(nextGames);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestScore: nextBest, totalGames: nextGames }));
        } catch {
          // Depolama kapalıysa tur yine tamamlanır.
        }
      }
      setFinished(true);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Puan kaydedilemedi. Tekrar deneyebilirsin.");
    } finally {
      setSaving(false);
    }
  }

  if (works.length < 40) {
    return <Card><CardContent className="p-6 text-sm text-muted-foreground">Bu oyun için en az 40 yayımlanmış eser kaydı gerekiyor. Eser arşivi genişledikçe oyun burada açılacak.</CardContent></Card>;
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">En iyi puanın</p><p className="mt-1 text-2xl font-bold tabular-nums">{bestScore}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-xs text-muted-foreground">Oynanan tur</p><p className="mt-1 text-2xl font-bold tabular-nums">{totalGames}</p></CardContent></Card>
        <Card className="col-span-2 sm:col-span-1"><CardContent className="p-4"><p className="text-xs text-muted-foreground">Tur başına</p><p className="mt-1 text-2xl font-bold">10 soru</p></CardContent></Card>
      </div>

      {!started && (
        <Card>
          <CardHeader><CardTitle>Eser Dedektifi: Yazarı tanı, eserini yakala!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm leading-7 text-muted-foreground">Bu kez sana bir yazarın adı verilecek. Dört eser arasından ona ait olanı bul. Her doğru cevap 10 puan, arka arkaya her üç doğru cevapta +5 seri bonusu kazanırsın. Her turda 10 farklı yazar ve 40 farklı eser kullanılır.</p>
            {!isAuthenticated && <p className="text-sm text-amber-700 dark:text-amber-300">Giriş yapmadığın için rekorun bu cihazda saklanır. Hesabına kaydetmek için giriş yap.</p>}
            <Button onClick={startGame} className="w-full sm:w-auto">Dedektifliğe Başla</Button>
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
            <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: ((current + (selected ? 1 : 0)) / questions.length * 100) + "%" }} /></div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Dosya #{String(current + 1).padStart(2, "0")} · Yazarın eseri</p>
            <CardTitle className="text-xl leading-snug">{question.author} adlı yazarın eseri hangisidir?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2 sm:grid-cols-2">
              {question.options.map((work, index) => {
                const isAnswer = work.id === question.correctWork.id;
                const isChosen = selected === work.id;
                const style = selected && isAnswer
                  ? "border-emerald-600 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
                  : selected && isChosen
                    ? "border-rose-600 bg-rose-500/10 text-rose-800 dark:text-rose-300"
                    : "border-border hover:border-primary hover:bg-accent";
                return (
                  <button key={work.id} type="button" disabled={Boolean(selected) || saving} onClick={() => choose(work.id)}
                    className={"flex min-h-16 items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors " + style}>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold">{String.fromCharCode(65 + index)}</span>
                    <span>{work.title}</span>
                  </button>
                );
              })}
            </div>
            {selected && (
              <div role="status" className="space-y-3 rounded-xl bg-muted p-4">
                <p className="font-semibold">{isCorrect ? "Dosya çözüldü! +10 puan" + (streak % 3 === 0 ? " · +5 seri bonusu" : "") : "Bu eser " + question.options.find((work) => work.id === selected)?.author + " tarafından yazılmış. Doğru eser: " + question.correctWork.title}</p>
                {saveError && <p role="alert" className="text-sm text-destructive">{saveError}</p>}
                <Button onClick={nextQuestion} disabled={saving} className="w-full">{saving ? "Puanın kaydediliyor..." : current + 1 === questions.length ? "Sonuçları Kaydet ve Bitir" : "Sonraki Dosya"}</Button>
              </div>
            )}
            <div className="flex items-center justify-between text-xs text-muted-foreground"><span>Doğru seri: {streak}</span><span>3 doğruya +5 bonus</span></div>
          </CardContent>
        </Card>
      )}

      {finished && (
        <Card>
          <CardHeader><CardTitle>Dedektiflik turu tamamlandı!</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl bg-primary/5 p-6 text-center">
              <p className="text-sm text-muted-foreground">Bu turdaki puanın</p>
              <p className="my-2 text-5xl font-extrabold tabular-nums">{score}</p>
              <p className="text-sm text-muted-foreground">En iyi puanın: {bestScore}</p>
            </div>
            <p className="text-sm text-muted-foreground">{savedToAccount ? "Puanın hesabına kaydedildi." : isAuthenticated ? "Bu tur puanı hesaba kaydedilemedi; tekrar deneyebilirsin." : "Rekorun bu cihazın tarayıcısında saklandı."}</p>
            <Button onClick={startGame} className="w-full">Yeni Tur Başlat</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
