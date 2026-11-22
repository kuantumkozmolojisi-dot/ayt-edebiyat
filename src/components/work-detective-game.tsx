"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, BadgeCheck, BookOpen, BrainCircuit, CheckCircle2, ChevronRight,
  Eye, EyeOff, FileSearch, Fingerprint, Lightbulb, Loader2, LockKeyhole,
  RefreshCw, Search, ShieldCheck, Sparkles, Target, Trophy
} from "lucide-react";
import { saveAuthorWorkGame } from "@/app/oyunlar/yazar-eser/actions";

type Work = {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  genre: string;
  publishYear: number;
  summary: string;
  periodName: string;
};

type AuthorChoice = { id: string; name: string };
type Clue = { label: string; value: string };
type Question = {
  target: Work;
  clues: Clue[];
  options: AuthorChoice[];
};

type Props = {
  works: Work[];
  isAuthenticated: boolean;
  initialBestScore: number;
  initialTotalGames: number;
};

type GamePhase = "intro" | "playing" | "review" | "finished";

const STORAGE_KEY = "ayt-edebiyat-eser-dedektifi-v2";
const TOTAL_CASES = 10;
const OPTION_LABELS = ["A", "B", "C", "D"];

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function cleanSummary(summary: string, forbidden: string[]) {
  if (!summary || /kontrol edilmeli|doğrulanmalı|teyit edilmeli|kaynak bekliyor|belirsiz/i.test(summary)) {
    return "";
  }

  let text = summary.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
  for (const phrase of [...forbidden].filter(Boolean).sort((a, b) => b.length - a.length)) {
    text = text.replace(new RegExp(escapeRegExp(phrase), "giu"), " ");
  }
  text = text.replace(/\s+/g, " ").replace(/\s+([,.;:!?])/g, "$1").replace(/^[\s,.;:–-]+|[\s,.;:–-]+$/g, "");
  return text.length >= 42 ? text : "";
}

function makeQuestions(works: Work[]): Question[] {
  const valid = works.filter((work) =>
    work.id && work.authorId && work.authorName && work.genre &&
    work.periodName && work.publishYear && Number.isFinite(work.publishYear) &&
    cleanSummary(work.summary, [work.title, work.authorName])
  );
  const authorMap = new Map<string, { author: AuthorChoice; period: string; genres: Set<string> }>();

  for (const work of works) {
    if (!work.authorId || !work.authorName) continue;
    const current = authorMap.get(work.authorId) ?? {
      author: { id: work.authorId, name: work.authorName },
      period: work.periodName,
      genres: new Set<string>()
    };
    if (work.genre) current.genres.add(work.genre.toLocaleLowerCase("tr-TR"));
    if (!current.period && work.periodName) current.period = work.periodName;
    authorMap.set(work.authorId, current);
  }

  const uniqueTargets = new Map<string, Work>();
  for (const work of shuffle(valid)) {
    if (!uniqueTargets.has(work.authorId)) uniqueTargets.set(work.authorId, work);
  }

  const selectedTargets = Array.from(uniqueTargets.values()).slice(0, 80);
  if (selectedTargets.length < TOTAL_CASES) return [];

  const questions: Question[] = [];
  const usedAuthors = new Set<string>();
  const usedWorkIds = new Set<string>();

  for (const target of shuffle(selectedTargets)) {
    if (questions.length === TOTAL_CASES) break;
    if (usedAuthors.has(target.authorId) || usedWorkIds.has(target.id)) continue;

    const targetGenre = target.genre.toLocaleLowerCase("tr-TR");
    const otherAuthors = Array.from(authorMap.values()).filter((candidate) => candidate.author.id !== target.authorId);
    const samePeriodAndGenre = shuffle(otherAuthors.filter((candidate) =>
      candidate.period === target.periodName && candidate.genres.has(targetGenre)
    ));
    const samePeriod = shuffle(otherAuthors.filter((candidate) =>
      candidate.period === target.periodName && !samePeriodAndGenre.some((same) => same.author.id === candidate.author.id)
    ));
    const remaining = shuffle(otherAuthors.filter((candidate) =>
      candidate.period !== target.periodName &&
      !samePeriodAndGenre.some((same) => same.author.id === candidate.author.id) &&
      !samePeriod.some((same) => same.author.id === candidate.author.id)
    ));

    const distractors = [...samePeriodAndGenre, ...samePeriod, ...remaining].slice(0, 3);
    if (distractors.length !== 3) continue;

    const clues: Clue[] = [
      { label: "Eser türü", value: target.genre },
      { label: "Edebî dönem", value: target.periodName },
      { label: "Yayın yılı kaydı", value: String(target.publishYear) },
      { label: "Konu dosyası", value: cleanSummary(target.summary, [target.title, target.authorName]) }
    ];

    questions.push({
      target,
      clues,
      options: shuffle([
        { id: target.authorId, name: target.authorName },
        ...distractors.map((item) => item.author)
      ])
    });
    usedAuthors.add(target.authorId);
    usedWorkIds.add(target.id);
  }

  return questions.length === TOTAL_CASES ? questions : [];
}

function rankFor(avgClues: number, accuracy: number) {
  if (accuracy >= 90 && avgClues <= 1.75) return "Başdedektif";
  if (accuracy >= 70 && avgClues <= 2.5) return "Usta Dedektif";
  if (accuracy >= 60) return "Edebiyat Araştırmacısı";
  return "Dosya Çözücüsü";
}

export function WorkDetectiveGame({
  works,
  isAuthenticated,
  initialBestScore,
  initialTotalGames
}: Props) {
  const [phase, setPhase] = useState<GamePhase>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [visibleClues, setVisibleClues] = useState(1);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalCluesOpened, setTotalCluesOpened] = useState(0);
  const [bestScore, setBestScore] = useState(initialBestScore);
  const [totalGames, setTotalGames] = useState(initialTotalGames);
  const [selected, setSelected] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [startError, setStartError] = useState("");
  const [savedToAccount, setSavedToAccount] = useState(false);
  const [filterPeriod, setFilterPeriod] = useState("all");
  const [isNewRecord, setIsNewRecord] = useState(false);

  useEffect(() => {
    if (isAuthenticated) return;
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
      setBestScore(Number(saved.bestScore) || 0);
      setTotalGames(Number(saved.totalGames) || 0);
    } catch {
      // A damaged local record must never prevent playing.
    }
  }, [isAuthenticated]);

  const periods = useMemo(() =>
    Array.from(new Set(works.map((work) => work.periodName).filter(Boolean))).sort((a, b) => a.localeCompare(b, "tr")),
  [works]);

  const eligibleAuthorsByPeriod = useMemo(() => {
    const authorsByPeriod = new Map<string, Set<string>>();
    for (const work of works) {
      if (!work.genre || !work.periodName || !work.publishYear ||
          !cleanSummary(work.summary, [work.title, work.authorName])) continue;
      const authors = authorsByPeriod.get(work.periodName) ?? new Set<string>();
      authors.add(work.authorId);
      authorsByPeriod.set(work.periodName, authors);
    }
    return new Map(Array.from(authorsByPeriod.entries()).map(([period, authors]) => [period, authors.size]));
  }, [works]);

  const question = questions[current];
  const correctAuthor = question?.target.authorName ?? "";
  const isCorrect = Boolean(question && selected === question.target.authorId);
  const answered = selected !== null;
  const progress = questions.length ? ((current + (answered ? 1 : 0)) / questions.length) * 100 : 0;
  const remainingClues = question ? question.clues.length - visibleClues : 0;
  const averageClues = totalCluesOpened / Math.max(1, TOTAL_CASES);
  const accuracy = Math.round((correctCount / TOTAL_CASES) * 100);
  const finalRank = rankFor(averageClues, accuracy);

  function startGame() {
    const pool = filterPeriod === "all" ? works : works.filter((work) => work.periodName === filterPeriod);
    const nextQuestions = makeQuestions(pool);
    if (nextQuestions.length !== TOTAL_CASES) {
      setStartError("Bu filtrede 10 farklı yazar için yeterli ve güvenilir ipucu dosyası yok. Tüm dönemleri seçerek yeniden dene.");
      return;
    }

    setQuestions(nextQuestions);
    setCurrent(0);
    setVisibleClues(1);
    setScore(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setTotalCluesOpened(1);
    setSelected(null);
    setAnswers({});
    setSaveError("");
    setStartError("");
    setSavedToAccount(false);
    setIsNewRecord(false);
    setPhase("playing");
  }

  function revealClue() {
    if (!question || answered || visibleClues >= question.clues.length) return;
    setVisibleClues((value) => value + 1);
    setTotalCluesOpened((value) => value + 1);
  }

  function choose(authorId: string) {
    if (!question || answered || saving) return;
    setSelected(authorId);
    const selectedAuthorName = question.options.find((option) => option.id === authorId)?.name ?? "";
    setAnswers((previous) => ({ ...previous, [current]: selectedAuthorName }));

    if (authorId === question.target.authorId) {
      const nextStreak = streak + 1;
      setCorrectCount((value) => value + 1);
      setStreak(nextStreak);
      setBestStreak((value) => Math.max(value, nextStreak));
      setScore((value) => value + 10 + (nextStreak % 3 === 0 ? 5 : 0));
    } else {
      setStreak(0);
    }
    setPhase("review");
  }

  async function nextCase() {
    if (current + 1 < questions.length) {
      setCurrent((value) => value + 1);
      setTotalCluesOpened((value) => value + 1);
      setVisibleClues(1);
      setSelected(null);
      setPhase("playing");
      return;
    }

    setSaving(true);
    setSaveError("");
    try {
      const submitted = questions.map((item, index) => ({
        workId: item.target.id,
        selectedAuthor: answers[index] ?? ""
      }));
      const result = await saveAuthorWorkGame(submitted);
      if (result.saved) {
        setScore(result.score);
        setIsNewRecord(result.score > bestScore);
        setBestScore(result.bestScore);
        setTotalGames(result.totalGames);
        setSavedToAccount(true);
      } else {
        const nextBest = Math.max(bestScore, score);
        const nextGames = totalGames + 1;
        setIsNewRecord(score > bestScore);
        setBestScore(nextBest);
        setTotalGames(nextGames);
        try {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ bestScore: nextBest, totalGames: nextGames }));
        } catch {
          // The run result remains visible when browser storage is disabled.
        }
      }
      setPhase("finished");
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Puan kaydedilemedi. Tekrar deneyebilirsin.");
    } finally {
      setSaving(false);
    }
  }

  if (works.length < 20) {
    return (
      <div className="rounded-3xl border border-dashed bg-card p-6 text-center">
        <BookOpen className="mx-auto h-8 w-8 text-violet-500" />
        <p className="mt-3 font-bold">Eser arşivi henüz yeterli değil.</p>
        <p className="mt-1 text-sm text-muted-foreground">Yeni ve kontrol edilmiş eser kayıtları eklendikçe oyun genişleyecek.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[2rem] border border-indigo-900/10 bg-[#10152b] p-5 text-white shadow-[0_24px_70px_-38px_rgba(30,41,99,.55)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full border border-cyan-300/10 shadow-[0_0_0_24px_rgba(34,211,238,.025),0_0_0_52px_rgba(139,92,246,.025)]" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-200/15 bg-cyan-300/10 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-cyan-100">
              <Fingerprint className="h-3.5 w-3.5" /> İPUCUNU ÇÖZ · YAZARI BUL
            </span>
            <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">Eser Dedektifi</h1>
            <p className="mt-2 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              Eserin adını görmeden dosyayı incele. Tür, dönem, yayın yılı ve konu ipuçlarını birleştirerek doğru yazarı bul.
            </p>
          </div>
          <div className="min-w-[116px] rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">En iyi puanın</p>
            <p className="mt-1 text-3xl font-black tabular-nums">{bestScore}</p>
          </div>
        </div>
        <div className="relative mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4">
            <p className="text-[10px] font-semibold text-slate-400">Dosya</p>
            <p className="mt-1 text-xl font-black tabular-nums">{phase === "intro" ? "10" : Math.min(current + (answered ? 1 : 0), TOTAL_CASES) + "/10"}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4">
            <p className="text-[10px] font-semibold text-slate-400">Doğru</p>
            <p className="mt-1 text-xl font-black tabular-nums">{correctCount}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[.06] p-3 sm:p-4">
            <p className="text-[10px] font-semibold text-slate-400">Puan</p>
            <p className="mt-1 text-xl font-black tabular-nums">{score}</p>
          </div>
        </div>
        {phase !== "intro" && (
          <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-300 transition-all duration-500" style={{ width: progress + "%" }} />
          </div>
        )}
      </section>

      {phase === "intro" && (
        <div className="grid gap-5 lg:grid-cols-[1fr_330px]">
          <section className="rounded-3xl border bg-card p-5 shadow-sm sm:p-7">
            <div className="flex items-start gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><FileSearch className="h-6 w-6" /></span>
              <div><p className="text-xs font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">Yeni vaka dosyası</p><h2 className="mt-1 text-xl font-extrabold">10 eserin izini sür</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">Her dosyada doğru yazarı bulmak için elindeki kanıtları sırayla aç.</p></div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border bg-muted/30 p-4">
                <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/10 dark:text-cyan-200"><Search className="h-4 w-4" /></span>
                <h3 className="mt-3 font-extrabold">İpucu dosyası</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">Tür, dönem, yayın yılı ve eser özeti tek tek açılır. Başlığı önceden görmezsin.</p>
              </div>
              <div className="rounded-2xl border bg-muted/30 p-4">
                <span className="flex size-9 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Lightbulb className="h-4 w-4" /></span>
                <h3 className="mt-3 font-extrabold">İpucunu yönet</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">İlk kanıtla tahmin et veya emin değilsen yeni ipucu aç. Kaç ipucu kullandığın sonuçta görünür.</p>
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="detective-period" className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-muted-foreground">Dosya havuzu</label>
              <select id="detective-period" value={filterPeriod} onChange={(event) => setFilterPeriod(event.target.value)} className="h-12 w-full rounded-xl border bg-background px-3 text-sm font-semibold">
                <option value="all">Tüm dönemler · Karışık dosya</option>
                {periods.map((period) => {
                  const eligibleAuthors = eligibleAuthorsByPeriod.get(period) ?? 0;
                  return <option key={period} value={period} disabled={eligibleAuthors < TOTAL_CASES}>{period}{eligibleAuthors < TOTAL_CASES ? " · yeterli ipucu yok" : ""}</option>;
                })}
              </select>
            </div>
            {startError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{startError}</p>}
            {!isAuthenticated && <p className="mt-4 text-xs leading-5 text-amber-700 dark:text-amber-300">Misafir olarak oynadığında rekorun bu cihazda saklanır. Hesabınla giriş yaparsan oyun puanların hesabına kaydedilir.</p>}
            <button type="button" onClick={startGame} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:bg-violet-800">
              Dosyaları aç <ArrowRight className="h-4 w-4" />
            </button>
          </section>

          <aside className="space-y-4">
            <section className="rounded-3xl border bg-card p-5">
              <p className="text-xs font-black uppercase tracking-[.15em] text-violet-700 dark:text-violet-300">Nasıl puan kazanılır?</p>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Doğru cevap</span><strong>+10 puan</strong></div>
                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Her 3 doğru seri</span><strong>+5 bonus</strong></div>
                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2"><span>Yanlış cevap</span><strong>0 puan</strong></div>
              </div>
              <p className="mt-3 text-xs leading-5 text-muted-foreground">İpucu verimliliği ayrıca ölçülür. En az ipucuyla dosyayı çözmek dedektif rütbeni yükseltir.</p>
            </section>
            <section className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-5 dark:border-emerald-400/15 dark:bg-emerald-400/5">
              <div className="flex items-center gap-2 text-emerald-950 dark:text-emerald-100"><ShieldCheck className="h-5 w-5" /><h3 className="font-extrabold">Kontrollü ipuçları</h3></div>
              <p className="mt-2 text-sm leading-6 text-emerald-950 dark:text-emerald-100">Yalnızca yayımlanmış, inceleme beklemeyen ve yeterli eser bilgisi bulunan kayıtlar seçilir. Kontrol notu taşıyan kısa özetler oyun havuzuna alınmaz.</p>
            </section>
          </aside>
        </div>
      )}

      {phase === "playing" && question && (
        <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/30 p-4 sm:p-5">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">GİZLİ ESER DOSYASI</p>
              <h2 className="mt-1 text-lg font-extrabold">Bu eserin yazarı kim?</h2>
            </div>
            <span className="rounded-full border bg-background px-3 py-1.5 text-xs font-bold text-muted-foreground">Dosya {String(current + 1).padStart(2, "0")} / {TOTAL_CASES}</span>
          </div>

          <div className="grid gap-5 p-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_310px]">
            <div className="space-y-4">
              <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-4 dark:border-violet-400/15 dark:from-violet-400/10 dark:to-slate-900 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold text-violet-800 dark:text-violet-200"><LockKeyhole className="h-4 w-4" /> ESER ADI GİZLİ</span>
                  <span className="text-[10px] font-bold text-muted-foreground">{visibleClues} / {question.clues.length} ipucu açık</span>
                </div>
                <div className="mt-4 space-y-3">
                  {question.clues.slice(0, visibleClues).map((clue, index) => (
                    <div key={clue.label} className="flex gap-3 rounded-xl border border-white/80 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-950/60">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-black text-violet-800 dark:bg-violet-400/15 dark:text-violet-100">{String(index + 1).padStart(2, "0")}</span>
                      <div className="min-w-0"><p className="text-[10px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">{clue.label}</p><p className="mt-1 text-sm font-semibold leading-6 text-slate-800 dark:text-slate-100">{clue.value}</p></div>
                    </div>
                  ))}
                  {question.clues.slice(visibleClues).map((clue, index) => (
                    <div key={clue.label} className="flex items-center gap-3 rounded-xl border border-dashed bg-background/60 p-3 text-muted-foreground">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold"><LockKeyhole className="h-3.5 w-3.5" /></span>
                      <div className="min-w-0 flex-1"><p className="text-[10px] font-extrabold uppercase tracking-wider">Kilitli ipucu {visibleClues + index + 1}</p><p className="mt-1 text-xs">Yeni kanıt açılmayı bekliyor.</p></div>
                      <EyeOff className="h-4 w-4 shrink-0" />
                    </div>
                  ))}
                </div>
                {remainingClues > 0 && (
                  <button type="button" onClick={revealClue} className="mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-violet-300 bg-white px-4 text-sm font-extrabold text-violet-800 transition hover:bg-violet-50 dark:border-violet-400/25 dark:bg-slate-900 dark:text-violet-200 dark:hover:bg-violet-400/10">
                    <Eye className="h-4 w-4" /> Yeni ipucu aç <span className="text-xs font-semibold opacity-60">({remainingClues} kaldı)</span>
                  </button>
                )}
              </div>
              <div>
                <div className="mb-3 flex items-center justify-between gap-2"><h3 className="text-sm font-extrabold">Şüpheli yazarlar</h3><span className="text-xs text-muted-foreground">Birini seç</span></div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {question.options.map((option, index) => {
                    const isChosen = selected === option.id;
                    const style = isChosen
                      ? "border-violet-500 bg-violet-50 text-violet-950 ring-2 ring-violet-100 dark:bg-violet-400/10 dark:text-violet-100 dark:ring-violet-400/10"
                      : "border-border bg-card hover:border-violet-300 hover:bg-violet-50/50 dark:hover:bg-violet-400/5";
                    return (
                      <button key={option.id} type="button" disabled={answered || saving} aria-pressed={isChosen} onClick={() => choose(option.id)} className={"flex min-h-[60px] items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition " + style}>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-black text-muted-foreground">{OPTION_LABELS[index]}</span>
                        <span className="leading-5">{option.name}</span>
                        <ChevronRight className="ml-auto h-4 w-4 shrink-0 opacity-35" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border bg-muted/30 p-4">
                <div className="flex items-center gap-2"><Target className="h-4 w-4 text-violet-600" /><h3 className="text-sm font-extrabold">Dedektif notu</h3></div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Dönem ve türü birlikte değerlendir. Yayın yılı tek başına yeterli olmayabilir; konu ipucunu açmadan önce seçenekleri karşılaştır.</p>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <div className="flex items-center justify-between"><span className="text-xs font-bold text-muted-foreground">Güncel skor</span><Trophy className="h-4 w-4 text-amber-500" /></div>
                <p className="mt-2 text-3xl font-black tabular-nums">{score}</p>
                <p className="mt-1 text-xs text-muted-foreground">{correctCount} doğru · {streak} doğru seri</p>
              </div>
              <div className="rounded-2xl border bg-card p-4">
                <p className="text-xs font-bold text-muted-foreground">İpucu yönetimi</p>
                <p className="mt-2 text-sm font-semibold">{remainingClues === 0 ? "Tüm kanıtlar açık." : remainingClues + " yeni kanıt açabilirsin."}</p>
                <div className="mt-3 flex gap-1.5">{question.clues.map((clue, index) => <span key={clue.label} className={"h-2 flex-1 rounded-full " + (index < visibleClues ? "bg-violet-600" : "bg-muted")} />)}</div>
                <p className="mt-2 text-[10px] leading-5 text-muted-foreground">Yanlış cevapta seri sıfırlanır. Üç doğru cevabın ardından +5 seri bonusu kazanırsın.</p>
              </div>
            </aside>
          </div>
        </section>
      )}

      {phase === "review" && question && selected && (
        <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div className={"p-5 sm:p-7 " + (isCorrect ? "bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-400/10 dark:to-slate-900" : "bg-gradient-to-br from-rose-50 to-white dark:from-rose-400/10 dark:to-slate-900")}>
            <div className="flex items-center gap-3">
              <span className={"flex size-12 items-center justify-center rounded-2xl " + (isCorrect ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200" : "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-200")}>{isCorrect ? <CheckCircle2 className="h-6 w-6" /> : <FileSearch className="h-6 w-6" />}</span>
              <div><p className="text-xs font-black uppercase tracking-wider text-muted-foreground">Dosya sonucu</p><h2 className="text-xl font-extrabold">{isCorrect ? "Doğru yazarı buldun!" : "Dosyanın çözümü ortaya çıktı."}</h2></div>
            </div>
            <p className="mt-4 text-base font-bold leading-7">{question.target.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">Yazar: <strong className="text-foreground">{correctAuthor}</strong> · {question.target.genre} · {question.target.periodName}</p>
            {!isCorrect && <p className="mt-3 text-sm leading-6 text-rose-800 dark:text-rose-200">Senin seçimin: {question.options.find((option) => option.id === selected)?.name}. Bu eser {correctAuthor} tarafından yazılmıştır.</p>}
            {isCorrect && <p className="mt-3 text-sm font-semibold text-emerald-800 dark:text-emerald-200">+10 puan{streak > 0 && streak % 3 === 0 ? " · +5 seri bonusu" : ""}</p>}
          </div>
          <div className="space-y-4 p-5 sm:p-7">
            <div className="rounded-2xl border bg-muted/30 p-4">
              <p className="text-[10px] font-black uppercase tracking-wider text-violet-700 dark:text-violet-300">Eserin konu bilgisi</p>
              <p className="mt-2 text-sm leading-7">{cleanSummary(question.target.summary, [question.target.title, question.target.authorName])}</p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
              <span>Bu dosyayı {visibleClues} / {question.clues.length} ipucuyla çözdün.</span>
              <span>{correctCount}/{current + 1} doğru</span>
            </div>
            <button type="button" onClick={() => void nextCase()} disabled={saving} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white transition hover:bg-violet-800 disabled:opacity-60">
              {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Sonuç kaydediliyor...</> : current + 1 === TOTAL_CASES ? "Dosya raporunu tamamla" : "Sonraki dosyaya geç"} <ArrowRight className="h-4 w-4" />
            </button>
            {saveError && <p role="alert" className="text-sm text-rose-700 dark:text-rose-300">{saveError}</p>}
          </div>
        </section>
      )}

      {phase === "finished" && (
        <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
          <div className="bg-gradient-to-br from-[#171338] via-[#30256B] to-[#07566A] p-6 text-center text-white sm:p-9">
            <span className="mx-auto flex size-16 items-center justify-center rounded-3xl border border-white/10 bg-white/10"><Trophy className="h-8 w-8 text-amber-300" /></span>
            <p className="mt-4 text-xs font-black uppercase tracking-[.18em] text-cyan-100">10 dosyalık çalışma tamamlandı</p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">{finalRank}</h2>
            <p className="mt-2 text-sm text-indigo-100">Edebiyat dosyalarını çözme raporun hazır.</p>
            <p className="mt-5 text-5xl font-black tabular-nums">{score}<span className="ml-2 text-sm font-bold text-indigo-100">puan</span></p>
          </div>
          <div className="grid gap-3 p-5 sm:grid-cols-4 sm:p-7">
            <div className="rounded-2xl border bg-muted/30 p-4"><p className="text-xs text-muted-foreground">Doğru dosya</p><p className="mt-1 text-2xl font-black">{correctCount}/10</p></div>
            <div className="rounded-2xl border bg-muted/30 p-4"><p className="text-xs text-muted-foreground">Başarı oranı</p><p className="mt-1 text-2xl font-black">{accuracy}%</p></div>
            <div className="rounded-2xl border bg-muted/30 p-4"><p className="text-xs text-muted-foreground">Ortalama ipucu</p><p className="mt-1 text-2xl font-black">{(totalCluesOpened / 10).toFixed(1)}</p></div>
            <div className="rounded-2xl border bg-muted/30 p-4"><p className="text-xs text-muted-foreground">En uzun seri</p><p className="mt-1 text-2xl font-black">{bestStreak}</p></div>
          </div>
          <div className="space-y-3 px-5 pb-6 sm:px-7">
            <p className="text-sm text-muted-foreground">{savedToAccount ? "Puanın hesabına kaydedildi." : isAuthenticated ? "Bu tur kaydedilemedi; yeniden deneyebilirsin." : "Rekorun bu cihazın tarayıcısında saklandı."}</p>
            {isNewRecord && <p className="flex items-center gap-2 text-sm font-bold text-amber-700 dark:text-amber-300"><BadgeCheck className="h-4 w-4" /> Yeni cihaz rekoru!</p>}
            <button type="button" onClick={startGame} className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white transition hover:bg-violet-800"><RefreshCw className="h-4 w-4" /> Yeni vaka seti oluştur</button>
          </div>
        </section>
      )}
    </div>
  );
}
