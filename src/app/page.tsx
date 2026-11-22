import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BookOpen, BrainCircuit, CalendarCheck, CheckCircle2, Feather, Flame, GraduationCap,
  LibraryBig, NotebookPen, Sparkles, Swords, Target, Trophy, Zap
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getHomeData } from "@/lib/queries";
import { ExamCountdown } from "@/components/exam-countdown";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const learningTools = [
  { icon: BookOpen, art: "📜", title: "Konu anlatımları", eyebrow: "ÖĞREN", description: "Edebiyat dönemlerini, türleri ve önemli kavramları adım adım keşfet.", href: "/konular", tone: "violet" },
  { icon: LibraryBig, art: "📚", title: "Yazar – eser arşivi", eyebrow: "KEŞFET", description: "Yazarları, eserleri ve edebî dönemleri bağlantılarıyla birlikte tekrar et.", href: "/yazarlar", tone: "blue" },
  { icon: BrainCircuit, art: "🧠", title: "Flash kartlar", eyebrow: "HATIRLA", description: "Kısa ve etkili tekrarlarla bilgilerini kalıcı hâle getir.", href: "/flash-kartlar", tone: "amber" },
  { icon: Target, art: "🎯", title: "Test ve istatistikler", eyebrow: "ÖLÇ", description: "Soruları çöz, gelişimini takip et ve eksiklerini fark et.", href: "/testler", tone: "rose" },
  { icon: Zap, art: "🧩", title: "Edebiyat oyunları", eyebrow: "PEKİŞTİR", description: "Yazar ve eser bilgisini eğlenceli oyunlarla güçlendir.", href: "/oyunlar/eser-dedektifi", tone: "green" },
  { icon: Swords, art: "⚔️", title: "Canlı düello", eyebrow: "YARIŞ", description: "Bir arkadaşınla aynı sorularda karşılaş ve bilgini yarıştır.", href: "/oyunlar/duello", tone: "indigo" }
];

const periods = [
  { title: "İslamiyet Öncesi Türk Edebiyatı", short: "Sözlü ve yazılı dönem", number: "01", tone: "period-lilac" },
  { title: "Geçiş Dönemi", short: "İlk İslami eserler", number: "02", tone: "period-sky" },
  { title: "Halk Edebiyatı", short: "Âşık, anonim ve tekke", number: "03", tone: "period-amber" },
  { title: "Divan Edebiyatı", short: "Klasik şiir geleneği", number: "04", tone: "period-rose" },
  { title: "Tanzimat ve sonrası", short: "Batılılaşma ve yenileşme", number: "05", tone: "period-blue" },
  { title: "Cumhuriyet Dönemi", short: "Modern Türk edebiyatı", number: "06", tone: "period-green" }
];

export default async function HomePage() {
  const current = await getCurrentUser();
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

  if (current) {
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

    return (
      <StudentHomeDashboard
        displayName={current.profile?.display_name || "Öğrenci"}
        topicTotal={stats.topics}
        attempts={attemptResult.data ?? []}
        attemptTotal={attemptResult.count ?? 0}
        progressRows={progressResult.data ?? []}
        activityDays={(activityResult.data ?? []).map((item) => String(item.activity_date))}
        featuredQuizzes={featuredQuizzes}
      />
    );
  }

  return (
    <div className="home-page space-y-8 pb-10 sm:space-y-14">
      <section className="home-hero relative isolate overflow-hidden rounded-[2rem] border">
        <div aria-hidden="true" className="hero-grid-pattern" />
        <div className="relative z-10 grid items-center gap-5 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[1.08fr_.92fr] lg:px-14 lg:py-14">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/80 px-3.5 py-2 text-xs font-bold text-violet-700 shadow-sm dark:border-violet-300/20 dark:bg-slate-950/55 dark:text-violet-200">
              <Sparkles className="h-4 w-4" /> AYT EDEBİYAT ÇALIŞMA PLATFORMU
            </div>
            <h1 className="text-[2.55rem] font-black leading-[1.08] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-5xl lg:text-[3.65rem]">
              Edebiyatı ezberleme.
              <span className="hero-title-accent block">Bağlantıları keşfet.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Dönemleri öğren, yazarları eserleriyle eşleştir, çözümlü testlerle kendini geliştir. AYT Edebiyat hazırlığını tek bir düzenli çalışma alanında yönet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/konular" className={buttonVariants({ size: "lg", className: "h-12 rounded-xl px-6 shadow-lg shadow-violet-900/20" })}>
                Öğrenmeye başla <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/testler" className={buttonVariants({ size: "lg", variant: "outline", className: "h-12 rounded-xl border-slate-300 bg-white/75 px-6 dark:border-slate-600 dark:bg-slate-950/40" })}>
                <NotebookPen className="mr-2 h-4 w-4" /> Testleri keşfet
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5"><CalendarCheck className="h-4 w-4 text-violet-600" /> Kendi hızında çalış</span>
              <span className="inline-flex items-center gap-1.5"><Trophy className="h-4 w-4 text-amber-500" /> Gelişimini takip et</span>
              <span className="inline-flex items-center gap-1.5"><GraduationCap className="h-4 w-4 text-sky-600" /> AYT odaklı içerik</span>
            </div>
          </div>
          <div className="hero-art-wrap relative mx-auto w-full max-w-[470px]">
            <div className="hero-art-glow" />
            <Image src="/edebiyat-hero.svg" alt="Açık kitap ve dolma kalemden oluşan edebiyat çizimi" width={640} height={520} priority className="relative z-10 h-auto w-full drop-shadow-[0_24px_32px_rgba(67,56,202,0.16)]" />
            <div className="hero-float-card hero-float-top">
              <span className="hero-float-icon"><BookOpen className="h-4 w-4" /></span>
              <span><strong>Konu konu ilerle</strong><small>Öğren · Tekrar et · Pekiştir</small></span>
            </div>
            <div className="hero-float-card hero-float-bottom">
              <span className="hero-float-icon hero-float-icon-gold"><Target className="h-4 w-4" /></span>
              <span><strong>Hedefine odaklan</strong><small>Her soru yeni bir adım</small></span>
            </div>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <ExamCountdown />

      <section aria-label="Platform içeriği" className="stats-ribbon grid grid-cols-4 gap-2 sm:grid-cols-4 sm:gap-0">
        <StatCard title="Konu başlığı" value={stats.topics} icon={<BookOpen />} />
        <StatCard title="Yazar" value={stats.authors} icon={<Feather />} />
        <StatCard title="Eser" value={stats.works} icon={<LibraryBig />} />
        <StatCard title="Soru" value={stats.questions} icon={<Target />} />
      </section>

      <section className="space-y-7">
        <SectionHeading eyebrow="ÇALIŞMA MERKEZİN" title="Bugün ne çalışmak istersin?" description="İhtiyacına göre bir çalışma alanı seç. Öğrenmekten kendini sınamaya kadar her şey elinin altında." />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 sm:gap-4">
          {learningTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href} className="tool-card group flex min-h-[205px] flex-col rounded-2xl border bg-card p-3 sm:min-h-[240px] sm:p-5">
                <div className={`tool-art-panel tool-art-${tool.tone}`} aria-hidden="true">
                  <span className="tool-art-emoji">{tool.art}</span>
                  <span className="tool-art-corner"><Icon className="h-5 w-5" /></span>
                  <span className="tool-art-eyebrow">{tool.eyebrow}</span>
                </div>
                <h3 className="mt-3 text-sm font-extrabold leading-5 tracking-tight sm:text-lg">{tool.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-[11px] leading-5 text-muted-foreground sm:text-sm sm:leading-6">{tool.description}</p>
                <span className="mt-auto inline-flex items-center pt-3 text-xs font-bold text-violet-700 dark:text-violet-300 sm:text-sm">
                  Bölüme git <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="section-eyebrow">EDEBİYAT YOLCULUĞU</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Dönem dönem keşfet</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">Türk edebiyatının dönemlerini kronolojik bir sırayla gözden geçir.</p>
          </div>
          <Link href="/donemler" className="mb-1 shrink-0 text-sm font-bold text-violet-700 hover:underline dark:text-violet-300">Tüm dönemler <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {periods.map((period) => (
            <Link href="/donemler" key={period.number} className={`period-card ${period.tone} group rounded-2xl border p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-5`}>
              <span className="period-number">{period.number}</span>
              <h3 className="mt-7 text-sm font-extrabold leading-5 sm:text-base">{period.title}</h3>
              <p className="mt-2 text-xs leading-5 opacity-75">{period.short}</p>
              <ArrowRight className="mt-4 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      {latestTopics.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="section-eyebrow">YENİ EKLENENLER</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Son eklenen konular</h2>
            </div>
            <Link href="/konular" className="shrink-0 text-sm font-bold text-violet-700 hover:underline dark:text-violet-300">Tüm konular <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestTopics.map((topic: any, index: number) => (
              <Link key={topic.id} href={`/konular/${topic.slug}`} className="topic-card group rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{topic.periods?.name ?? "Genel"}</span>
                  <span className="text-xs font-extrabold tracking-widest text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="font-extrabold leading-6 group-hover:text-violet-700 dark:group-hover:text-violet-300">{topic.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{topic.summary}</p>
                <span className="mt-4 inline-flex items-center text-sm font-bold">Konuyu incele <ArrowRight className="ml-1 h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featuredQuizzes.length > 0 && (
        <section className="quiz-feature-panel rounded-3xl border p-5 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <p className="section-eyebrow">BİLGİNİ SINAMA ZAMANI</p>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">Öne çıkan testler</h2>
              <p className="mt-2 text-sm text-muted-foreground">Öğrendiklerini sorularla pekiştir, eksiklerini keşfet.</p>
            </div>
            <div className="hidden rounded-2xl bg-white/80 p-4 text-violet-700 shadow-sm dark:bg-slate-900/70 dark:text-violet-200 sm:block"><NotebookPen className="h-8 w-8" /></div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredQuizzes.map((quiz: any) => (
              <Card key={quiz.id} className="rounded-2xl border-white/80 bg-white/90 shadow-sm dark:border-white/10 dark:bg-slate-900/75">
                <CardHeader>
                  <CardTitle className="text-lg font-extrabold"><Link href={`/testler/${quiz.slug}`} className="hover:text-violet-700 dark:hover:text-violet-300">{quiz.title}</Link></CardTitle>
                  <CardDescription>{quiz.duration_minutes} dakika · {quiz.kind === "deneme" ? "Deneme" : "Konu Testi"}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                  <span className="line-clamp-2">{quiz.description}</span>
                  <Link href={`/testler/${quiz.slug}`} aria-label={`${quiz.title} testini çöz`} className="shrink-0 rounded-full bg-violet-100 p-2.5 text-violet-700 transition-colors hover:bg-violet-200 dark:bg-violet-400/15 dark:text-violet-200 dark:hover:bg-violet-400/25"><ArrowRight className="h-4 w-4" /></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section className="study-cta relative overflow-hidden rounded-3xl px-6 py-8 sm:px-10 sm:py-10">
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[.16em] text-violet-200"><GraduationCap className="h-4 w-4" /> KÜÇÜK ADIMLAR, BÜYÜK İLERLEME</span>
            <h2 className="mt-3 text-2xl font-black tracking-tight text-white sm:text-3xl">Bugün 15 dakikanı edebiyata ayır.</h2>
            <p className="mt-2 text-sm leading-6 text-violet-100/85">Bir konu oku, birkaç kart tekrar et veya kısa bir test çöz. Düzenli tekrar, bilgiyi güçlendirir.</p>
          </div>
          <Link href="/testler" className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-white px-5 text-sm font-extrabold text-violet-800 shadow-lg transition-transform hover:-translate-y-0.5">
            Hemen test çöz <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div aria-hidden="true" className="study-cta-orb" />
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="max-w-2xl">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="stat-item flex min-w-0 flex-col items-start gap-1.5 rounded-xl border bg-card px-2 py-2.5 sm:flex-row sm:items-center sm:gap-3 sm:rounded-none sm:border-0 sm:border-r sm:px-6 sm:py-3 last:sm:border-r-0">
      <span className="stat-icon flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200 sm:h-11 sm:w-11 sm:rounded-xl">{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-[9px] font-semibold text-muted-foreground sm:text-xs">{title}</p>
        <p className="mt-0.5 text-lg font-black tabular-nums tracking-tight sm:text-3xl">{value.toLocaleString("tr-TR")}</p>
      </div>
    </div>
  );
}

function turkeyDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return part("year") + "-" + part("month") + "-" + part("day");
}

function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

function StudentHomeDashboard({
  displayName, topicTotal, attempts, attemptTotal, progressRows, activityDays, featuredQuizzes
}: {
  displayName: string;
  topicTotal: number;
  attempts: any[];
  attemptTotal: number;
  progressRows: any[];
  activityDays: string[];
  featuredQuizzes: any[];
}) {
  const today = turkeyDate(new Date());
  const activitySet = new Set(activityDays);
  let cursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activitySet.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }
  const completedTopics = progressRows.filter((item) => item.status === "completed").length;
  const inProgressRows = progressRows.filter((item) => item.status === "in_progress");
  const topicProgress = topicTotal ? Math.min(100, Math.round((completedTopics / topicTotal) * 100)) : 0;
  const firstName = displayName.trim().split(/\s+/)[0] || "Öğrenci";
  const initial = firstName.charAt(0).toLocaleUpperCase("tr-TR");
  const activeRow = inProgressRows[0] ?? progressRows[0] ?? null;
  const activeTopic = activeRow ? (Array.isArray(activeRow.topics) ? activeRow.topics[0] : activeRow.topics) : null;
  const latestAttempt = attempts[0] ?? null;
  const latestQuiz = latestAttempt ? (Array.isArray(latestAttempt.quizzes) ? latestAttempt.quizzes[0] : latestAttempt.quizzes) : null;
  const quickLinks = [
    { href: "/testler", title: "Test çöz", detail: "Bilgini sınav düzeninde ölç", icon: Target, tone: "violet" },
    { href: "/ozetler", title: "Konu özetleri", detail: "Kısa ve düzenli tekrar yap", icon: BookOpen, tone: "blue" },
    { href: "/yanlislarim", title: "Yanlışlarım", detail: "Eksiklerini yeniden çalış", icon: CheckCircle2, tone: "amber" }
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10 sm:space-y-8">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-violet-100 bg-gradient-to-br from-[#faf8ff] via-white to-[#f0f8ff] p-5 shadow-[0_18px_55px_-38px_rgba(91,65,180,.38)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border border-violet-200/70 shadow-[0_0_0_22px_rgba(139,92,246,.035),0_0_0_48px_rgba(139,92,246,.025)] dark:border-violet-400/10" />
        <div className="relative flex items-center gap-4 sm:gap-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.6rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-3xl font-black text-white shadow-xl shadow-violet-700/20 sm:h-28 sm:w-28 sm:text-4xl">{initial}</div>
          <div className="min-w-0 flex-1">
            <p className="text-[10px] font-black tracking-[.17em] text-violet-700 dark:text-violet-300 sm:text-xs">KİŞİSEL ÇALIŞMA MERKEZİN</p>
            <h1 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Hoş geldin, {firstName}!</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">Edebiyat yolculuğunda kaldığın yerden devam et. Bugün küçük bir adım daha at.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200"><Flame className="h-4 w-4 text-orange-500" /> {streak} günlük seri</span>
              <span className="rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">{activitySet.size} aktif çalışma günü</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 md:grid-cols-3">
        <HomeMetric title="Çalışma serisi" value={streak + " gün"} detail="Aralıksız aktif gün" icon={<Flame className="h-5 w-5" />} tone="orange" />
        <HomeMetric title="Tamamlanan konu" value={completedTopics + " / " + topicTotal} detail="Kaydedilmiş konu ilerlemen" icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
        <HomeMetric title="Çözülen test" value={attemptTotal.toLocaleString("tr-TR")} detail="Kaydedilmiş denemelerin" icon={<Target className="h-5 w-5" />} tone="violet" href="/panel" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
        <div className="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-5 shadow-sm dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/20 sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">KALDIĞIN YERDEN</p>
              <h2 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">{activeTopic?.title ?? (latestQuiz?.title ? "Son testine dön" : "İlk adımını at")}</h2>
            </div>
            <span className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-200 sm:flex"><BookOpen className="h-6 w-6" /></span>
          </div>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            {activeTopic?.title
              ? activeRow?.status === "completed" ? "Bu konuyu tamamlamışsın. Kısa bir tekrar yaparak bilgilerini tazeleyebilirsin." : "Bu konuda ilerlemen var. Yeniden açıp çalışmaya devam edebilirsin."
              : latestQuiz?.title ? "Son çözdüğün test burada. İstersen yeniden çözerek bilgilerini pekiştir." : "Bir konu seçerek veya ilk testini çözerek çalışma geçmişini oluşturmaya başlayabilirsin."}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {activeTopic?.slug ? (
              <Link href={activeRow?.status === "completed" ? "/ozetler" : "/konular/" + activeTopic.slug} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-sky-700/15 transition hover:bg-sky-800">
                {activeRow?.status === "completed" ? "Özetlere dön" : "Konuya devam et"} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : latestQuiz?.slug ? (
              <Link href={"/testler/" + latestQuiz.slug} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-sky-700/15 transition hover:bg-sky-800">Testi yeniden çöz <ArrowRight className="h-4 w-4" /></Link>
            ) : (
              <Link href="/konular" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-sky-700 px-4 py-2.5 text-sm font-extrabold text-white shadow-md shadow-sky-700/15 transition hover:bg-sky-800">Konuları keşfet <ArrowRight className="h-4 w-4" /></Link>
            )}
            <Link href="/panel" className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-sm font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Çalışma panelim</Link>
          </div>
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold"><span className="text-slate-600 dark:text-slate-300">Konu tamamlama</span><span className="tabular-nums text-slate-800 dark:text-slate-100">%{topicProgress}</span></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/90 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-violet-600 transition-all" style={{ width: topicProgress + "%" }} /></div>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <p className="text-[10px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300">BUGÜNÜN ÖNERİSİ</p>
          <h2 className="mt-2 text-xl font-black">Bir test, bir tekrar</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">Önce bir konu özetini gözden geçir, ardından kısa bir testle ne kadar hatırladığını kontrol et.</p>
          <div className="mt-5 space-y-2">
            <Link href="/ozetler" className="flex min-h-11 items-center justify-between rounded-xl bg-violet-50 px-3.5 text-sm font-bold text-violet-800 transition hover:bg-violet-100 dark:bg-violet-400/10 dark:text-violet-200">Konu özetlerini aç <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/testler" className="flex min-h-11 items-center justify-between rounded-xl bg-slate-50 px-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-200">Test seç <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-3">
          <div><p className="text-[10px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300">ÇALIŞMA ALANLARIN</p><h2 className="mt-1 text-xl font-black tracking-tight sm:text-2xl">Bugün ne yapmak istersin?</h2></div>
          <Link href="/istatistikler" className="text-xs font-bold text-violet-700 hover:underline dark:text-violet-300">İstatistiklerim <ArrowRight className="ml-1 inline h-3.5 w-3.5" /></Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            const tone = item.tone === "violet" ? "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200" : item.tone === "blue" ? "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200" : "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200";
            return (
              <Link key={item.href} href={item.href} className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                <span className={"flex h-12 w-12 shrink-0 items-center justify-center rounded-xl " + tone}><Icon className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block font-extrabold text-slate-800 dark:text-slate-100">{item.title}</span><span className="mt-1 block text-xs leading-5 text-slate-500 dark:text-slate-400">{item.detail}</span></span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-600" />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">SON TESTLERİN</p><h2 className="mt-1 text-lg font-black">Test geçmişin</h2></div><Link href="/testler" className="text-xs font-bold text-violet-700 hover:underline dark:text-violet-300">Tüm testler</Link></div>
          {attempts.length ? (
            <div className="mt-4 space-y-3">
              {attempts.slice(0, 3).map((attempt: any) => {
                const quiz = Array.isArray(attempt.quizzes) ? attempt.quizzes[0] : attempt.quizzes;
                const total = (attempt.correct_count ?? 0) + (attempt.wrong_count ?? 0) + (attempt.blank_count ?? 0);
                return (
                  <div key={attempt.id} className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                    <div className="min-w-0"><p className="truncate text-sm font-bold">{quiz?.title ?? "Test"}</p><p className="mt-1 text-xs text-slate-500">{attempt.finished_at ? new Date(attempt.finished_at).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul" }) : "Tarih bilgisi yok"}</p></div>
                    <div className="text-right"><p className="text-sm font-black tabular-nums">{Number(attempt.net ?? 0).toFixed(2)} net</p><p className="text-[10px] text-slate-500">{attempt.correct_count}/{total} doğru</p></div>
                  </div>
                );
              })}
            </div>
          ) : <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Henüz kaydedilmiş bir testin yok. İlk testini çözünce sonuçların burada görünecek.</div>}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">KONU İLERLEMEN</p><h2 className="mt-1 text-lg font-black">Çalıştığın konular</h2></div><span className="text-xs font-bold text-slate-500">{completedTopics}/{topicTotal} tamamlandı</span></div>
          {progressRows.length ? (
            <div className="mt-4 space-y-2.5">
              {progressRows.slice(0, 4).map((row: any, index: number) => {
                const topic = Array.isArray(row.topics) ? row.topics[0] : row.topics;
                if (!topic?.slug) return null;
                return (
                  <Link key={topic.slug} href={"/konular/" + topic.slug} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 transition hover:bg-violet-50 dark:bg-slate-800 dark:hover:bg-violet-400/10">
                    <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black " + (row.status === "completed" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200" : "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200")}>{row.status === "completed" ? "✓" : index + 1}</span>
                    <span className="min-w-0 flex-1 truncate text-sm font-bold">{topic.title}</span>
                    <span className="shrink-0 text-[10px] font-bold text-slate-500">{row.status === "completed" ? "Tamamlandı" : "Devam ediyor"}</span>
                  </Link>
                );
              })}
            </div>
          ) : <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Bir konuyu açıp çalışmaya başladığında ilerlemen burada görünür.</div>}
        </div>
      </section>

      {featuredQuizzes.length > 0 && (
        <section className="space-y-4">
          <div><p className="text-[10px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">SIRADAKİ ADIM</p><h2 className="mt-1 text-xl font-black sm:text-2xl">Senin için testler</h2></div>
          <div className="grid gap-3 sm:grid-cols-2">
            {featuredQuizzes.slice(0, 2).map((quiz: any) => (
              <Link key={quiz.id} href={"/testler/" + quiz.slug} className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="font-extrabold">{quiz.title}</p><p className="mt-1 text-xs text-slate-500">{quiz.duration_minutes} dakika · {quiz.kind === "deneme" ? "Deneme" : "Konu testi"}</p></div><ArrowRight className="h-5 w-5 shrink-0 text-violet-600" /></div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function HomeMetric({ title, value, detail, icon, tone, href }: { title: string; value: string; detail: string; icon: React.ReactNode; tone: "orange" | "green" | "violet"; href?: string }) {
  const toneClass = tone === "orange" ? "bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-200" : tone === "green" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200" : "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200";
  const content = (
    <div className="flex min-h-[112px] items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <span className={"flex h-11 w-11 shrink-0 items-center justify-center rounded-xl " + toneClass}>{icon}</span>
      <span className="min-w-0"><span className="block text-xs font-bold text-slate-500 dark:text-slate-400">{title}</span><span className="mt-1 block text-2xl font-black tabular-nums tracking-tight text-slate-900 dark:text-white">{value}</span><span className="mt-1 block text-[10px] leading-4 text-slate-500 dark:text-slate-400">{detail}</span></span>
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}
