"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { saveQuizAttempt } from "@/app/panel/actions";
import { BRAND } from "@/lib/brand";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Clock3,
  Flag,
  Grid3X3,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  X,
} from "lucide-react";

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
  correct_option?: string;
  option_explanations?: Record<string, string>;
  question_type?: string | null;
  learning_objective?: string | null;
};

type QuestionResult = {
  correctOption: string;
  selectedOption: string | null;
  correctText: string;
  selectedText: string | null;
  explanation: string;
  optionExplanations: Record<string, string>;
  sourceTitle?: string | null;
  sourceUrl?: string | null;
  questionType?: string | null;
  learningObjective?: string | null;
};

type QuizResult = {
  correct: number;
  wrong: number;
  blank: number;
  net: number;
  saved: boolean;
  saveNotice?: string;
  questionResults: Record<string, QuestionResult>;
};

const questionTypeLabels: Record<string, string> = {
  bilgi: "Bilgi ve kavram",
  kavram: "Kavram bilgisi",
  yazar_eser: "Yazar – eser ilişkisi",
  metin_yorumlama: "Metin yorumlama",
  siir_cozumleme: "Şiir çözümleme",
  karsilastirma: "Karşılaştırma",
  cikarim: "Çıkarım ve değerlendirme"
};

type Option = { key: string; text: string };

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes + ":" + String(seconds).padStart(2, "0");
}

export function QuizEngine({
  quiz,
  returnHref = "/testler",
  previewOnly = false
}: {
  quiz: any;
  returnHref?: string;
  previewOnly?: boolean;
}) {
  const questions: Question[] = quiz.questions ?? [];
  const subjectLabel = quiz.subject === "tyt_biyoloji" ? "TYT BİYOLOJİ" : "AYT EDEBİYAT";
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [started, setStarted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNotice, setFullscreenNotice] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showQuestionGrid, setShowQuestionGrid] = useState(false);
  const [showFinishConfirm, setShowFinishConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<QuizResult | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(
    Math.max(0, Number(quiz.duration_minutes) || 0) * 60
  );
  const startedAt = useRef(0);
  const finishStarted = useRef(false);
  const autoFinishAttempted = useRef(false);

  const finishQuiz = useCallback(async () => {
    if (finishStarted.current || submitted || !started) return;
    finishStarted.current = true;
    setSaving(true);
    setError("");
    setShowFinishConfirm(false);
    try {
      const elapsedSeconds = Math.min(
        (Number(quiz.duration_minutes) || 0) * 60,
        Math.max(0, Math.floor((Date.now() - startedAt.current) / 1000))
      );
      const completeAnswers = Object.fromEntries(
        questions.map((question) => [question.id, answers[question.id] ?? null])
      );
      if (previewOnly) {
        let correct = 0;
        let wrong = 0;
        let blank = 0;
        const questionResults: Record<string, QuestionResult> = {};

        for (const question of questions) {
          const correctOption = question.correct_option;
          if (!correctOption) {
            throw new Error("Önizleme soru paketinde cevap anahtarı eksik.");
          }

          const selectedOption = completeAnswers[question.id] as string | null;
          const questionOptions = options(question);
          const correctText = questionOptions.find((option) => option.key === correctOption)?.text ?? "";
          const selectedText = selectedOption
            ? questionOptions.find((option) => option.key === selectedOption)?.text ?? null
            : null;

          if (!selectedOption) blank += 1;
          else if (selectedOption === correctOption) correct += 1;
          else wrong += 1;

          questionResults[question.id] = {
            correctOption,
            selectedOption,
            correctText,
            selectedText,
            explanation: question.explanation,
            optionExplanations: question.option_explanations ?? question.optionExplanations ?? {},
            sourceTitle: question.source_title,
            sourceUrl: question.source_url,
            questionType: question.question_type,
            learningObjective: question.learning_objective
          };
        }

        setResult({
          correct,
          wrong,
          blank,
          net: correct - wrong / 4,
          saved: false,
          saveNotice: "Bu yayın öncesi önizlemede cevapların ve sonuçların öğrenci deneme geçmişine kaydedilmez.",
          questionResults
        });
      } else {
        const saved = await saveQuizAttempt(quiz.id, completeAnswers, elapsedSeconds);
        setResult(saved);
      }
      setSubmitted(true);
      if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen().catch(() => undefined);
      }
    } catch (err) {
      finishStarted.current = false;
      setError(err instanceof Error ? err.message : "Sonuç kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }, [answers, previewOnly, questions, quiz.duration_minutes, quiz.id, started, submitted]);

  useEffect(() => {
    document.body.classList.toggle("quiz-taking", started && !submitted);
    return () => document.body.classList.remove("quiz-taking");
  }, [started, submitted]);

  useEffect(() => {
    const syncFullscreenState = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", syncFullscreenState);
    syncFullscreenState();
    return () => document.removeEventListener("fullscreenchange", syncFullscreenState);
  }, []);

  function toggleFullscreen() {
    if (document.fullscreenElement && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => setFullscreenNotice("Tam ekrandan çıkış isteği tamamlanamadı."));
      return;
    }
    if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
      void document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {
        setFullscreenNotice("Tarayıcı tam ekran izni vermedi. Test normal görünümde devam ediyor.");
      });
    } else {
      setFullscreenNotice("Bu tarayıcı tam ekran modunu desteklemiyor. Test normal görünümde devam ediyor.");
    }
  }

  function startQuiz() {
    setFullscreenNotice("");
    // Fullscreen must be requested directly from the user's tap.
    if (document.fullscreenEnabled && document.documentElement.requestFullscreen) {
      try {
        void document.documentElement.requestFullscreen({ navigationUI: "hide" }).catch(() => {
          setFullscreenNotice("Tarayıcı tam ekran izni vermedi. Üstteki düğmeyle tekrar deneyebilirsin.");
        });
      } catch {
        setFullscreenNotice("Bu tarayıcı tam ekranı desteklemiyor; test normal görünümde başlayacak.");
      }
    } else {
      setFullscreenNotice("Bu tarayıcı tam ekranı desteklemiyor; test normal görünümde başlayacak.");
    }
    startedAt.current = Date.now();
    setStarted(true);
  }

  useEffect(() => {
    if (!started || submitted || saving || secondsLeft <= 0) return;
    const timer = window.setTimeout(
      () => setSecondsLeft((value) => Math.max(0, value - 1)),
      1000
    );
    return () => window.clearTimeout(timer);
  }, [started, secondsLeft, submitted, saving]);

  useEffect(() => {
    if (
      started &&
      secondsLeft === 0 &&
      !submitted &&
      !saving &&
      !autoFinishAttempted.current
    ) {
      autoFinishAttempted.current = true;
      void finishQuiz();
    }
  }, [started, secondsLeft, submitted, saving, finishQuiz]);

  const choose = useCallback((questionId: string, option: string) => {
    if (submitted || saving) return;
    setAnswers((previous) => ({ ...previous, [questionId]: option }));
  }, [saving, submitted]);

  useEffect(() => {
    if (!started || submitted || showFinishConfirm || questions.length === 0) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "")) {
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setCurrentIndex((index) => Math.max(0, index - 1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setCurrentIndex((index) => Math.min(questions.length - 1, index + 1));
      } else if (/^[a-e]$/i.test(event.key)) {
        event.preventDefault();
        const current = questions[currentIndex];
        if (current) choose(current.id, event.key.toUpperCase());
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [choose, currentIndex, questions, showFinishConfirm, started, submitted]);

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);
  const progressPercent = questions.length
    ? Math.round(((currentIndex + 1) / questions.length) * 100)
    : 0;
  const currentQuestion = questions[currentIndex];

  const options = (question: Question): Option[] => [
    { key: "A", text: question.option_a },
    { key: "B", text: question.option_b },
    { key: "C", text: question.option_c },
    { key: "D", text: question.option_d },
    { key: "E", text: question.option_e },
  ];

  if (submitted && result) {
    return (
      <section className="quiz-results mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-9">
        <div className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 shadow-sm dark:border-slate-700 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">
                <CheckCircle2 className="h-4 w-4" /> TEST TAMAMLANDI
              </span>
              <h1 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Sonuçların hazır</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{quiz.title}</p>
              <p className="mt-2 text-[10px] font-semibold leading-5 text-violet-700 dark:text-violet-300">{BRAND.name} · Özgün test içeriği</p>
            </div>
            <Link
              href={returnHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <ArrowLeft className="h-4 w-4" /> Testlere dön
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-emerald-200 bg-white/90 p-4 dark:border-emerald-400/20 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Doğru</p>
              <p className="mt-1 text-3xl font-black tabular-nums text-emerald-700 dark:text-emerald-300">{result.correct}</p>
            </div>
            <div className="rounded-2xl border border-rose-200 bg-white/90 p-4 dark:border-rose-400/20 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-rose-700 dark:text-rose-300">Yanlış</p>
              <p className="mt-1 text-3xl font-black tabular-nums text-rose-700 dark:text-rose-300">{result.wrong}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 dark:border-slate-700 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-300">Boş</p>
              <p className="mt-1 text-3xl font-black tabular-nums">{result.blank}</p>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-white/90 p-4 dark:border-violet-400/20 dark:bg-slate-900/80">
              <p className="text-xs font-bold text-violet-700 dark:text-violet-300">Net</p>
              <p className="mt-1 text-3xl font-black tabular-nums text-violet-700 dark:text-violet-300">{result.net.toFixed(2)}</p>
            </div>
          </div>

          {!result.saved && (
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
              {result.saveNotice ?? <>Sonucun hesaplandı. Kişisel test geçmişine kaydetmek için <Link className="font-bold underline" href="/giris">giriş yap</Link> veya <Link className="font-bold underline" href="/kayit">kayıt ol</Link>.</>}
            </p>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs font-black tracking-[.16em] text-violet-600 dark:text-violet-300">AYRINTILI İNCELEME</p>
            <h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">Sorular ve çözümleri</h2>
            <p className="mt-1 text-sm text-muted-foreground">Her soruda kendi cevabını, doğru seçeneği ve açıklamayı görebilirsin.</p>
          </div>

          {questions.map((question, index) => {
            const feedback = result.questionResults[question.id];
            if (!feedback) return null;
            const isCorrect = feedback.selectedOption === feedback.correctOption;
            const wasBlank = !feedback.selectedOption;
            const questionOptions = options(question);

            return (
              <details
                key={question.id}
                open={!isCorrect}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-sm font-black text-slate-700 dark:bg-slate-800 dark:text-slate-200">{index + 1}</span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-extrabold">Soru {index + 1}</span>
                      <span className="mt-1 block text-xs text-muted-foreground">{wasBlank ? "Boş bırakıldı" : isCorrect ? "Doğru cevapladın" : "Yanlış cevapladın"}</span>
                    </span>
                  </span>
                  <span className={"shrink-0 rounded-full px-3 py-1.5 text-xs font-extrabold " + (isCorrect ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : "bg-rose-100 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200")}>
                    {isCorrect ? "Doğru" : wasBlank ? "Boş" : "Yanlış"}
                  </span>
                </summary>

                <div className="border-t border-slate-100 px-4 py-5 dark:border-slate-800 sm:px-5">
                  <h3 className="text-base font-bold leading-7 sm:text-lg">{question.body}</h3>
                  {(feedback.questionType || feedback.learningObjective) && (
                    <div className="mt-3 rounded-xl border border-violet-100 bg-violet-50/70 p-4 dark:border-violet-400/15 dark:bg-violet-400/5">
                      {feedback.questionType && (
                        <p className="text-[11px] font-black uppercase tracking-[.12em] text-violet-700 dark:text-violet-200">
                          Soru becerisi: {questionTypeLabels[feedback.questionType] ?? "Edebiyat becerisi"}
                        </p>
                      )}
                      {feedback.learningObjective && (
                        <p className="mt-1 text-sm leading-6 text-slate-700 dark:text-slate-200">
                          <strong>Ölçülen kazanım:</strong> {feedback.learningObjective}
                        </p>
                      )}
                    </div>
                  )}
                  <div className="mt-4 space-y-2">
                    {questionOptions.map((option) => {
                      const correctOption = option.key === feedback.correctOption;
                      const selectedOption = option.key === feedback.selectedOption;
                      const stateClass = correctOption
                        ? "border-emerald-300 bg-emerald-50 text-emerald-950 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-100"
                        : selectedOption
                          ? "border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-400/30 dark:bg-rose-400/10 dark:text-rose-100"
                          : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300";
                      return (
                        <div key={option.key} className={"flex items-start gap-3 rounded-xl border p-3.5 text-sm leading-6 " + stateClass}>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-black/5 text-xs font-black dark:bg-white/10">{option.key}</span>
                          <span className="min-w-0 flex-1 pt-0.5">{option.text}</span>
                          {correctOption && <Check className="mt-1 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300" />}
                          {selectedOption && !correctOption && <X className="mt-1 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-300" />}
                        </div>
                      );
                    })}
                  </div>

                  {feedback.selectedOption && !isCorrect && (
                    <p className="mt-3 rounded-xl bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-900 dark:bg-rose-400/10 dark:text-rose-100">
                      <strong>Senin cevabın:</strong> {feedback.selectedOption}) {feedback.selectedText}
                    </p>
                  )}
                  <p className="mt-3 rounded-xl bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100">
                    <strong>Doğru cevap:</strong> {feedback.correctOption}) {feedback.correctText}
                  </p>

                  <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50/70 p-4 dark:border-sky-400/15 dark:bg-sky-400/5">
                    <p className="text-xs font-black tracking-[.12em] text-sky-800 dark:text-sky-200">ÇÖZÜM</p>
                    <p className="mt-2 text-sm leading-7 text-slate-700 dark:text-slate-200">{feedback.explanation}</p>
                  </div>

                  {Object.keys(feedback.optionExplanations ?? {}).length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-extrabold">Seçeneklerin açıklamaları</p>
                      {questionOptions.map((option) => (
                        <p key={option.key} className="text-sm leading-6 text-muted-foreground">
                          <strong className="text-foreground">{option.key})</strong> {feedback.optionExplanations?.[option.key] ?? "Bu seçenek için ayrıca açıklama girilmemiş."}
                        </p>
                      ))}
                    </div>
                  )}

                  {feedback.sourceUrl && (
                    <a
                      href={feedback.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex text-xs font-bold text-violet-700 underline underline-offset-4 dark:text-violet-300"
                    >
                      Kaynağı aç: {feedback.sourceTitle ?? "Kaynak bağlantısı"}
                    </a>
                  )}
                </div>
              </details>
            );
          })}
        </div>
      </section>
    );
  }

  if (questions.length === 0 || !currentQuestion) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
        Bu testte gösterilecek yayınlanmış soru bulunamadı. <Link href={returnHref} className="font-bold underline">Test listesine dön</Link>.
      </div>
    );
  }

  if (!started) {
    return (
      <div className="quiz-ready flex min-h-[100svh] flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <header className="border-b border-slate-200/80 bg-white/95 px-4 py-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
            <Link href={returnHref} className="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800">
              <ArrowLeft className="h-5 w-5" /> Testlere dön
            </Link>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-1 text-[10px] font-black tracking-[.12em] text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200">{BRAND.name}</span>
              <span className="text-xs font-black tracking-[.14em] text-violet-700 dark:text-violet-300">{subjectLabel}</span>
            </div>
          </div>
        </header>
        <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
          <section className="w-full max-w-2xl rounded-[2rem] border border-violet-100 bg-white p-6 shadow-[0_24px_80px_-42px_rgba(91,65,180,.35)] dark:border-slate-800 dark:bg-slate-900 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
              <BookOpen className="h-8 w-8" />
            </div>
            <div className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-black tracking-[.12em] text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-700 text-[9px] font-black text-white">NR</span>
              {BRAND.name} · ÖZGÜN TEST İÇERİĞİ
            </div>
            <p className="mt-3 text-center text-[10px] leading-5 text-slate-500 dark:text-slate-400">{BRAND.contentNotice}</p>
            {previewOnly && <p className="mt-3 text-center text-[10px] font-black tracking-[.12em] text-amber-700 dark:text-amber-300">YAYIN ÖNCESİ ÖNİZLEME · SONUÇLAR KAYDEDİLMEZ</p>}
            <p className="mt-6 text-center text-xs font-black tracking-[.18em] text-violet-600 dark:text-violet-300">SINAVA HAZIR MISIN?</p>
            <h1 className="mt-3 text-center text-2xl font-black tracking-tight sm:text-3xl">{quiz.title}</h1>
            {quiz.description && <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-7 text-slate-500 dark:text-slate-400">{quiz.description}</p>}
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-950">
                <p className="text-2xl font-black text-violet-700 dark:text-violet-300">{questions.length}</p>
                <p className="mt-1 text-xs font-bold text-slate-500">Soru</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-950">
                <p className="text-2xl font-black text-violet-700 dark:text-violet-300">{Number(quiz.duration_minutes) || 0} dk</p>
                <p className="mt-1 text-xs font-bold text-slate-500">Süre</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-slate-50 p-4 text-center dark:bg-slate-950 sm:col-span-1">
                <p className="text-2xl font-black text-violet-700 dark:text-violet-300">4 yanlış</p>
                <p className="mt-1 text-xs font-bold text-slate-500">1 doğruyu götürür</p>
              </div>
            </div>
            <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50/70 p-4 dark:border-sky-400/15 dark:bg-sky-400/5">
              <p className="text-sm font-extrabold text-slate-800 dark:text-slate-100">Başlamadan önce</p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <li>• Süre, yalnızca “Sınava başla” düğmesine bastığında başlayacak.</li>
                <li>• Sorular arasında ileri ve geri geçebilir, soru listesini kullanabilirsin.</li>
                <li>• Cevaplarını test bitene kadar değiştirebilirsin.</li>
                <li>• Test sonunda doğru, yanlış, boş ve net sonuçlarını göreceksin.</li>
              </ul>
            </div>
            <button
              type="button"
              onClick={startQuiz}
              className="mt-7 flex min-h-14 w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-violet-700 to-indigo-600 px-5 text-base font-black text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Play className="h-5 w-5 fill-current" /> Sınava başla
            </button>
            <p className="mt-3 text-center text-xs text-slate-400">Başlat düğmesine bastığında süre başlar ve destekleyen tarayıcılarda tam ekran açılır.</p>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="quiz-active min-h-[100svh] bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href={returnHref}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-violet-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="h-5 w-5" /> <span className="hidden xs:inline">Testlerden çık</span><span className="xs:hidden">Çık</span>
          </Link>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-sm font-black sm:text-base">{BRAND.name} · {subjectLabel}</p>
            <p className="truncate text-[11px] font-medium text-slate-500 dark:text-slate-400">{quiz.title}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? "Tam ekrandan çık" : "Tam ekrana geç"} title={isFullscreen ? "Tam ekrandan çık" : "Tam ekrana geç"} className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
            <div className={"flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-black tabular-nums " + (secondsLeft <= 60 ? "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-200" : "bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200")}>
              <Clock3 className="h-4 w-4" />
              <span role="timer" aria-live="polite">{formatTime(secondsLeft)}</span>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-4 pb-36 pt-5 sm:px-6 sm:pb-40 sm:pt-8">
        {fullscreenNotice && <p role="status" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">{fullscreenNotice}</p>}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-black tracking-[.14em] text-violet-600 dark:text-violet-300">SORU {String(currentIndex + 1).padStart(2, "0")} / {questions.length}</p>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">{answeredCount} soru yanıtlandı · {unansweredCount} boş</p>
            </div>
            <button
              type="button"
              onClick={() => setShowQuestionGrid((value) => !value)}
              aria-expanded={showQuestionGrid}
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-extrabold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10"
            >
              <Grid3X3 className="h-4 w-4" /> Soru listesi
            </button>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-blue-500 transition-all duration-300"
              style={{ width: progressPercent + "%" }}
            />
          </div>

          {showQuestionGrid && (
            <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                {questions.map((question, index) => {
                  const isCurrent = index === currentIndex;
                  const isAnswered = Boolean(answers[question.id]);
                  return (
                    <button
                      key={question.id}
                      type="button"
                      onClick={() => {
                        setCurrentIndex(index);
                        setShowQuestionGrid(false);
                      }}
                      aria-label={"Soru " + (index + 1) + (isAnswered ? ", yanıtlandı" : ", boş")}
                      aria-current={isCurrent ? "step" : undefined}
                      className={
                        "flex h-10 items-center justify-center rounded-xl border text-sm font-black transition " +
                        (isCurrent
                          ? "border-violet-600 bg-violet-600 text-white shadow-md shadow-violet-600/20"
                          : isAnswered
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200"
                            : "border-slate-200 bg-slate-50 text-slate-500 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-400")
                      }
                    >
                      {index + 1}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">Yeşil: yanıtlandı · Gri: boş · Mor: şu an açık olan soru</p>
            </div>
          )}
        </div>

        <section className="mt-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_16px_50px_-35px_rgba(15,23,42,.28)] dark:border-slate-800 dark:bg-slate-900 sm:mt-7 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="rounded-full bg-violet-100 px-3 py-1.5 text-xs font-black text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">SORU {currentIndex + 1}</span>
            <span className="text-xs font-semibold text-slate-400">Bir doğru cevap seç</span>
          </div>

          <h1 key={currentQuestion.id} aria-live="polite" className="text-lg font-extrabold leading-8 tracking-tight text-slate-900 dark:text-white sm:text-2xl sm:leading-9">
            {currentQuestion.body}
          </h1>
          <p className="mt-3 text-[10px] font-bold tracking-wide text-violet-700/75 dark:text-violet-300/75">© 2026 {BRAND.name} · Özgün test içeriği</p>

          <div className="mt-7 space-y-3">
            {options(currentQuestion).map((option) => {
              const selected = answers[currentQuestion.id] === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  aria-pressed={selected}
                  disabled={saving}
                  onClick={() => choose(currentQuestion.id, option.key)}
                  className={
                    "group flex min-h-[62px] w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm leading-6 transition-all sm:min-h-[68px] sm:px-5 sm:text-base " +
                    (selected
                      ? "border-violet-500 bg-violet-50 text-violet-950 shadow-[0_0_0_3px_rgba(139,92,246,.10)] dark:border-violet-400 dark:bg-violet-400/10 dark:text-violet-100"
                      : "border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50/50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-violet-400/50 dark:hover:bg-violet-400/5")
                  }
                >
                  <span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-black transition " + (selected ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 group-hover:bg-violet-100 group-hover:text-violet-700 dark:bg-slate-800 dark:text-slate-300")}>
                    {option.key}
                  </span>
                  <span className="min-w-0 flex-1 font-medium">{option.text}</span>
                  {selected && <CheckCircle2 className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300" />}
                </button>
              );
            })}
          </div>

          {answers[currentQuestion.id] && (
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Cevabın kaydedildi. İstersen değiştirebilirsin.
            </p>
          )}
        </section>

        {error && (
          <div role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-900 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-100">
            Test tamamlanamadı: {error} Lütfen yeniden dene.
          </div>
        )}

        <p className="mt-5 text-center text-xs font-medium text-slate-400">
          Klavye kısayolları: A–E ile cevapla, ← → ile sorular arasında geç.
        </p>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pt-3 shadow-[0_-12px_36px_-24px_rgba(15,23,42,.35)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95" style={{ paddingBottom: "max(.75rem, env(safe-area-inset-bottom))" }}>
        <div className="mx-auto flex max-w-5xl items-center gap-3">
          <button
            type="button"
            disabled={currentIndex === 0 || saving}
            onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-extrabold text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4" /> Önceki
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              disabled={saving}
              onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))}
              className="inline-flex min-h-12 flex-[1.25] items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-violet-700/20 transition hover:bg-violet-800 disabled:opacity-50"
            >
              Sonraki <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={() => setShowFinishConfirm(true)}
              className="inline-flex min-h-12 flex-[1.25] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:opacity-50"
            >
              <Flag className="h-4 w-4" /> Testi bitir
            </button>
          )}
        </div>
        {currentIndex < questions.length - 1 && (
          <button
            type="button"
            onClick={() => setShowFinishConfirm(true)}
            className="mx-auto mt-2 flex min-h-8 items-center justify-center gap-1 text-xs font-bold text-slate-500 hover:text-violet-700 dark:text-slate-400 dark:hover:text-violet-300"
          >
            Testi bitir <ArrowRight className="h-3 w-3" />
          </button>
        )}
      </div>

      {showFinishConfirm && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/55 p-3 backdrop-blur-sm sm:items-center sm:p-5">
          <button
            type="button"
            aria-label="Onayı kapat"
            onClick={() => setShowFinishConfirm(false)}
            className="absolute inset-0 h-full w-full cursor-default"
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="finish-quiz-title"
            className="relative z-10 w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-black tracking-[.15em] text-violet-600 dark:text-violet-300">TESTİ TAMAMLA</p>
                <h2 id="finish-quiz-title" className="mt-2 text-xl font-black">Testi bitirmek istiyor musun?</h2>
              </div>
              <button type="button" aria-label="Kapat" onClick={() => setShowFinishConfirm(false)} className="rounded-full p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-400/10">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">Yanıtlanan</p>
                <p className="mt-1 text-2xl font-black text-emerald-800 dark:text-emerald-200">{answeredCount}</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-3 dark:bg-amber-400/10">
                <p className="text-xs font-bold text-amber-700 dark:text-amber-300">Boş bırakılan</p>
                <p className="mt-1 text-2xl font-black text-amber-800 dark:text-amber-200">{unansweredCount}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Testi bitirdiğinde cevaplarını değiştiremezsin. Sonuçların ve soru çözümlerin açılacak.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => setShowFinishConfirm(false)}
                className="min-h-12 flex-1 rounded-xl border border-slate-200 px-3 text-sm font-extrabold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Devam et
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void finishQuiz()}
                className="min-h-12 flex-1 rounded-xl bg-violet-700 px-3 text-sm font-extrabold text-white hover:bg-violet-800 disabled:opacity-50"
              >
                {saving ? "Hesaplanıyor..." : "Evet, bitir"}
              </button>
            </div>
          </section>
        </div>
      )}

      {saving && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
          <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 text-sm font-extrabold text-slate-800 shadow-2xl dark:bg-slate-900 dark:text-white">
            <RotateCcw className="h-5 w-5 animate-spin text-violet-600" /> Sonuçların hesaplanıyor...
          </div>
        </div>
      )}
    </div>
  );
}
