import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Disc3,
  Dna,
  Flame,
  FlaskConical,
  Gamepad2,
  Lightbulb,
  Landmark,
  Swords,
  Sparkles,
  Target,
  Trophy
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { getHomeData } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Tile = {
  href: string;
  title: string;
  description: string;
  eyebrow: string;
  art: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "violet" | "blue" | "amber" | "rose" | "green" | "indigo";
};

const subjects = [
  { href: "/edebiyat", title: "Edebiyat", eyebrow: "AYT", description: "Dönemler, yazarlar ve eserler", art: "📚", icon: BookOpen, tone: "violet", testsHref: "/testler?ders=edebiyat", testsLabel: "Testler" },
  { href: "/tarih", title: "Tarih", eyebrow: "TYT · AYT", description: "Konular, kavramlar ve kronoloji", art: "🏛️", icon: Landmark, tone: "amber", testsHref: "/tarih/konular", testsLabel: "Konular" },
  { href: "/tyt-biyoloji", title: "Biyoloji", eyebrow: "TYT", description: "Konu anlatımları ve ünite testleri", art: "🧬", icon: Dna, tone: "green", testsHref: "/testler?ders=biyoloji", testsLabel: "Testler" },
  { href: "/fizik", title: "Fizik", eyebrow: "TYT · AYT", description: "2027 TYT–AYT çalışma yolları ve TYMM konu anlatımları", art: "⚛️", icon: Atom, tone: "blue", testsHref: "/fizik#konular", testsLabel: "Konular" }
] as const;

const toolTiles: Tile[] = [
  { href: "/testler", title: "Testler", description: "Süreli testlerle ölç", eyebrow: "ÖLÇ", art: "📝", icon: ClipboardList, tone: "violet" },
  { href: "/oyunlar/duello", title: "Canlı Düello", description: "Arkadaşlarınla yarış", eyebrow: "YARIŞ", art: "⚔️", icon: Swords, tone: "rose" },
  { href: "/oyunlar/carki-felek", title: "Çarkıfelek", description: "Çevir, konunu bul", eyebrow: "OYNA", art: "🎡", icon: Disc3, tone: "blue" },
  { href: "/yanlislarim", title: "Hatalarım", description: "Yanlışlarını tekrar çöz", eyebrow: "TEKRAR", art: "🧩", icon: CheckCircle2, tone: "amber" },
  { href: "/oyunlar", title: "Tüm oyunlar", description: "Eğlenerek pekiştir", eyebrow: "PEKİŞTİR", art: "🎮", icon: Gamepad2, tone: "indigo" },
  { href: "/sozluk", title: "Sözlük", description: "Edebiyat terimleri", eyebrow: "KEŞFET", art: "💡", icon: Lightbulb, tone: "green" },
  { href: "/ai-laboratuvar", title: "Yapay Zekâ Laboratuvarı", description: "Kendi API anahtarınla model çalıştır", eyebrow: "DENE", art: "🤖", icon: Sparkles, tone: "indigo" }
];

function turkeyDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return part("year") + "-" + part("month") + "-" + part("day");
}

function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

export default async function HomePage() {
  const current = await getCurrentUser();
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

  if (!current) {
    return (
      <LearningHub
        displayName={null}
        publicStats={stats}
        topicTotal={stats.topics}
        attemptTotal={0}
        completedTopics={0}
        streak={0}
        activeDays={0}
        latestTopics={latestTopics}
        featuredQuizzes={featuredQuizzes}
      />
    );
  }

  const supabase = createSupabaseServerClient();
  const [attemptResult, progressResult, activityResult] = await Promise.all([
    supabase.from("attempts")
      .select("id, net, correct_count, wrong_count, blank_count, finished_at, quizzes(title, slug)", { count: "exact" })
      .eq("user_id", current.user.id)
      .order("finished_at", { ascending: false })
      .limit(4),
    supabase.from("progress")
      .select("status, last_viewed_at, completed_at, topics(title, slug)")
      .eq("user_id", current.user.id)
      .order("last_viewed_at", { ascending: false }),
    supabase.from("user_activity_days")
      .select("activity_date")
      .eq("user_id", current.user.id)
      .order("activity_date", { ascending: false })
      .limit(370)
  ]);

  const progressRows = progressResult.data ?? [];
  const activityDays = (activityResult.data ?? []).map((item) => String(item.activity_date));
  const activitySet = new Set(activityDays);
  const today = turkeyDate(new Date());
  let cursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activitySet.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }

  return (
    <LearningHub
      displayName={current.profile?.display_name || "Öğrenci"}
      topicTotal={stats.topics}
      attemptTotal={attemptResult.count ?? 0}
      completedTopics={progressRows.filter((item) => item.status === "completed").length}
      streak={streak}
      activeDays={activitySet.size}
      attempts={attemptResult.data ?? []}
      progressRows={progressRows}
      latestTopics={latestTopics}
      featuredQuizzes={featuredQuizzes}
    />
  );
}

function LearningHub({
  displayName,
  publicStats,
  topicTotal,
  attemptTotal,
  completedTopics,
  streak,
  activeDays,
  attempts = [],
  progressRows = [],
  latestTopics,
  featuredQuizzes
}: {
  displayName: string | null;
  publicStats?: { topics: number; authors: number; works: number; questions: number };
  topicTotal: number;
  attemptTotal: number;
  completedTopics: number;
  streak: number;
  activeDays: number;
  attempts?: any[];
  progressRows?: any[];
  latestTopics: any[];
  featuredQuizzes: any[];
}) {
  const signedIn = Boolean(displayName);
  const firstName = displayName?.trim().split(/\s+/)[0] || "Öğrenci";
  const topicProgress = topicTotal ? Math.min(100, Math.round((completedTopics / topicTotal) * 100)) : 0;

  const inProgressRow = progressRows.find((item) => item.status === "in_progress") ?? progressRows[0] ?? null;
  const activeTopic = inProgressRow
    ? (Array.isArray(inProgressRow.topics) ? inProgressRow.topics[0] : inProgressRow.topics)
    : null;
  const latestAttempt = attempts[0] ?? null;
  const latestQuiz = latestAttempt
    ? (Array.isArray(latestAttempt.quizzes) ? latestAttempt.quizzes[0] : latestAttempt.quizzes)
    : null;

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-8 sm:space-y-7">
      <section className="dashboard-welcome relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-700 p-5 text-white shadow-xl shadow-violet-900/15 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.04),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative">
          <p className="text-[10px] font-black tracking-[.18em] text-white/75">{BRAND.name.toLocaleUpperCase("tr-TR")} · {BRAND.tagline.toLocaleUpperCase("tr-TR")}</p>
          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            {signedIn ? "Hoş geldin, " + firstName + "!" : "Bugün ne çalışmak istersin?"}
          </h1>
          <p className="mt-1.5 text-sm leading-6 text-white/85">
            {signedIn ? "Dersini seç ya da kaldığın yerden devam et." : "Dersini seç ve hemen başla. Hesap açarsan sonuçların kaydedilir."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {signedIn ? (
              <Link href="/panel" className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-extrabold text-violet-800"><Trophy className="h-4 w-4" /> Panelim</Link>
            ) : (
              <>
                <Link href="/giris" className="inline-flex h-11 items-center rounded-xl bg-white px-5 text-sm font-extrabold text-violet-800">Giriş yap</Link>
                <Link href="/kayit" className="inline-flex h-11 items-center rounded-xl border border-white/40 bg-white/10 px-5 text-sm font-extrabold text-white">Ücretsiz kayıt ol</Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-2">
          <h2 className="text-lg font-black tracking-tight sm:text-xl">Dersler</h2>
          {signedIn && <Link href="/istatistikler" className="text-xs font-bold text-violet-700 hover:underline dark:text-violet-300">İstatistiklerim <ArrowRight className="ml-1 inline h-3 w-3" /></Link>}
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <article key={subject.href} className={"dashboard-tone-" + subject.tone + " rounded-2xl border p-4 shadow-sm"}>
                <Link href={subject.href} className="flex items-center gap-3 rounded-xl">
                  <span aria-hidden="true" className="text-3xl">{subject.art}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-black tracking-[.16em] opacity-70">{subject.eyebrow}</span>
                    <span className="block text-lg font-black leading-tight">{subject.title}</span>
                    <span className="mt-0.5 block text-xs font-medium opacity-80">{subject.description}</span>
                  </span>
                </Link>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href={subject.href} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-white/85 text-xs font-extrabold shadow-sm dark:bg-slate-950/40"><Icon className="h-3.5 w-3.5" /> Derse gir</Link>
                  <Link href={subject.testsHref} className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-current text-xs font-extrabold">{subject.testsLabel} <ArrowRight className="h-3.5 w-3.5" /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-r from-[#082c48] via-[#16466d] to-[#342b75] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-6">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/10 shadow-[0_0_0_18px_rgba(255,255,255,.025),0_0_0_38px_rgba(255,255,255,.02)]" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10"><FlaskConical className="h-6 w-6" /></span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black tracking-[.16em] text-sky-100">BİLİM VE KEŞİF MERKEZİ</p>
                <span className="rounded-full border border-amber-100/20 bg-amber-200/10 px-2 py-1 text-[9px] font-black text-amber-100">v0.1.0 · GELİŞTİRİLİYOR</span>
              </div>
              <h2 className="mt-1 text-xl font-black">Bilim Laboratuvarı</h2>
              <p className="mt-1 max-w-2xl text-xs leading-5 text-sky-50/85">Fizik simülasyonlarını tek yerden aç. Biyoloji, kimya ve matematik laboratuvarlarının geliştirme durumunu takip et.</p>
            </div>
          </div>
          <Link href="/laboratuvar" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-black text-sky-950 shadow-sm transition hover:bg-sky-50">Laboratuvar merkezini aç <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {signedIn ? (
        <section className="grid grid-cols-3 gap-2 sm:gap-3">
          <MiniMetric title="Günlük seri" value={streak + " gün"} detail={activeDays + " aktif gün kaydedildi"} icon={<Flame className="h-4 w-4" />} tone="orange" />
          <MiniMetric title="Konu ilerlemesi" value={completedTopics + "/" + topicTotal} icon={<BookOpen className="h-4 w-4" />} tone="green" />
          <MiniMetric title="Çözülen test" value={attemptTotal.toLocaleString("tr-TR")} icon={<Target className="h-4 w-4" />} tone="violet" />
        </section>
      ) : (
        <section className="grid grid-cols-4 gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <PublicMetric label="Konu" value={publicStats?.topics} />
          <PublicMetric label="Yazar" value={publicStats?.authors} />
          <PublicMetric label="Eser" value={publicStats?.works} />
          <PublicMetric label="Soru" value={publicStats?.questions} />
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-black tracking-tight sm:text-xl">Çalış ve yarış</h2>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
          {toolTiles.map((tile) => <CompactTile key={tile.href} tile={tile} />)}
        </div>
      </section>

      {signedIn ? (
        <>
          <section className="dashboard-continue flex items-center gap-3 rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-50 to-violet-50 p-4 dark:border-slate-700 dark:from-slate-900 dark:to-violet-950/20 sm:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-200">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">KALDIĞIN YERDEN</p>
              <p className="mt-1 truncate text-sm font-extrabold sm:text-base">{activeTopic?.title ?? (latestQuiz?.title ? "Son testine dön" : "İlk konunu seç")}</p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {activeTopic?.title ? (inProgressRow?.status === "completed" ? "Konuyu tekrar aç" : "Konu çalışmana devam et") : latestQuiz?.title ? "Son testini yeniden çöz" : "İlk çalışma adımını başlat"}
              </p>
            </div>
            <Link
              href={activeTopic?.slug ? "/konular/" + activeTopic.slug : latestQuiz?.slug ? "/testler/" + latestQuiz.slug : "/konular"}
              aria-label="Kaldığın yerden devam et"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-700 text-white shadow-md transition hover:bg-sky-800"
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          <section className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div><p className="text-[9px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">SON DENEMELER</p><h2 className="mt-1 text-sm font-black">Test geçmişin</h2></div>
                <Link href="/testler" className="text-[10px] font-bold text-violet-700 dark:text-violet-300">Tüm testler</Link>
              </div>
              {attempts.length ? (
                <div className="mt-3 space-y-2.5">
                  {attempts.slice(0, 2).map((attempt: any) => {
                    const quiz = Array.isArray(attempt.quizzes) ? attempt.quizzes[0] : attempt.quizzes;
                    const total = (attempt.correct_count ?? 0) + (attempt.wrong_count ?? 0) + (attempt.blank_count ?? 0);
                    return (
                      <div key={attempt.id} className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                        <p className="min-w-0 flex-1 truncate text-xs font-bold">{quiz?.title ?? "Test"}</p>
                        <span className="shrink-0 text-xs font-black tabular-nums">{Number(attempt.net ?? 0).toFixed(2)} net</span>
                        <span className="shrink-0 text-[9px] text-slate-500">{attempt.correct_count}/{total}</span>
                      </div>
                    );
                  })}
                </div>
              ) : <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">İlk testini çözdüğünde sonuçların burada görünecek.</p>}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div><p className="text-[9px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">KONU İLERLEMEN</p><h2 className="mt-1 text-sm font-black">Çalıştığın konular</h2></div>
                <span className="text-[10px] font-bold text-slate-500">{completedTopics}/{topicTotal}</span>
              </div>
              {progressRows.length ? (
                <div className="mt-3 space-y-2">
                  {progressRows.slice(0, 2).map((row: any, index: number) => {
                    const topic = Array.isArray(row.topics) ? row.topics[0] : row.topics;
                    if (!topic?.slug) return null;
                    return (
                      <Link key={topic.slug} href={"/konular/" + topic.slug} className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-black text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{row.status === "completed" ? "✓" : index + 1}</span>
                        <span className="min-w-0 flex-1 truncate text-xs font-bold">{topic.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                    );
                  })}
                </div>
              ) : <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">Bir konu açtığında ilerlemen burada listelenecek.</p>}
            </div>
          </section>
        </>
      ) : null}

      <footer className="pb-2 text-center text-[10px] font-medium text-slate-400">
        {BRAND.name} · Öğren · Tekrar et · Başar
      </footer>
    </div>
  );
}

function CompactTile({ tile }: { tile: Tile }) {
  const Icon = tile.icon;
  return (
    <Link href={tile.href} className="flex min-h-[62px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm transition hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg dashboard-icon-" + tile.tone}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1"><span className="block text-xs font-extrabold">{tile.title}</span><span className="mt-0.5 block truncate text-[9px] text-slate-500 dark:text-slate-400">{tile.description}</span></span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
    </Link>
  );
}

function MiniMetric({ title, value, detail, icon, tone }: { title: string; value: string; detail?: string; icon: React.ReactNode; tone: "orange" | "green" | "violet" }) {
  const toneClass = tone === "orange" ? "text-orange-600 bg-orange-50 dark:bg-orange-400/10 dark:text-orange-200" : tone === "green" ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-400/10 dark:text-emerald-200" : "text-violet-700 bg-violet-50 dark:bg-violet-400/10 dark:text-violet-200";
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900 sm:p-3">
      <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-lg " + toneClass}>{icon}</span>
      <span className="min-w-0"><span className="block truncate text-[9px] font-semibold text-slate-500 dark:text-slate-400">{title}</span><span className="mt-0.5 block truncate text-sm font-black tabular-nums sm:text-base">{value}</span>{detail && <span className="mt-0.5 block truncate text-[8px] text-slate-400">{detail}</span>}</span>
    </div>
  );
}

function PublicMetric({ label, value }: { label: string; value?: number }) {
  return (
    <div className="min-w-0 text-center">
      <p className="truncate text-lg font-black tabular-nums text-slate-900 dark:text-white sm:text-xl">{value === undefined ? "—" : value.toLocaleString("tr-TR")}</p>
      <p className="mt-0.5 truncate text-[9px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}
