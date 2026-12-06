"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CheckCircle2, Clock3, Crown, Lightbulb,
  Loader2, RefreshCw, ShieldCheck, Sparkles, Ticket, Trophy, Volume2, VolumeX, Zap
} from "lucide-react";
import { WheelDisc, WHEEL_COLORS } from "@/components/wheel-disc";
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
  pointsEarned: number;
  speedBonus: number;
  streakBonus: number;
  sourceTitle: string | null;
  sourceUrl: string | null;
};

type GameStatus = "intro" | "spinning" | "reveal" | "loading" | "question" | "review" | "retry" | "finished";

const TOTAL_ROUNDS = 10;
const QUESTION_SECONDS = 25;
const SPIN_DURATION_MS = 5200;
const REVEAL_MS = 1500;
const STORAGE_KEY = "ayt-edebiyat-carkifelek-best-v2";
const OPTION_KEYS = ["A", "B", "C", "D", "E"];
function difficultyLabel(value: WheelQuestion["difficulty"]) {
  return value === "easy" ? "Kolay" : value === "hard" ? "Zor" : "Orta";
}

function basePoints(value: WheelQuestion["difficulty"]) {
  return value === "easy" ? 100 : value === "hard" ? 200 : 150;
}

export function WheelOfLiterature({ categories }: { categories: WheelCategory[] }) {
  const [status, setStatus] = useState<GameStatus>("intro");
  const [pointerLabel, setPointerLabel] = useState("");
  const [soundOn, setSoundOn] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<WheelCategory | null>(null);
  const [categoryLabel, setCategoryLabel] = useState("");
  const [fallbackNotice, setFallbackNotice] = useState(false);
  const [question, setQuestion] = useState<WheelQuestion | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(QUESTION_SECONDS);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [completedRounds, setCompletedRounds] = useState(0);
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState(false);
  const [passUsed, setPassUsed] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [isNewRecord, setIsNewRecord] = useState(false);

  const usedQuestionIds = useRef<string[]>([]);
  const questionStartedAt = useRef(0);
  const answerSubmitted = useRef(false);
  const spinTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const spinFrame = useRef<number | null>(null);
  const rotationRef = useRef(0);
  const discRef = useRef<SVGSVGElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const questionRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(true);
  const submitAnswerRef = useRef<(option: string | null) => Promise<void>>(async () => {});

  useEffect(() => {
    try {
      const stored = Number(window.localStorage.getItem(STORAGE_KEY) ?? 0);
      if (Number.isFinite(stored) && stored > 0) setBestScore(stored);
    } catch {
      // The game remains playable when browser storage is unavailable.
    }
    return () => {
      if (spinTimeout.current) clearTimeout(spinTimeout.current);
      if (spinFrame.current !== null) cancelAnimationFrame(spinFrame.current);
      void audioRef.current?.close().catch(() => {});
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (status === "question") questionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [status]);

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
        pointsEarned: earned,
        speedBonus,
        streakBonus,
        sourceTitle: data.sourceTitle,
        sourceUrl: data.sourceUrl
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

  // Kısa "tık" ve kazanma sesi; ses dosyası gerektirmez.
  function playTone(frequency: number, duration: number, delay = 0) {
    const context = audioRef.current;
    if (!soundRef.current || !context) return;
    const startAt = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.08, startAt);
    gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(startAt);
    oscillator.stop(startAt + duration);
  }

  function prepareAudio() {
    try {
      if (!audioRef.current) audioRef.current = new window.AudioContext();
      void audioRef.current.resume().catch(() => {});
    } catch {
      // Ses desteklenmiyorsa oyun sessiz devam eder.
    }
  }

  function toggleSound() {
    soundRef.current = !soundRef.current;
    setSoundOn(soundRef.current);
  }

  async function loadQuestion(category: WheelCategory) {
    setStatus("loading");
    try {
      const result = await getWheelQuestionAction(category, usedQuestionIds.current);
      if (!result.ok) {
        setError(result.error ?? "Bu kategoriden soru seçilemedi. Yeniden deneyebilirsin.");
        setStatus("retry");
        return;
      }

      const loaded = result.data.question;
      usedQuestionIds.current = [...usedQuestionIds.current, loaded.id];
      setQuestion(loaded);
      setCategoryLabel(result.data.categoryLabel);
      setFallbackNotice(result.data.fallback);
      questionStartedAt.current = Date.now();
      setSecondsLeft(QUESTION_SECONDS);
      setStatus("question");
    } catch {
      setError("Soru yüklenirken bağlantı hatası oluştu. Yeniden çevirebilirsin.");
      setStatus("retry");
    }
  }

  function spinWheel() {
    if (status === "spinning" || status === "reveal" || status === "loading" || !categories.length) return;
    if (spinTimeout.current) clearTimeout(spinTimeout.current);
    if (spinFrame.current !== null) cancelAnimationFrame(spinFrame.current);
    prepareAudio();

    setError("");
    setFeedback(null);
    setQuestion(null);
    setEliminatedOptions([]);
    setFallbackNotice(false);
    setSelectedCategory(null);
    setCategoryLabel("");
    answerSubmitted.current = false;

    const index = Math.floor(Math.random() * categories.length);
    const slice = 360 / categories.length;
    // İbre her seferinde dilimin farklı bir noktasında durur; sonuç yine aynı dilimdir.
    const offset = (Math.random() - 0.5) * 0.76;
    const startRotation = rotationRef.current;
    const currentMod = ((startRotation % 360) + 360) % 360;
    const targetMod = ((360 - (index + 0.5 + offset) * slice) % 360 + 360) % 360;
    const total = 360 * 6 + ((targetMod - currentMod + 360) % 360);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 400 : SPIN_DURATION_MS;

    setStatus("spinning");
    wheelRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });

    let startedAt: number | null = null;
    let lastIndex = -1;

    const step = (now: number) => {
      if (startedAt === null) startedAt = now;
      const progressRatio = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progressRatio, 4);
      const value = startRotation + total * eased;
      rotationRef.current = value;
      if (discRef.current) discRef.current.style.transform = `rotate(${value}deg)`;

      const underPointer = Math.floor(((360 - (value % 360)) % 360) / slice) % categories.length;
      if (underPointer !== lastIndex) {
        lastIndex = underPointer;
        setPointerLabel(categories[underPointer].label);
        playTone(720, 0.05);
        if (!reducedMotion) {
          pointerRef.current?.animate(
            [{ transform: "rotate(-22deg)" }, { transform: "rotate(0deg)" }],
            { duration: 140, easing: "ease-out" }
          );
        }
      }

      if (progressRatio < 1) {
        spinFrame.current = requestAnimationFrame(step);
        return;
      }

      spinFrame.current = null;
      const category = categories[index];
      setSelectedCategory(category);
      setPointerLabel(category.label);
      setStatus("reveal");
      [523, 659, 784].forEach((frequency, order) => playTone(frequency, 0.22, order * 0.12));
      spinTimeout.current = setTimeout(() => void loadQuestion(category), REVEAL_MS);
    };

    spinFrame.current = requestAnimationFrame(step);
  }

  async function useFiftyFifty() {
    if (!question || status !== "question" || fiftyFiftyUsed || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await useWheelFiftyFiftyAction(question.id);
      if (!result.ok) {
        setError(result.error ?? "Joker kullanılamadı.");
      } else {
        setEliminatedOptions(result.eliminatedOptions);
        setFiftyFiftyUsed(true);
      }
    } catch {
      setError("Joker yüklenirken bağlantı hatası oluştu.");
    } finally {
      setBusy(false);
    }
  }

  function usePass() {
    if (passUsed || status !== "question" || busy) return;
    setPassUsed(true);
    void submitAnswer(null);
  }

  function nextStep() {
    if (completedRounds >= TOTAL_ROUNDS) {
      const newRecord = score > bestScore;
      const newBest = Math.max(bestScore, score);
      setIsNewRecord(newRecord);
      setBestScore(newBest);
      try {
        window.localStorage.setItem(STORAGE_KEY, String(newBest));
      } catch {
        // The finished score is still shown without persistent storage.
      }
      setStatus("finished");
      return;
    }
    spinWheel();
  }

  function restartGame() {
    if (spinTimeout.current) clearTimeout(spinTimeout.current);
    usedQuestionIds.current = [];
    answerSubmitted.current = false;
    if (spinFrame.current !== null) cancelAnimationFrame(spinFrame.current);
    rotationRef.current = 0;
    if (discRef.current) discRef.current.style.transform = "rotate(0deg)";
    setPointerLabel("");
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
    setBusy(false);
    setStatus("intro");
  }

  const progress = (completedRounds / TOTAL_ROUNDS) * 100;
  const answerText = question && feedback
    ? question.options[OPTION_KEYS.indexOf(feedback.correctOption)]
    : "";
  const isSpinning = status === "spinning" || status === "reveal" || status === "loading";
  const roundShown = status === "question" ? completedRounds + 1 : completedRounds;

  return (
    <div className="space-y-6">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-indigo-900/10 bg-[#10152b] p-5 text-white shadow-[0_28px_80px_-40px_rgba(30,41,99,.7)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border border-cyan-200/10 shadow-[0_0_0_24px_rgba(34,211,238,.025),0_0_0_54px_rgba(139,92,246,.025)]" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-cyan-100">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" /> ŞANSINI BİLGİNLE BİRLEŞTİR
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Çarkıfelek</h1>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Çark kategoriyi seçer; soruyu sen çözersin. On tur boyunca bilgin, hızın ve doğru joker kullanımı puanını belirler.
            </p>
          </div>
          <div className="min-w-[120px] rounded-2xl border border-white/10 bg-white/[.06] px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Cihaz rekoru</p>
            <p className="mt-1 text-3xl font-black tabular-nums">{bestScore}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4"><p className="text-[10px] font-semibold text-slate-400">Tur</p><p className="mt-1 text-xl font-black tabular-nums">{roundShown}<span className="text-sm text-slate-400">/{TOTAL_ROUNDS}</span></p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4"><p className="text-[10px] font-semibold text-slate-400">Doğru</p><p className="mt-1 text-xl font-black tabular-nums">{correctCount}</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4"><p className="text-[10px] font-semibold text-slate-400">Puan</p><p className="mt-1 text-xl font-black tabular-nums">{score}</p></div>
        </div>
        {status !== "intro" && (
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-300 transition-all duration-500" style={{ width: progress + "%" }} />
          </div>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/25 p-4 sm:p-5">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.17em] text-violet-700 dark:text-violet-300">KATEGORİ ÇARKI</p>
              <h2 className="mt-1 text-lg font-extrabold">Sıradaki turun hangi konudan?</h2>
            </div>
            {status === "question" && (
              <span className={"inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-black tabular-nums " + (secondsLeft <= 5 ? "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200" : "bg-violet-50 text-violet-800 dark:bg-violet-400/10 dark:text-violet-100")}>
                <Clock3 className="h-4 w-4" /> {secondsLeft} sn
              </span>
            )}
            {status === "review" && <span className="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">Tur tamamlandı</span>}
          </div>

          <div className="p-4 sm:p-6">
            <div ref={wheelRef} className="mx-auto w-full max-w-[480px] scroll-mt-20">
              <div className="mb-3 flex items-center gap-2">
                <p aria-hidden="true" className={"flex min-h-11 flex-1 items-center justify-center rounded-2xl border px-3 text-center text-base font-black transition " + (status === "reveal" ? "scale-105 border-amber-400 bg-amber-100 text-amber-950 shadow-lg dark:bg-amber-400/20 dark:text-amber-100" : "bg-muted/60")}>
                  {status === "reveal" ? `🎉 ${pointerLabel}!` : pointerLabel || "Bakalım hangi dönem gelecek?"}
                </p>
                <button type="button" onClick={toggleSound} aria-pressed={soundOn} aria-label={soundOn ? "Çark sesini kapat" : "Çark sesini aç"} className="flex size-11 shrink-0 items-center justify-center rounded-2xl border text-muted-foreground transition hover:text-foreground">
                  {soundOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                </button>
              </div>
              <div className="relative mx-auto aspect-square w-full max-w-[460px]">
                <div className="absolute inset-0 rounded-full border border-violet-300/30 bg-gradient-to-br from-violet-100 via-white to-cyan-100 shadow-[0_20px_50px_-25px_rgba(79,70,229,.45)] dark:from-slate-800 dark:via-slate-900 dark:to-cyan-950" />
                <div className="absolute inset-[4px] rounded-full border-[4px] border-amber-300/90 shadow-[inset_0_0_0_2px_rgba(255,255,255,.35),0_5px_16px_rgba(15,23,42,.15)]" />
                <div className="absolute left-1/2 top-[-4px] z-30 -translate-x-1/2 drop-shadow-md">
                  <div ref={pointerRef} className="h-0 w-0 origin-top border-l-[14px] border-r-[14px] border-t-[30px] border-l-transparent border-r-transparent border-t-amber-400" />
                </div>
                <div
                  role="img"
                  aria-label={"Edebiyat konu çarkı. Dilimler: " + categories.map((category) => category.label).join(", ")}
                  className="absolute inset-[10px] overflow-hidden rounded-full"
                >
                  <WheelDisc ref={discRef} slices={categories} winnerKey={status !== "spinning" ? selectedCategory?.key ?? null : null} />
                </div>
                <div className="absolute left-1/2 top-1/2 z-20 flex size-[80px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[4px] border-white bg-[#15182f] text-white shadow-[0_10px_28px_rgba(15,23,42,.35)] dark:border-slate-700 sm:size-[116px]">
                  {isSpinning ? (
                    <div className="text-center"><Loader2 className="mx-auto h-6 w-6 animate-spin text-cyan-300" /><span className="mt-1 block text-[9px] font-black tracking-[.16em]">{status === "loading" ? "SORU" : status === "reveal" ? "GELDİ!" : "DÖNÜYOR"}</span></div>
                  ) : status === "intro" || status === "retry" ? (
                    <button type="button" onClick={spinWheel} disabled={categories.length < 2} className="flex size-full flex-col items-center justify-center rounded-full outline-none transition hover:bg-white/5 focus-visible:ring-4 focus-visible:ring-cyan-300/60 disabled:opacity-50">
                      <Sparkles className="h-5 w-5 text-amber-300" />
                      <span className="mt-1 text-[11px] font-black tracking-[.17em]">ÇEVİR</span>
                    </button>
                  ) : (
                    <div className="text-center"><span className="block text-[9px] font-black tracking-[.16em] text-slate-400">TUR</span><span className="mt-1 block text-xl font-black tabular-nums">{roundShown}<span className="text-xs text-slate-400">/10</span></span></div>
                  )}
                </div>
              </div>

              <div className="mt-5 text-center" aria-live="polite">
                {selectedCategory && status !== "reveal" && <p className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-extrabold text-violet-800 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-100"><Sparkles className="h-3.5 w-3.5" /> {categoryLabel || selectedCategory.label}</p>}
                {fallbackNotice && <p className="mt-2 text-xs leading-5 text-amber-700 dark:text-amber-300">Bu kategoride yeni soru kalmadığı için başka bir doğrulanmış kategoriden soru seçildi.</p>}
                {status === "intro" && <p className="mt-2 text-xs text-muted-foreground">Çarkı başlatmak için ortadaki düğmeye dokun.</p>}
                {status === "spinning" && <p className="mt-2 text-sm font-semibold text-muted-foreground">Çark dönüyor…</p>}
                {status === "reveal" && <p className="text-sm font-extrabold">Çarktan {selectedCategory?.label} çıktı. Soru geliyor!</p>}
                {status === "loading" && <p className="mt-2 text-sm font-semibold text-muted-foreground">Doğrulanmış soru hazırlanıyor…</p>}
                {status === "retry" && <p className="mt-2 text-xs text-rose-700 dark:text-rose-300">Bir sorun oluştu. Yeniden çevirebilirsin.</p>}
                {status === "question" && <p className="mt-2 text-xs font-semibold text-muted-foreground">Tur {completedRounds + 1} · Cevabını süren dolmadan seç.</p>}
                {status === "review" && <p className="mt-2 text-xs font-semibold text-muted-foreground">Sıradaki tur için yeniden çarkı çevir.</p>}
              </div>
            </div>

            {status === "question" && question && (
              <div ref={questionRef} className="mt-7 space-y-4 border-t pt-5">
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
                      <button key={key} type="button" disabled={disabled} aria-pressed={false} onClick={() => void submitAnswer(key)} className="flex min-h-[58px] items-start gap-3 rounded-xl border bg-card p-3 text-left text-sm font-medium transition hover:border-violet-400 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-35 dark:hover:bg-violet-400/10">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-black">{key}</span>
                        <span className="pt-1 leading-6">{option}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-muted/55 p-3">
                  <div className="flex flex-wrap gap-2">
                    <button type="button" disabled={fiftyFiftyUsed || busy} onClick={() => void useFiftyFifty()} className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-3 text-xs font-extrabold transition hover:border-amber-300 disabled:opacity-40"><Lightbulb className="h-4 w-4 text-amber-500" /> 50:50 {fiftyFiftyUsed ? "kullanıldı" : "joker"}</button>
                    <button type="button" disabled={passUsed || busy} onClick={usePass} className="inline-flex h-10 items-center gap-2 rounded-xl border bg-card px-3 text-xs font-extrabold transition hover:border-cyan-300 disabled:opacity-40"><Ticket className="h-4 w-4 text-cyan-600" /> Pas {passUsed ? "kullanıldı" : "hakkı"}</button>
                  </div>
                  <span className="text-[10px] font-semibold text-muted-foreground">Seri: {streak} doğru</span>
                </div>
              </div>
            )}

            {status === "review" && question && feedback && (
              <div className="mt-7 space-y-4 border-t pt-5">
                <div className={"rounded-2xl border p-4 " + (feedback.isCorrect ? "border-emerald-200 bg-emerald-50 dark:border-emerald-400/20 dark:bg-emerald-400/5" : "border-rose-200 bg-rose-50 dark:border-rose-400/20 dark:bg-rose-400/5")}>
                  <div className="flex items-center gap-2 font-extrabold">
                    {feedback.isCorrect ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <Crown className="h-5 w-5 text-rose-600" />}
                    {feedback.isCorrect ? `Doğru cevap! +${feedback.pointsEarned} puan` : feedback.selectedOption ? "Bu kez olmadı." : "Süre doldu; soru boş kaldı."}
                  </div>
                  <p className="mt-2 text-sm font-semibold">Doğru cevap: {feedback.correctOption}) {answerText}</p>
                  {feedback.isCorrect && <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-200"><span className="rounded-lg bg-white/75 px-2.5 py-1 dark:bg-emerald-400/10">Temel: {basePoints(question.difficulty)}</span><span className="rounded-lg bg-white/75 px-2.5 py-1 dark:bg-emerald-400/10">Hız: +{feedback.speedBonus}</span>{feedback.streakBonus > 0 && <span className="rounded-lg bg-white/75 px-2.5 py-1 dark:bg-emerald-400/10">Seri: +{feedback.streakBonus}</span>}</div>}
                </div>
                {feedback.explanation && <div className="rounded-2xl border bg-card p-4"><p className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">Neden?</p><p className="mt-2 text-sm leading-7">{feedback.explanation}</p></div>}
                {feedback.sourceUrl && <p className="text-xs text-muted-foreground">Kaynak kontrolü: <a className="font-semibold underline underline-offset-2" href={feedback.sourceUrl} target="_blank" rel="noopener noreferrer">{feedback.sourceTitle ?? "Kaynağı aç"}</a></p>}
                <button type="button" onClick={nextStep} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white transition hover:bg-violet-800">
                  {completedRounds >= TOTAL_ROUNDS ? "Sonuç raporunu gör" : "Sonraki tur için çarkı çevir"} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}

            {status === "finished" && (
              <div className="mt-7 rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-violet-50 p-5 text-center dark:border-amber-400/20 dark:from-amber-400/5 dark:via-slate-900 dark:to-violet-400/5">
                <Trophy className="mx-auto h-10 w-10 text-amber-500" />
                <p className="mt-3 text-xs font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-200">10 tur tamamlandı</p>
                <h3 className="mt-1 text-3xl font-black">{score} puan</h3>
                <p className="mt-2 text-sm text-muted-foreground">{correctCount}/{TOTAL_ROUNDS} doğru · En uzun seri: {bestStreak}</p>
                <p className="mt-1 text-xs text-muted-foreground">{isNewRecord ? "Yeni cihaz rekoru!" : `Cihaz rekorun: ${bestScore} puan`}</p>
                <button type="button" onClick={restartGame} className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white transition hover:bg-violet-800"><RefreshCw className="h-4 w-4" /> Yeniden oyna</button>
              </div>
            )}

            {error && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}
          </div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-3xl border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between gap-2"><div><p className="text-xs font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">KATEGORİLER</p><h2 className="mt-1 text-lg font-extrabold">Çarkta neler var?</h2></div><span className="rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">{categories.length} dilim</span></div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {categories.map((category, index) => {
                const active = selectedCategory?.key === category.key;
                return (
                  <div key={category.key} className={"flex min-w-0 items-center gap-2 rounded-xl border p-2.5 transition " + (active ? "border-violet-300 bg-violet-50 dark:border-violet-400/30 dark:bg-violet-400/10" : "bg-background")}>
                    <span className="size-4 shrink-0 rounded-full" style={{ backgroundColor: WHEEL_COLORS[index % WHEEL_COLORS.length] }} aria-hidden="true" />
                    <span className="min-w-0 flex-1"><span className="block truncate text-[11px] font-bold">{category.shortLabel.replace(/\n/g, " ")}</span><span className="block text-[9px] text-muted-foreground">{category.questionCount} soru</span></span>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-2"><Trophy className="h-5 w-5 text-amber-500" /><h3 className="font-extrabold">Puan sistemi</h3></div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Kolay soru</span><strong>100</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Orta soru</span><strong>150</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Zor soru</span><strong>200</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Hız bonusu</span><strong>+40'a kadar</strong></div>
              <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>3 doğru seri</span><strong>+50</strong></div>
            </div>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">Yanlış veya boş cevap puan kazandırmaz. Hız bonusu 25 saniye içinde cevapladığın süreye göre hesaplanır.</p>
          </section>

          <section className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-400/15 dark:bg-emerald-400/5">
            <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-100"><ShieldCheck className="h-5 w-5" /><h3 className="font-extrabold">Adil soru havuzu</h3></div>
            <p className="mt-2 text-sm leading-6 text-emerald-950 dark:text-emerald-100">Yalnızca yayımlanmış, kaynak kontrolü tamamlanmış ve inceleme beklemeyen sorular seçilir. Aynı turda aynı soru tekrar gelmez; doğru cevap sunucuda kontrol edilir.</p>
          </section>

          {status !== "intro" && status !== "finished" && (
            <section className="rounded-3xl border bg-card p-5">
              <div className="flex items-center justify-between"><p className="text-xs font-black uppercase tracking-wider text-muted-foreground">Tur özeti</p><Zap className="h-4 w-4 text-amber-500" /></div>
              <p className="mt-3 text-2xl font-black tabular-nums">{score} <span className="text-xs font-bold text-muted-foreground">puan</span></p>
              <p className="mt-1 text-xs text-muted-foreground">{correctCount} doğru · {streak} doğru seri</p>
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{fiftyFiftyUsed ? "50:50 jokeri kullanıldı" : "50:50 jokeri hazır"} · {passUsed ? "Pas kullanıldı" : "Pas hakkı hazır"}</p>
            </section>
          )}
        </aside>
      </div>

      {status === "intro" && (
        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border bg-card p-4"><span className="flex size-9 items-center justify-center rounded-xl bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200"><Sparkles className="h-4 w-4" /></span><h3 className="mt-3 text-sm font-extrabold">10 tur</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Her turda çark farklı bir edebiyat başlığı seçer.</p></div>
          <div className="rounded-2xl border bg-card p-4"><span className="flex size-9 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-200"><Clock3 className="h-4 w-4" /></span><h3 className="mt-3 text-sm font-extrabold">25 saniye</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">Süreyi iyi kullan; hızlı doğru cevap daha fazla puan getirir.</p></div>
          <div className="rounded-2xl border bg-card p-4"><span className="flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Ticket className="h-4 w-4" /></span><h3 className="mt-3 text-sm font-extrabold">2 joker</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">50:50 ve pas hakkını oyun boyunca birer kez kullanabilirsin.</p></div>
        </section>
      )}
    </div>
  );
}
