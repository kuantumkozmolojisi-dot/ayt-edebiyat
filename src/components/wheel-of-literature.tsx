"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight, BookOpen, CheckCircle2, Clock3, HelpCircle, Lightbulb,
  RefreshCw, ShieldCheck, Sparkles, Ticket, Trophy, Zap
} from "lucide-react";
import {
  getWheelQuestionAction,
  submitWheelAnswerAction,
  useWheelFiftyFiftyAction
} from "@/app/oyunlar/carki-felek/actions";
import type { WheelCategoryFilter } from "@/app/oyunlar/carki-felek/actions";

type WheelCategory = WheelCategoryFilter & {
  key: string;
  shortLabel: string;
  questionCount: number;
};

type WheelQuestion = {
  id: string;
  body: string;
  options: string[];
  difficulty: "easy" | "medium" | "hard";
  sourceTitle: string | null;
  sourceUrl: string | null;
};

type Feedback = {
  selectedOption: string | null;
  correctOption: string;
  isCorrect: boolean;
  explanation: string;
  optionExplanations: Record<string, string>;
  sourceTitle: string | null;
  sourceUrl: string | null;
  pointsEarned: number;
  speedBonus: number;
  streakBonus: number;
};

type GameStatus = "intro" | "spinning" | "loading" | "question" | "review" | "retry" | "finished";

const TOTAL_ROUNDS = 10;
const QUESTION_SECONDS = 25;
const STORAGE_KEY = "ayt-edebiyat-carkifelek-best-v1";
const OPTION_KEYS = ["A", "B", "C", "D", "E"];
const WHEEL_COLORS = [
  "#4F46E5", "#0F766E", "#B45309", "#7C3AED", "#0369A1",
  "#BE185D", "#047857", "#A16207", "#4338CA", "#0E7490", "#6D28D9"
];

function difficultyLabel(value: WheelQuestion["difficulty"]) {
  return value === "easy" ? "Kolay" : value === "hard" ? "Zor" : "Orta";
}

function basePoints(value: WheelQuestion["difficulty"]) {
  return value === "easy" ? 100 : value === "hard" ? 200 : 150;
}

export function WheelOfLiterature({ categories }: { categories: WheelCategory[] }) {
  const [status, setStatus] = useState<GameStatus>("intro");
  const [rotation, setRotation] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<WheelCategory | null>(null);
  const [categoryLabel, setCategoryLabel] = useState("");
  const [fallbackNotice, setFallbackNotice] = useState(false);
  const [question, setQuestion] = useState<WheelQuestion | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false);
  const [passUsed, setPassUsed] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const usedQuestionIds = useRef<string[]>([]);
  const questionStartedAt = useRef(0);
  const answerSubmitted = useRef(false);
  const spinLocked = useRef(false);
  const submitAnswerRef = useRef<(option: string | null) => Promise<void>>(async () => {});

  const wheelGradient = useMemo(() => {
    if (!categories.length) return "conic-gradient(#64748b 0deg 360deg)";
    const slice = 360 / categories.length;
    const stops = categories.map((_, index) => {
      const start = (index * slice).toFixed(3);
      const end = ((index + 1) * slice).toFixed(3);
      return `${WHEEL_COLORS[index % WHEEL_COLORS.length]} ${start}deg ${end}deg`;
    });
    return `conic-gradient(${stops.join(",")})`;
  }, [categories]);

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem(STORAGE_KEY) ?? 0);
      if (Number.isFinite(stored) && stored > 0) setBestScore(stored);
    } catch {
      // Local records are optional; the game remains playable without storage.
    }
  }, []);

  useEffect(() => {
    if (status !== "question" || busy) return;
    if (secondsLeft <= 0) {
      void submitAnswerRef.current(null);
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((value) => Math.max(0, value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [status, secondsLeft, busy]);

  async function submitAnswer(option: string | null) {
    if (!question || status !== "question" || answerSubmitted.current || busy) return;
    answerSubmitted.current = true;
    setBusy(true);
    setError("");

    const elapsedSeconds = Math.min(
      QUESTION_SECONDS,
      Math.max(0, (Date.now() - questionStartedAt.current) / 1000)
    );

    try {
      const result = await submitWheelAnswerAction(question.id, option);
      if (!result.ok) {
        answerSubmitted.current = false;
        setError(result.error ?? "Cevap kontrol edilemedi. Yeniden dene.");
        return;
      }

      const data = result.data;
      const isCorrect = data.isCorrect;
      const nextStreak = isCorrect ? streak + 1 : 0;
      const speedBonus = isCorrect
        ? Math.max(0, Math.round(((QUESTION_SECONDS - elapsedSeconds) / QUESTION_SECONDS) * 40))
        : 0;
      const streakBonus = isCorrect && nextStreak > 0 && nextStreak % 3 === 0 ? 50 : 0;
      const earned = isCorrect ? basePoints(question.difficulty) + speedBonus + streakBonus : 0;

      setFeedback({
        selectedOption: option,
        correctOption: data.correctOption,
        isCorrect,
        explanation: data.explanation,
        optionExplanations: data.optionExplanations as Record<string, string>,
        sourceTitle: data.sourceTitle,
        sourceUrl: data.sourceUrl,
        pointsEarned: earned,
        speedBonus,
        streakBonus
      });
      setScore((value) => value + earned);
      setCorrectCount((value) => value + (isCorrect ? 1 : 0));
      setStreak(nextStreak);
      setBestStreak((value) => Math.max(value, nextStreak));
      setCompletedRounds((value) => value + 1);
      setStatus("review");
    } catch {
      answerSubmitted.current = false;
      setError("Cevap kontrol edilirken bağlantı hatası oluştu. Tekrar deneyebilirsin.");
    } finally {
      setBusy(false);
    }
  }

  submitAnswerRef.current = submitAnswer;

  async function spinWheel() {
    if (spinLocked.current || !categories.length) return;
    spinLocked.current = true;
    setError("");
    setFeedback(null);
    setQuestion(null);
    setEliminatedOptions([]);
    setFallbackNotice(false);

    const index = Math.floor(Math.random() * categories.length);
    const category = categories[index];
    setSelectedCategory(category);
    setStatus("spinning");

    const slice = 360 / categories.length;
    const currentMod = ((rotation % 360) + 360) % 360;
    const targetMod = ((360 - ((index + 0.5) * slice)) % 360 + 360) % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    const finalRotation = rotation + 360 * 5 + delta;
    setRotation(finalRotation);

    setTimeout(async () => {
      setStatus("loading");
      const result = await getWheelQuestionAction(category, usedQuestionIds.current);
      if (!result.ok) {
        setError(result.error ?? "Bu kategoriden soru seçilemedi. Yeniden çevirebilirsin.");
        setStatus("retry");
        spinLocked.current = false;
        return;
      }

      const loaded = result.data.question;
      usedQuestionIds.current = [...usedQuestionIds.current, loaded.id];
      setQuestion(loaded);
      setCategoryLabel(result.data.categoryLabel);
      setFallbackNotice(result.data.fallback);
      questionStartedAt.current = Date.now();
      answerSubmitted.current = false;
      setSecondsLeft(QUESTION_SECONDS);
      setStatus("question");
      spinLocked.current = false;
    }, 4400);
  }

  async function useFiftyFifty() {
    if (!question || status !== "question" || fiftyFiftyUsed || busy) return;
    setBusy(true);
    setError("");
    const result = await useWheelFiftyFiftyAction(question.id);
    if (!result.ok) {
      setError(result.error ?? "Joker kullanılamadı.");
    } else {
      setEliminatedOptions(result.eliminatedOptions);
      setFiftyFiftyUsed(true);
    }
    setBusy(false);
  }

  function usePass() {
    if (passUsed || status !== "question" || busy) return;
    setPassUsed(true);
    void submitAnswer(null);
  }

  function nextStep() {
    if (completedRounds >= TOTAL_ROUNDS) {
      setStatus("finished");
      const newRecord = score > bestScore;
      const newBest = Math.max(bestScore, score);
      setIsNewRecord(newRecord);
      setBestScore(newBest);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(newBest));
      } catch {
        // The current result is still shown if storage is unavailable.
      }
      return;
    }
    void spinWheel();
  }

  function restartGame() {
    usedQuestionIds.current = [];
    answerSubmitted.current = false;
    spinLocked.current = false;
    setRotation(0);
    setSelectedCategory(null);
    setCategoryLabel("");
    setFallbackNotice(false);
    setQuestion(null);
    setFeedback(null);
    setSecondsLeft(QUESTION_SECONDS);
    setScore(0);
    setIsNewRecord(false);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setCompletedRounds(0);
    setFiftyFiftyUsed(false);
    setPassUsed(false);
    setEliminatedOptions([]);
    setError("");
    setStatus("intro");
  }

  const progress = (completedRounds / TOTAL_ROUNDS) * 100;
  const answerText = question && feedback
    ? question.options[OPTION_KEYS.indexOf(feedback.correctOption)]
    : "";

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-[#171338] via-[#30256B] to-[#07566A] p-5 text-white shadow-xl shadow-indigo-950/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10 shadow-[0_0_0_22px_rgba(255,255,255,.025),0_0_0_48px_rgba(255,255,255,.02)]" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-violet-100"><Sparkles className="h-3.5 w-3.5 text-amber-300" /> ŞANSINI BİLGİNLE BİRLEŞTİR</span>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Çarkıfelek</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-indigo-100 sm:text-base">Çarkı çevir, edebiyat konunu belirle ve süre dolmadan doğru cevabı bul. Şans kategoriyi seçer; puanı bilgin toplar.</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Bu cihazdaki rekor</p>
            <p className="mt-1 text-3xl font-black tabular-nums">{bestScore}</p>
          </div>
        </div>
        <div className="relative mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border border-white/10 bg-black/10 p-3"><p className="text-[10px] font-bold text-indigo-200">Tur</p><p className="mt-1 text-xl font-black tabular-nums">{Math.min(completedRounds + (status === "question" ? 1 : 0), TOTAL_ROUNDS)}<span className="text-sm text-indigo-200">/{TOTAL_ROUNDS}</span></p></div>
          <div className="rounded-2xl border border-white/10 bg-black/10 p-3"><p className="text-[10px] font-bold text-indigo-200">Doğru</p><p className="mt-1 text-xl font-black tabular-nums">{correctCount}</p></div>
          <div className="rounded-2xl border border-white/10 bg-black/10 p-3"><p className="text-[10px] font-bold text-indigo-200">Puan</p><p className="mt-1 text-xl font-black tabular-nums">{score}</p></div>
        </div>
        <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-cyan-300 transition-all duration-500" style={{ width: progress + "%" }} />
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
        <section className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">KATEGORİ ÇARKI</p>
              <h2 className="mt-1 text-xl font-extrabold">Sıradaki sorun hangi konudan?</h2>
            </div>
            {status === "question" && <span className="inline-flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2 text-sm font-black tabular-nums text-rose-700 dark:bg-rose-400/10 dark:text-rose-200"><Clock3 className="h-4 w-4" /> {secondsLeft} sn</span>}
          </div>

          <div className="mx-auto mt-5 w-full max-w-[390px]">
            <div className="relative mx-auto aspect-square w-full max-w-[350px]">
              <div className="absolute left-1/2 top-0 z-20 -translate-x-1/2">
                <div className="h-0 w-0 border-l-[15px] border-r-[15px] border-t-[27px] border-l-transparent border-r-transparent border-t-amber-400 drop-shadow-md" />
              </div>
              <div
                role="img"
                aria-label="AYT Edebiyat konu çarkı"
                className="absolute inset-3 rounded-full border-[7px] border-amber-300 shadow-[0_14px_35px_rgba(15,23,42,.2)]"
                style={{ background: wheelGradient, transform: `rotate(${rotation}deg)`, transition: status === "spinning" ? "transform 4.2s cubic-bezier(.12,.72,.08,1)" : "none" }}
              >
                {categories.map((category, index) => {
                  const angle = ((index + 0.5) * 360) / categories.length;
                  const radius = categories.length > 10 ? 112 : 118;
                  const x = Math.sin((angle * Math.PI) / 180) * radius;
                  const y = -Math.cos((angle * Math.PI) / 180) * radius;
                  return (
                    <span
                      key={category.key}
                      className="absolute left-1/2 top-1/2 flex h-10 w-[68px] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center text-[9px] font-black leading-tight text-white [text-shadow:0_1px_3px_rgba(0,0,0,.65)] sm:text-[10px]"
                      style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${angle - rotation}deg)` }}
                    >
                      {category.shortLabel}
                    </span>
                  );
                })}
              </div>
              <div className="absolute left-1/2 top-1/2 z-10 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-slate-950 text-white shadow-lg dark:border-slate-800">
                <Sparkles className="h-5 w-5 text-amber-300" />
                <span className="mt-0.5 text-[9px] font-black tracking-[.15em]">AYT</span>
              </div>
            </div>
            <div className="mt-5 text-center">
              {selectedCategory && <p className="text-sm font-bold text-violet-700 dark:text-violet-300">Çarkın seçtiği: {categoryLabel || selectedCategory.label}</p>}
              {fallbackNotice && <p className="mt-1 text-xs text-amber-700 dark:text-amber-300">Bu başlıktaki sorular tükenmişti; yeni bir doğrulanmış soruyla sürpriz tur açıldı.</p>}
              {(status === "intro" || status === "retry") && (
                <button type="button" onClick={() => status === "retry" ? void spinWheel() : void spinWheel()} disabled={spinLocked.current || categories.length < 2} className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-violet-700 px-7 text-sm font-extrabold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:bg-violet-800 disabled:opacity-60">
                  {status === "retry" ? "Yeniden çevir" : "Çarkı çevir"} <RefreshCw className="h-4 w-4" />
                </button>
              )}
              {status === "spinning" && <p className="mt-3 text-sm font-semibold text-muted-foreground">Çark dönüyor…</p>}
              {status === "loading" && <p className="mt-3 text-sm font-semibold text-muted-foreground">Doğrulanmış soru hazırlanıyor…</p>}
              {status === "question" && question && <p className="mt-3 text-sm font-semibold text-muted-foreground">Tur {completedRounds + 1} · {categoryLabel || selectedCategory?.label}</p>}
              {status === "review" && <p className="mt-3 text-sm font-semibold text-muted-foreground">Tur sonucu hazır · {completedRounds}/{TOTAL_ROUNDS}</p>}
            </div>
          </div>

          {status === "question" && question && (
            <div className="mt-6 space-y-4 border-t pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-extrabold text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">{difficultyLabel(question.difficulty)} · {basePoints(question.difficulty)} temel puan</span>
                <span className="text-xs text-muted-foreground">Soru {completedRounds + 1} / {TOTAL_ROUNDS}</span>
              </div>
              <h3 className="text-base font-bold leading-7 sm:text-lg">{question.body}</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {question.options.map((option, index) => {
                  const key = OPTION_KEYS[index];
                  const disabled = eliminatedOptions.includes(key) || busy;
                  return (
                    <button key={key} type="button" disabled={disabled} onClick={() => void submitAnswer(key)} className="flex min-h-[58px] items-start gap-3 rounded-xl border p-3 text-left text-sm font-medium transition hover:border-violet-400 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-violet-400/10">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-black">{key}</span>
                      <span className="pt-1 leading-6">{option}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-muted/60 p-3">
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={fiftyFiftyUsed || busy} onClick={() => void useFiftyFifty()} className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-3 text-xs font-extrabold disabled:opacity-40"><Lightbulb className="h-4 w-4 text-amber-500" /> 50:50 {fiftyFiftyUsed ? "kullanıldı" : "joker"}</button>
                  <button type="button" disabled={passUsed || busy} onClick={usePass} className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-3 text-xs font-extrabold disabled:opacity-40"><Ticket className="h-4 w-4 text-cyan-600" /> Pas {passUsed ? "kullanıldı" : "hakkı"}</button>
                </div>
                <span className="text-[10px] font-semibold text-muted-foreground">Seri: {streak} doğru</span>
              </div>
            </div>
          )}

          {status === "review" && question && feedback && (
            <div className="mt-6 space-y-4 border-t pt-5">
              <div className={`rounded-2xl border p-4 ${feedback.isCorrect ? "border-emerald-200 bg-emerald-50 dark:border-emerald-400/20 dark:bg-emerald-400/5" : "border-rose-200 bg-rose-50 dark:border-rose-400/20 dark:bg-rose-400/5"}`}>
                <div className="flex items-center gap-2 font-extrabold">
                  {feedback.isCorrect ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <HelpCircle className="h-5 w-5 text-rose-600" />}
                  {feedback.isCorrect ? `Doğru cevap! +${feedback.pointsEarned} puan` : feedback.selectedOption ? "Bu kez olmadı." : "Soru boş bırakıldı."}
                </div>
                <p className="mt-2 text-sm font-semibold">Doğru cevap: {feedback.correctOption}) {answerText}</p>
                {feedback.selectedOption && !feedback.isCorrect && <p className="mt-1 text-xs text-muted-foreground">Senin cevabın: {feedback.selectedOption}) {question.options[OPTION_KEYS.indexOf(feedback.selectedOption)]}</p>}
                {feedback.isCorrect && <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200"><span className="rounded-lg bg-white/70 px-2.5 py-1 dark:bg-emerald-400/10">Temel: {basePoints(question.difficulty)}</span><span className="rounded-lg bg-white/70 px-2.5 py-1 dark:bg-emerald-400/10">Hız: +{feedback.speedBonus}</span>{feedback.streakBonus > 0 && <span className="rounded-lg bg-white/70 px-2.5 py-1 dark:bg-emerald-400/10">Seri: +{feedback.streakBonus}</span>}</div>}
              </div>
              {feedback.explanation && <div className="rounded-2xl border bg-card p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Kısa açıklama</p><p className="mt-2 text-sm leading-7">{feedback.explanation}</p></div>}
              {feedback.sourceUrl && <p className="text-xs text-muted-foreground">Kaynak: <a className="font-semibold underline underline-offset-2" href={feedback.sourceUrl} target="_blank" rel="noreferrer">{feedback.sourceTitle ?? "Kaynağı aç"}</a></p>}
              <button type="button" onClick={nextStep} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white hover:bg-violet-800">
                {completedRounds >= TOTAL_ROUNDS ? "Sonuçları gör" : "Sonraki tur"} <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          {status === "finished" && (
            <div className="mt-6 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-violet-50 p-5 text-center dark:border-amber-400/20 dark:from-amber-400/5 dark:to-violet-400/5">
              <Trophy className="mx-auto h-10 w-10 text-amber-500" />
              <p className="mt-3 text-xs font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-200">10 turluk oyun tamamlandı</p>
              <h3 className="mt-1 text-3xl font-black">{score} puan</h3>
              <p className="mt-2 text-sm text-muted-foreground">{correctCount}/{TOTAL_ROUNDS} doğru · En uzun seri: {bestStreak}</p>
              <p className="mt-1 text-xs text-muted-foreground">{isNewRecord ? "Yeni cihaz rekoru!" : `Cihaz rekorun: ${bestScore} puan`}</p>
              <button type="button" onClick={restartGame} className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white hover:bg-violet-800"><RefreshCw className="h-4 w-4" /> Yeniden oyna</button>
            </div>
          )}

          {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
        </section>

        <aside className="space-y-4">
          {status === "intro" && (
            <section className="rounded-3xl border bg-card p-5">
              <p className="text-xs font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">Nasıl oynanır?</p>
              <h2 className="mt-2 text-lg font-extrabold">10 turda bilgi ve hız yarışı</h2>
              <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
                <p className="flex gap-2"><span className="font-black text-violet-700">01</span> Çark her turda bir edebiyat başlığı seçer.</p>
                <p className="flex gap-2"><span className="font-black text-violet-700">02</span> Soruyu 25 saniye içinde yanıtla.</p>
                <p className="flex gap-2"><span className="font-black text-violet-700">03</span> Doğru cevap puan kazandırır; hız ve üçlü seri bonusu puanını artırır.</p>
              </div>
            </section>
          )}

          <section className="rounded-3xl border bg-card p-5">
            <p className="text-xs font-black uppercase tracking-[.15em] text-emerald-700 dark:text-emerald-300">Puanlama</p>
            <div className="mt-3 space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Kolay soru</span><strong>100 puan</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Orta soru</span><strong>150 puan</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Zor soru</span><strong>200 puan</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Hız bonusu</span><strong>En fazla +40</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>3 doğru seri</span><strong>+50 puan</strong></div>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">Yanlış veya boş cevap puan kazandırmaz. 50:50 ve pas jokeri oyun başına birer kez kullanılabilir.</p>
          </section>

          <section className="rounded-3xl border border-cyan-200 bg-cyan-50/70 p-5 dark:border-cyan-400/15 dark:bg-cyan-400/5">
            <div className="flex items-center gap-2 text-cyan-950 dark:text-cyan-100"><ShieldCheck className="h-5 w-5" /><h3 className="font-extrabold">Adil soru havuzu</h3></div>
            <p className="mt-2 text-sm leading-6 text-cyan-950 dark:text-cyan-100">Yalnızca yayımlanmış, kaynak kontrolü tamamlanmış ve inceleme beklemeyen sorular kullanılır. Aynı oyun içinde aynı soru ikinci kez gelmez.</p>
          </section>

          {status === "question" && <section className="rounded-3xl border bg-card p-5">
            <div className="flex items-center justify-between"><p className="text-xs font-black uppercase tracking-wider text-muted-foreground">Tur özeti</p><Zap className="h-4 w-4 text-amber-500" /></div>
            <p className="mt-3 text-2xl font-black tabular-nums">{score} <span className="text-xs font-bold text-muted-foreground">puan</span></p>
            <p className="mt-1 text-xs text-muted-foreground">{correctCount} doğru · {streak} doğru seri</p>
          </section>}
        </aside>
      </div>
    </div>
  );
}
