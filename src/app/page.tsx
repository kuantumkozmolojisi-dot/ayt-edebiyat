import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, BookOpen, BrainCircuit, CalendarCheck, Feather, GraduationCap,
  LibraryBig, NotebookPen, Sparkles, Swords, Target, Trophy, Zap
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getHomeData } from "@/lib/queries";
import { ExamCountdown } from "@/components/exam-countdown";

export const revalidate = 300;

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
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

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
