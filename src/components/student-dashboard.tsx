"use client";

import Link from "next/link";
import {
  ArrowRight, BarChart3, BookOpen, Bookmark, CheckCircle2,
  Flame, Gamepad2, NotebookPen, Play, Settings2, Sparkles,
  Target, TrendingUp, XCircle
} from "lucide-react";

type ActivityDay = { date: string; questions: number; active: boolean };
type TopicItem = {
  id: string;
  title: string;
  slug: string;
  periodName: string | null;
  status: string | null;
  lastViewedAt: string | null;
};
type WeakTopic = { title: string; slug: string; accuracy: number; total: number; correct: number };
type AttemptItem = {
  id: string;
  title: string;
  slug: string | null;
  net: number;
  correct: number;
  wrong: number;
  blank: number;
  finishedAt: string | null;
  durationSeconds: number;
};
type GameItem = { id: string; score: number; correct: number; total: number; bonus: number; createdAt: string };

export type StudentDashboardProps = {
  displayName: string;
  emailConfirmed: boolean;
  attemptCount: number;
  attempts: AttemptItem[];
  correct: number;
  wrong: number;
  blank: number;
  questionTotal: number;
  averageNet: number;
  accuracy: number;
  durationSeconds: number;
  completedTopics: number;
  totalTopics: number;
  topics: TopicItem[];
  nextTopic: TopicItem | null;
  weakTopics: WeakTopic[];
  wrongAnswerCount: number;
  favoriteCount: number;
  gameCount: number;
  bestGameScore: number;
  recentGames: GameItem[];
  currentStreak: number;
  activeDays84: number;
  weekActiveDays: number;
  weekQuestionCount: number;
  week: ActivityDay[];
  heatmap: ActivityDay[];
};

function dateLabel(value: string | null, withTime = false) {
  if (!value) return "Tarih kaydı yok";
  return new Date(value).toLocaleString("tr-TR", {
    timeZone: "Europe/Istanbul",
    day: "numeric",
    month: "short",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {})
  });
}

function durationLabel(seconds: number) {
  if (seconds <= 0) return "—";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return minutes + " dk";
  return Math.floor(minutes / 60) + " sa " + (minutes % 60) + " dk";
}

function MetricCard({
  label,
  value,
  detail,
  icon,
  tone
}: {
  label: string;
  value: string;
  detail: string;
  icon: React.ReactNode;
  tone: "violet" | "blue" | "green" | "amber";
}) {
  const tones = {
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200",
    blue: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200",
    green: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200"
  };
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.03] dark:border-slate-800 dark:bg-slate-900 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</p>
          <p className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">{value}</p>
          <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">{detail}</p>
        </div>
        <span className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl " + tones[tone]}>{icon}</span>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  href,
  action
}: {
  eyebrow: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <p className="text-[10px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300">{eyebrow}</p>
        <h2 className="mt-1 text-lg font-black tracking-tight text-slate-950 dark:text-white sm:text-xl">{title}</h2>
      </div>
      {href && action && (
        <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-violet-700 hover:underline dark:text-violet-300">
          {action}<ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

export function StudentDashboard(props: StudentDashboardProps) {
  const {
    displayName, emailConfirmed, attemptCount, attempts,
    correct, wrong, blank, questionTotal, averageNet, accuracy,
    durationSeconds, completedTopics, totalTopics, topics, nextTopic,
    weakTopics, wrongAnswerCount, favoriteCount, gameCount, bestGameScore,
    recentGames, currentStreak, activeDays84, weekActiveDays,
    weekQuestionCount, week, heatmap
  } = props;
  const firstName = displayName.trim().split(/\s+/)[0] || "Öğrenci";
  const initial = firstName.slice(0, 1).toLocaleUpperCase("tr-TR");
  const topicPercent = totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0;
  const maxWeekQuestions = Math.max(1, ...week.map((day) => day.questions));

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8 sm:space-y-8">
      <section className="relative isolate overflow-hidden rounded-[1.8rem] border border-violet-200/70 bg-gradient-to-br from-[#faf8ff] via-white to-[#edf7ff] p-5 shadow-[0_22px_60px_-42px_rgba(91,65,180,.42)] dark:border-slate-700 dark:from-slate-950 dark:via-slate-900 dark:to-[#14253a] sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-violet-300/50 shadow-[0_0_0_22px_rgba(139,92,246,.035),0_0_0_48px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-2xl font-black text-white shadow-xl shadow-violet-700/20 sm:h-[68px] sm:w-[68px]">
              {initial}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black tracking-[.17em] text-violet-700 dark:text-violet-300">ÖĞRENCİ ÇALIŞMA MERKEZİ</p>
                {emailConfirmed && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200"><CheckCircle2 className="h-3 w-3" /> Hesap doğrulandı</span>}
              </div>
              <h1 className="mt-1.5 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Merhaba, {firstName}</h1>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">Çalışma planın, ilerlemen ve gelişimin tek yerde.</p>
            </div>
          </div>
          <Link href="/ayarlar" className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/80 bg-white/75 px-3 text-xs font-bold text-slate-700 shadow-sm transition hover:border-violet-200 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-violet-200">
            <Settings2 className="h-4 w-4" /> Hesap ayarları
          </Link>
        </div>
        <div className="relative mt-6 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Bugün küçük bir ilerleme bile önemlidir.</p>
            <p className="mt-1 max-w-xl text-xs leading-5 text-slate-600 dark:text-slate-300">En son kaldığın konudan devam et veya performansına göre önerilen tekrarını yap.</p>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-orange-200/80 bg-orange-50/90 px-3 py-2 text-xs font-extrabold text-orange-800 dark:border-orange-400/20 dark:bg-orange-400/10 dark:text-orange-200">
            <Flame className="h-4 w-4" /> {currentStreak} günlük çalışma serisi
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <MetricCard label="Çözülen soru" value={questionTotal.toLocaleString("tr-TR")} detail="Son 30 denemendeki toplam" icon={<Target className="h-5 w-5" />} tone="violet" />
        <MetricCard label="Doğru oranı" value={"%" + accuracy} detail={correct + " doğru · " + wrong + " yanlış · " + blank + " boş"} icon={<TrendingUp className="h-5 w-5" />} tone="green" />
        <MetricCard label="Konu tamamlama" value={completedTopics + "/" + totalTopics} detail="İşaretlediğin tamamlanmış konular" icon={<BookOpen className="h-5 w-5" />} tone="blue" />
        <MetricCard label="Test denemesi" value={attemptCount.toLocaleString("tr-TR")} detail={"Son 30 testte ortalama " + averageNet.toFixed(2) + " net"} icon={<BarChart3 className="h-5 w-5" />} tone="amber" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,.75fr)]">
        <div className="relative overflow-hidden rounded-2xl border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 dark:border-violet-400/15 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-6">
          <div className="flex items-center gap-2 text-[10px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300"><Play className="h-4 w-4" /> KALDIĞIN YERDEN DEVAM ET</div>
          <h2 className="mt-3 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">{nextTopic?.title ?? "Yeni bir konu seç"}</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            {nextTopic ? (nextTopic.periodName ? nextTopic.periodName + " · " : "") + (nextTopic.status === "in_progress" ? "Daha önce başladığın konuyu tamamla." : "Sıradaki çalışma adımını başlat.") : "Konu arşivinden çalışmak istediğin başlığı seçerek ilerlemeni kaydetmeye başlayabilirsin."}
          </p>
          <Link href={nextTopic ? "/konular/" + nextTopic.slug : "/konular"} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-violet-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-violet-700/20 transition hover:bg-violet-800">
            {nextTopic?.status === "in_progress" ? "Çalışmaya devam et" : "Konulara git"} <ArrowRight className="h-4 w-4" />
          </Link>
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-20 -right-8 h-52 w-52 rounded-full border border-violet-300/40 shadow-[0_0_0_18px_rgba(139,92,246,.035),0_0_0_38px_rgba(139,92,246,.025)]" />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black tracking-[.15em] text-slate-500">GENEL İLERLEME</p>
              <h2 className="mt-1 text-base font-black text-slate-950 dark:text-white">Konu haritan</h2>
            </div>
            <span className="rounded-lg bg-violet-50 px-2 py-1 text-xs font-extrabold text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">{topicPercent}%</span>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full" style={{ background: "conic-gradient(#7656d8 0 " + topicPercent + "%, #e9e7f2 " + topicPercent + "% 100%)" }} role="img" aria-label={"Konu tamamlama yüzde " + topicPercent}>
              <div className="absolute inset-[9px] flex flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
                <span className="text-2xl font-black tabular-nums text-slate-950 dark:text-white">{completedTopics}</span>
                <span className="text-[10px] font-semibold text-slate-500">/ {totalTopics} konu</span>
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">{completedTopics === totalTopics && totalTopics > 0 ? "Bütün konular tamamlandı" : "Adım adım ilerliyorsun"}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">Bir konuyu bitirdiğinde çalışma kaydından tamamlandı olarak işaretle.</p>
              <Link href="/konular" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:underline dark:text-violet-300">Konu haritasını aç <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <SectionHeading eyebrow="HAFTALIK RİTİM" title="Bu hafta çalışma düzenin" href="/istatistikler" action="Detaylı rapor" />
          <div className="grid grid-cols-7 gap-2">
            {week.map((day) => {
              const date = new Date(day.date + "T12:00:00+03:00");
              const dayName = new Intl.DateTimeFormat("tr-TR", { weekday: "short", timeZone: "Europe/Istanbul" }).format(date);
              const barHeight = day.questions ? Math.max(8, Math.round((day.questions / maxWeekQuestions) * 100)) : 3;
              return (
                <div key={day.date} className="flex min-w-0 flex-col items-center gap-2">
                  <span className="h-4 text-[10px] font-bold tabular-nums text-slate-500">{day.questions || ""}</span>
                  <div className="flex h-24 w-full items-end overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
                    <div className="w-full rounded-lg bg-gradient-to-t from-violet-700 to-sky-400" style={{ height: barHeight + "%" }} />
                  </div>
                  <span className="text-[10px] font-bold capitalize text-slate-500">{dayName}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-lg bg-violet-50 px-3 py-2 text-xs font-bold text-violet-800 dark:bg-violet-400/10 dark:text-violet-200">{weekActiveDays} aktif gün</span>
            <span className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-bold text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">{weekQuestionCount} soru yanıtı</span>
          </div>
          <p className="mt-3 text-[10px] leading-5 text-slate-400">Grafik, son 7 günde tamamladığın ve hesabına kaydedilen test cevaplarını gösterir.</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <SectionHeading eyebrow="GÜÇLENDİRİLECEK KONULAR" title="Tekrar önceliklerin" href="/istatistikler" action="Tüm analiz" />
          {weakTopics.length ? (
            <div className="space-y-4">
              {weakTopics.slice(0, 3).map((topic) => (
                <div key={topic.slug} className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-extrabold text-slate-900 dark:text-white">{topic.title}</p>
                      <p className="mt-0.5 text-[10px] text-slate-500">{topic.total} yanıt üzerinden</p>
                    </div>
                    <span className={"shrink-0 text-sm font-black tabular-nums " + (topic.accuracy < 50 ? "text-rose-600 dark:text-rose-300" : "text-amber-600 dark:text-amber-300")}>%{topic.accuracy}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={"h-full rounded-full " + (topic.accuracy < 50 ? "bg-rose-500" : "bg-amber-500")} style={{ width: topic.accuracy + "%" }} />
                  </div>
                  <div className="flex justify-end">
                    <Link href={"/konular/" + topic.slug} className="text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300">Konuyu tekrar et <ArrowRight className="ml-1 inline h-3 w-3" /></Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 px-5 text-center dark:border-slate-700">
              <Sparkles className="h-6 w-6 text-violet-500" />
              <p className="mt-2 text-sm font-bold text-slate-800 dark:text-white">Henüz yeterli konu verisi yok</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">Konu etiketi bulunan soruları yanıtladıkça tekrar önceliklerin burada belirecek.</p>
            </div>
          )}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <SectionHeading eyebrow="SON TESTLER" title="Deneme geçmişin" href="/istatistikler" action="Tüm sonuçlar" />
          {attempts.length ? (
            <div className="space-y-1">
              {attempts.slice(0, 5).map((attempt) => {
                const total = attempt.correct + attempt.wrong + attempt.blank;
                const rate = total ? Math.round((attempt.correct / total) * 100) : 0;
                return (
                  <div key={attempt.id} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0 dark:border-slate-800">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"><BookOpen className="h-4 w-4" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-extrabold text-slate-900 dark:text-white">{attempt.title}</p>
                      <p className="mt-1 text-[10px] text-slate-500">{dateLabel(attempt.finishedAt)} · %{rate} doğru</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-sm font-black tabular-nums text-slate-950 dark:text-white">{attempt.net.toFixed(2)}</p>
                      <p className="text-[9px] text-slate-500">net</p>
                    </div>
                    {attempt.slug && <Link href={"/testler/" + attempt.slug} aria-label={attempt.title + " testini tekrar çöz"} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:hover:text-violet-200"><ArrowRight className="h-4 w-4" /></Link>}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed p-6 text-center">
              <BookOpen className="mx-auto h-7 w-7 text-slate-300" />
              <p className="mt-2 text-sm font-bold text-slate-800 dark:text-white">Henüz deneme kaydın yok</p>
              <p className="mt-1 text-xs text-slate-500">İlk testini çözdüğünde sonuçların burada görünür.</p>
              <Link href="/testler" className="mt-3 inline-flex items-center gap-2 text-xs font-extrabold text-violet-700 dark:text-violet-300">İlk testine başla <ArrowRight className="h-3.5 w-3.5" /></Link>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <SectionHeading eyebrow="ÇALIŞMA ALIŞKANLIĞI" title="Son 12 haftan" href="/istatistikler" action="Takvimi aç" />
          <div className="grid grid-cols-12 gap-1.5 sm:gap-2">
            {heatmap.map((day) => (
              <div
                key={day.date}
                title={day.date + (day.active ? " · Aktif çalışma günü" : " · Kayıt yok")}
                aria-label={day.date + (day.active ? " aktif çalışma günü" : " kayıt yok")}
                className={"aspect-square rounded-[5px] border " + (day.active ? "border-violet-500 bg-violet-500 dark:border-violet-300 dark:bg-violet-400" : "border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-800/70")}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3 text-[10px] text-slate-500">
            <span>{activeDays84} aktif gün · son 12 hafta</span>
            <span className="inline-flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-sm border border-violet-500 bg-violet-500" /> Aktif</span>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
              <p className="text-[10px] font-bold text-slate-500">Yanlış cevap</p>
              <p className="mt-1 text-xl font-black tabular-nums text-slate-950 dark:text-white">{wrongAnswerCount}</p>
              <Link href="/yanlislarim" className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-violet-700 dark:text-violet-300">Hata defteri <ArrowRight className="h-3 w-3" /></Link>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
              <p className="text-[10px] font-bold text-slate-500">Favori kaydı</p>
              <p className="mt-1 text-xl font-black tabular-nums text-slate-950 dark:text-white">{favoriteCount}</p>
              <Link href="/notlarim" className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-violet-700 dark:text-violet-300">Notlarım <ArrowRight className="h-3 w-3" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-black tracking-[.15em] text-amber-700 dark:text-amber-300">OYUN PERFORMANSI</p>
              <h2 className="mt-1 text-base font-black text-slate-950 dark:text-white">Yazar–eser oyunu</h2>
            </div>
            <Gamepad2 className="h-5 w-5 text-amber-500" />
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"><p className="text-[9px] font-bold text-slate-500">Tur</p><p className="mt-1 text-lg font-black">{gameCount}</p></div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"><p className="text-[9px] font-bold text-slate-500">Rekor</p><p className="mt-1 text-lg font-black">{bestGameScore}</p></div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70"><p className="text-[9px] font-bold text-slate-500">Çalışma</p><p className="mt-1 text-sm font-black">{durationLabel(durationSeconds)}</p></div>
          </div>
          <Link href="/oyunlar" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-700 hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:text-slate-200 dark:hover:text-violet-200">Oyun alanına git <ArrowRight className="h-3.5 w-3.5" /></Link>
          {recentGames.length > 0 && <p className="mt-3 text-[10px] text-slate-500">Son turun: {dateLabel(recentGames[0].createdAt, true)} · {recentGames[0].score} puan</p>}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <p className="text-[10px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">HIZLI ERİŞİM</p>
          <h2 className="mt-1 text-base font-black text-slate-950 dark:text-white">Çalışma araçların</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <QuickAction href="/testler" label="Test bankası" icon={<Target className="h-4 w-4" />} />
            <QuickAction href="/yanlislarim" label="Hata defteri" icon={<XCircle className="h-4 w-4" />} />
            <QuickAction href="/flash-kartlar" label="Bilgi kartları" icon={<Bookmark className="h-4 w-4" />} />
            <QuickAction href="/notlarim" label="Kişisel notlar" icon={<NotebookPen className="h-4 w-4" />} />
          </div>
        </div>
      </section>
    </div>
  );
}

function QuickAction({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <Link href={href} className="flex min-h-12 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-violet-400/30 dark:hover:bg-violet-400/10">
      <span className="text-violet-600 dark:text-violet-300">{icon}</span>{label}
    </Link>
  );
}
