"use client";

import { useEffect, useMemo, useState } from "react";
import { saveAuthorWorkGame } from "@/app/oyunlar/yazar-eser/actions";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, BadgeCheck, BookOpen, Brain, Check, Clock3, Eye,
  Lightbulb, LockKeyhole, RotateCcw, Search, Sparkles, Target, Trophy, X, Zap
} from "lucide-react";

type Work = { id: string; title: string; author: string };
type Mode = "author" | "work" | "cipher";
type Option = { id: string; label: string };
type Question = {
  mode: Mode;
  author: string;
  correctWork: Work;
  options: Option[];
};
const STORAGE_KEY = "ayt-edebiyat-eser-dedektifi-v2";
const TOTAL_QUESTIONS = 10;
const QUESTION_SECONDS = 25;

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function maskTitle(title: string, level: number) {
  return title.split(" ").map((word) => {
    if (level === 0) return word[0] + "·".repeat(Math.max(0, word.length - 1));
    if (level === 1) return word.slice(0, Math.min(2, word.length)) + "·".repeat(Math.max(0, word.length - 2));
    return word;
  }).join(" ");
}

function makeQuestions(works: Work[], mode: Mode): Question[] {
  const valid = works.filter((work) => work.id && work.title?.trim() && work.author?.trim());
  const authors = [...new Set(valid.map((work) => work.author))];
  if (authors.length < TOTAL_QUESTIONS || valid.length < 40) return [];

  const chosenAuthors = shuffle(authors).slice(0, TOTAL_QUESTIONS);
  const correctWorks = chosenAuthors.map((author) => shuffle(valid.filter((work) => work.author === author))[0]);
  const usedWorkIds = new Set(correctWorks.map((work) => work.id));
  const questions: Question[] = [];

  for (let index = 0; index < TOTAL_QUESTIONS; index++) {
    const author = chosenAuthors[index];
    const correctWork = correctWorks[index];
    if (mode === "work") {
      const wrongAuthors = shuffle(authors.filter((name) => name !== author)).slice(0, 3);
      questions.push({
        mode, author, correctWork,
        options: shuffle([author, ...wrongAuthors].map((name) => ({ id: name, label: name })))
      });
      continue;
    }

    const wrongWorks: Work[] = [];
    for (const candidate of shuffle(valid)) {
      if (wrongWorks.length === 3) break;
      if (usedWorkIds.has(candidate.id) || candidate.author === author) continue;
      wrongWorks.push(candidate);
      usedWorkIds.add(candidate.id);
    }
    if (wrongWorks.length !== 3) return [];
    questions.push({
      mode, author, correctWork,
      options: shuffle([correctWork, ...wrongWorks].map((work) => ({ id: work.id, label: work.title })))
    });
  }
  return questions;
}

type Props = { works: Work[]; isAuthenticated: boolean; initialBestScore: number; initialTotalGames: number };

export function WorkDetectiveGame({ works, isAuthenticated, initialBestScore, initialTotalGames }: Props) {
  const [mode, setMode] = useState<Mode>("author");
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
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [hintLevel, setHintLevel] = useState(0);
  const [hintUsed, setHintUsed] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [missed, setMissed] = useState(0);

  useEffect(() => {
    if (isAuthenticated) return;
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      setBestScore(Number(saved.bestScore) || 0);
      setTotalGames(Number(saved.totalGames) || 0);
    } catch { /* Yerel kayıt isteğe bağlıdır. */ }
  }, [isAuthenticated]);

  const question = questions[current];
  const isCorrect = Boolean(question && selected === (question.mode === "work" ? question.author : question.correctWork.id));
  const progress = questions.length ? ((current + (selected !== null ? 1 : 0)) / questions.length) * 100 : 0;
  const authorWorks = useMemo(() => question ? works.filter((work) => work.author === question.author && work.id !== question.correctWork.id).slice(0, 3) : [], [works, question]);

  useEffect(() => {
    if (!started || finished || selected !== null || !question) return;
    if (secondsLeft <= 0) {
      choose("");
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [started, finished, selected, question, secondsLeft]);

  function startGame() {
    const nextQuestions = makeQuestions(works, mode);
    setQuestions(nextQuestions);
    setCurrent(0);
    setScore(0);
    setStreak(0);
    setSelected(null);
    setAnswers({});
    setFinished(false);
    setSavedToAccount(false);
    setSaveError("");
    setSecondsLeft(QUESTION_SECONDS);
    setHintLevel(0);
    setHintUsed(0);
    setCorrectCount(0);
    setMissed(0);
    setStarted(nextQuestions.length > 0);
  }

  function choose(optionId: string) {
    if (selected !== null || !question) return;
    setSelected(optionId);
    setAnswers((previous) => ({ ...previous, [current]: optionId }));
    const answerId = question.mode === "work" ? question.author : question.correctWork.id;
    if (optionId === answerId) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setCorrectCount((value) => value + 1);
      setScore((value) => value + 10 + (nextStreak % 3 === 0 ? 5 : 0));
    } else {
      setStreak(0);
      setMissed((value) => value + 1);
    }
  }

  async function nextQuestion() {
    if (current + 1 < questions.length) {
      setCurrent((value) => value + 1);
      setSelected(null);
      setSecondsLeft(QUESTION_SECONDS);
      setHintLevel(0);
      return;
    }

    setSaving(true);
    setSaveError("");
    try {
      const submitted = questions.map((item, index) => ({
        workId: item.mode === "work" ? item.correctWork.id : (answers[index] ?? ""),
        selectedAuthor: item.mode === "work" ? (answers[index] ?? "") : item.author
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
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestScore: nextBest, totalGames: nextGames })); } catch { /* Oyun tamamlanır. */ }
      }
      setFinished(true);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Puan kaydedilemedi. Tekrar deneyebilirsin.");
    } finally {
      setSaving(false);
    }
  }

  if (works.length < 40) {
    return <div className="rounded-3xl border border-dashed bg-card p-8 text-center"><BookOpen className="mx-auto h-9 w-9 text-violet-500"/><h2 className="mt-3 font-extrabold">Dedektif arşivi hazırlanıyor</h2><p className="mt-2 text-sm text-muted-foreground">Bu oyun için en az 40 yayımlanmış eser ve 10 farklı yazar gerekiyor. Arşiv genişledikçe oyun açılacak.</p></div>;
  }

  const modeCards = [
    { id: "author" as const, title: "Yazardan esere", text: "Sanatçıyı tanı, doğru eseri bul.", icon: Search },
    { id: "work" as const, title: "Eserden yazara", text: "Eserin sahibini seçeneklerden çıkar.", icon: BookOpen },
    { id: "cipher" as const, title: "Şifreli eser", text: "Baş harf ve kelime ipuçlarıyla eseri çöz.", icon: LockKeyhole }
  ];

  return (
    <div className="detective-shell space-y-5">
      <section className="detective-hero relative overflow-hidden rounded-[2rem] p-5 text-white shadow-xl sm:p-7">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10 shadow-[0_0_0_24px_rgba(255,255,255,.025),0_0_0_50px_rgba(255,255,255,.02)]"/>
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.18em]"><Sparkles className="h-3.5 w-3.5 text-amber-300"/> DOSYA AÇILDI · VAKA SERİSİ</span>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Eser Dedektifi</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">Sadece isim ezberi değil: yazarı eseriyle eşleştir, eserden sanatçıyı çıkar ve şifreli başlıkları ipuçlarıyla çöz.</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-right backdrop-blur">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Kişisel rekor</p>
            <p className="mt-1 text-3xl font-black tabular-nums">{bestScore}</p>
          </div>
        </div>
        <div className="relative mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {[["Arşiv", String(works.length)], ["Tamamlanan", String(totalGames)], ["En uzun seri", String(streak)]].map(([label, value]) => <div key={label} className="rounded-2xl border border-white/10 bg-black/10 p-3"><p className="text-[10px] font-bold text-indigo-200">{label}</p><p className="mt-1 text-xl font-black tabular-nums">{value}</p></div>)}
        </div>
      </section>

      {!started && !finished && (
        <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex items-center gap-2"><Target className="h-5 w-5 text-violet-600"/><h3 className="text-lg font-extrabold">Görev türünü seç</h3></div>
          <p className="mt-1 text-sm text-muted-foreground">Her dosyada 25 saniyen var. 10 farklı yazar ve 10 farklı eserle karşılaşacaksın.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {modeCards.map((item) => { const Icon = item.icon; const active = mode === item.id; return <button key={item.id} type="button" onClick={() => setMode(item.id)} className={"detective-mode-card rounded-2xl border p-4 text-left transition " + (active ? "detective-mode-active" : "hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-400/5")}><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><Icon className="h-5 w-5"/></span><span className="mt-3 block font-extrabold">{item.title}</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">{item.text}</span></button>; })}
          </div>
          {mode === "cipher" && <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-3 text-sm text-amber-950 dark:border-amber-400/15 dark:bg-amber-400/5 dark:text-amber-100"><Lightbulb className="mt-0.5 h-4 w-4 shrink-0"/><p>İpucu başlıkların gerçek yazılışından üretilir: önce kelime sayısı ve baş harfler, ardından ilk iki harf görünür. İpucu açmak puanını düşürmez; süre işlemeye devam eder.</p></div>}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <div className="text-xs leading-5 text-muted-foreground"><span className="font-bold text-foreground">10 dosya</span> · 25 saniye · 10 puan/doğru · 3 seri doğruya +5</div>
            <Button onClick={startGame} className="h-11 rounded-xl px-6 font-extrabold">Vaka dosyalarını aç <ArrowRight className="ml-2 h-4 w-4"/></Button>
          </div>
          {!isAuthenticated && <p className="mt-3 text-xs text-amber-700 dark:text-amber-300">Giriş yapmadığın için rekorun bu cihazda saklanır.</p>}
        </section>
      )}

      {started && !finished && question && (
        <section className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">VAKA #{String(current + 1).padStart(2, "0")} · {modeCards.find((item) => item.id === mode)?.title}</p><p className="mt-1 text-xs text-muted-foreground">Dosya {current + 1} / {TOTAL_QUESTIONS}</p></div>
            <div className={"flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-black tabular-nums " + (secondsLeft <= 7 ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200" : "bg-muted text-foreground")}><Clock3 className="h-4 w-4"/>{secondsLeft} sn</div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all" style={{width: progress + "%"}}/></div>
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-violet-50 to-sky-50 p-5 dark:from-violet-400/10 dark:to-cyan-400/5 sm:p-6">
            {question.mode === "author" && <><p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Şüpheli sanatçı</p><h3 className="mt-2 text-2xl font-black tracking-tight">{question.author}</h3><p className="mt-2 text-sm text-muted-foreground">Bu sanatçıya ait eseri tespit et.</p></>}
            {question.mode === "work" && <><p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Bulunan eser</p><h3 className="mt-2 text-2xl font-black tracking-tight">“{question.correctWork.title}”</h3><p className="mt-2 text-sm text-muted-foreground">Bu eserin yazarı kim?</p></>}
            {question.mode === "cipher" && <><p className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Şifreli eser · {question.author}</p><h3 className="mt-2 font-mono text-2xl font-black tracking-[.12em] sm:text-3xl">{maskTitle(question.correctWork.title, hintLevel)}</h3><p className="mt-2 text-sm text-muted-foreground">{question.correctWork.title.split(" ").length} kelime · {question.correctWork.title.length} karakter · Başlık ipucunu çöz.</p>{hintLevel < 2 && !selected && <Button variant="outline" size="sm" className="mt-3 rounded-xl" onClick={() => {setHintLevel((value) => value + 1);setHintUsed((value) => value + 1);}}><Eye className="mr-2 h-4 w-4"/> {hintLevel === 0 ? "Bir ipucu daha aç" : "Son ipucunu aç"}</Button>}</>}
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {question.options.map((option, index) => {
              const correctId = question.mode === "work" ? question.author : question.correctWork.id;
              const isAnswer = option.id === correctId;
              const isChosen = selected === option.id;
              const style = selected !== null && isAnswer ? "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100" : selected !== null && isChosen ? "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-400/10 dark:text-rose-100" : "border-border hover:border-violet-400 hover:bg-violet-50/70 dark:hover:bg-violet-400/5";
              return <button key={option.id} type="button" disabled={selected !== null || saving} onClick={() => choose(option.id)} className={"flex min-h-[62px] items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition " + style}><span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-black">{String.fromCharCode(65 + index)}</span><span>{option.label}</span>{selected !== null && isAnswer && <Check className="ml-auto h-4 w-4 shrink-0 text-emerald-600"/>}{selected !== null && isChosen && !isAnswer && <X className="ml-auto h-4 w-4 shrink-0 text-rose-600"/>}</button>;
            })}
          </div>
          {selected !== null && (
            <div role="status" className="mt-4 rounded-2xl border bg-muted/50 p-4">
              <div className="flex items-center gap-2 font-extrabold">{isCorrect ? <BadgeCheck className="h-5 w-5 text-emerald-600"/> : <X className="h-5 w-5 text-rose-600"/>}{isCorrect ? "Dosya çözüldü! " + (streak % 3 === 0 ? "+10 puan · seri bonusu dahil" : "+10 puan") : "İpucu: doğru eşleşme " + question.author + " — " + question.correctWork.title}</div>
              {authorWorks.length > 0 && <p className="mt-2 text-sm leading-6 text-muted-foreground">Aynı sanatçının arşivdeki diğer eserleri: {authorWorks.map((work) => work.title).join(" · ")}</p>}
              {saveError && <p role="alert" className="mt-2 text-sm text-destructive">{saveError}</p>}
              <Button onClick={nextQuestion} disabled={saving} className="mt-4 h-11 w-full rounded-xl font-extrabold">{saving ? "Sonuçlar kaydediliyor..." : current + 1 === questions.length ? "Dosyayı kapat ve sonucu gör" : "Sonraki dosya"} <ArrowRight className="ml-2 h-4 w-4"/></Button>
            </div>
          )}
          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground"><span><Zap className="mr-1 inline h-3.5 w-3.5 text-amber-500"/> {streak} doğru seri</span><span>{score} puan · {correctCount} doğru</span></div>
        </section>
      )}

      {finished && (
        <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-7">
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-violet-50 to-sky-50 p-6 text-center dark:from-amber-400/5 dark:via-violet-400/10 dark:to-sky-400/5">
            <Trophy className="mx-auto h-10 w-10 text-amber-500"/>
            <p className="mt-3 text-xs font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Vaka serisi tamamlandı</p>
            <h3 className="mt-2 text-5xl font-black tabular-nums">{score}</h3><p className="text-sm text-muted-foreground">puan</p>
            <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-2"><div className="rounded-xl bg-white/70 p-3 dark:bg-slate-900/40"><p className="text-xl font-black">{correctCount}</p><p className="text-[10px] text-muted-foreground">Doğru</p></div><div className="rounded-xl bg-white/70 p-3 dark:bg-slate-900/40"><p className="text-xl font-black">{missed}</p><p className="text-[10px] text-muted-foreground">Yanlış / boş</p></div><div className="rounded-xl bg-white/70 p-3 dark:bg-slate-900/40"><p className="text-xl font-black">{hintUsed}</p><p className="text-[10px] text-muted-foreground">Açılan ipucu</p></div></div>
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">{savedToAccount ? "Puanın hesabına kaydedildi." : isAuthenticated ? "Puan kaydı tamamlanamadı; sonuç yine görüntülenebilir." : "Rekorun bu cihazın tarayıcısında saklandı."} · En iyi puanın: {bestScore}</p>
          <Button onClick={() => {setStarted(false);setFinished(false);setMode("author");}} className="mt-5 h-11 w-full rounded-xl font-extrabold"><RotateCcw className="mr-2 h-4 w-4"/> Yeni görev seç</Button>
        </section>
      )}
    </div>
  );
}
