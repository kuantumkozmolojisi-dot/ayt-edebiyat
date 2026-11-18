import Link from "next/link";
import {
  ArrowRight, BookOpen, BrainCircuit, Feather, GraduationCap,
  LibraryBig, NotebookPen, Sparkles, Target, Gamepad2, Timer, TrendingUp
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getHomeData } from "@/lib/queries";

export const revalidate = 300;

const learningTools = [
  { icon: BookOpen, title: "Konu anlatımları", description: "Edebiyat dönemlerini ve önemli kavramları düzenli bir sırayla keşfet.", href: "/konular", tone: "violet" },
  { icon: LibraryBig, title: "Yazar – eser arşivi", description: "Yazarları, eserleri ve edebî dönemleri birlikte tekrar et.", href: "/yazarlar", tone: "blue" },
  { icon: BrainCircuit, title: "Flash kartlar", description: "Kısa tekrarlarla bilgilerini tazele ve aklında tut.", href: "/flash-kartlar", tone: "amber" },
  { icon: Target, title: "Test ve istatistikler", description: "Soruları çöz, gelişimini takip et ve eksiklerini gör.", href: "/testler", tone: "rose" },
  { icon: Gamepad2, title: "Edebiyat oyunları", description: "Yazar ve eserleri eğlenceli eşleştirme turlarıyla pekiştir.", href: "/oyunlar/eser-dedektifi", tone: "violet" }
];

export default async function HomePage() {
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

  return (
    <div className="home-page space-y-16 pb-8 sm:space-y-20">
      <section className="hero-panel relative isolate overflow-hidden rounded-[2rem] border px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
        <div aria-hidden="true" className="hero-orb hero-orb-one" />
        <div aria-hidden="true" className="hero-orb hero-orb-two" />
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-200/70 bg-white/75 px-3 py-1.5 text-xs font-semibold text-violet-700 shadow-sm dark:border-violet-300/20 dark:bg-slate-950/50 dark:text-violet-200">
              <Sparkles className="h-4 w-4" /> AYT hazırlığında yeni bir sayfa
            </div>
            <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
              Edebiyatı öğren,
              <span className="hero-title-accent block">hedefine yaklaş.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
              Dönemleri keşfet, yazar ve eserleri eşleştir, testlerle öğrendiklerini pekiştir. AYT Edebiyat yolculuğunda ihtiyacın olan çalışma alanı burada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/konular" className={buttonVariants({ size: "lg", className: "h-12 rounded-xl px-6 shadow-lg shadow-violet-900/15" })}>
                Çalışmaya başla <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link href="/testler" className={buttonVariants({ size: "lg", variant: "outline", className: "h-12 rounded-xl border-slate-300 bg-white/70 px-6 dark:border-slate-600 dark:bg-slate-950/40" })}>
                <NotebookPen className="mr-2 h-4 w-4" /> Test çöz
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="hero-illustration relative mx-auto aspect-square w-full max-w-[320px]">
              <div className="absolute inset-[9%] rotate-[-8deg] rounded-[2.5rem] border border-white/70 bg-white/45 shadow-2xl shadow-violet-950/10 backdrop-blur-sm dark:border-white/10 dark:bg-white/5" />
              <div className="absolute inset-[18%] rotate-[7deg] rounded-[2rem] bg-gradient-to-br from-violet-600 via-indigo-500 to-sky-400 p-1 shadow-2xl shadow-indigo-900/25">
                <div className="flex h-full flex-col items-center justify-center rounded-[1.8rem] bg-white/95 text-center dark:bg-slate-900/95">
                  <div className="mb-4 rounded-2xl bg-violet-100 p-4 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">
                    <BookOpen className="h-12 w-12" strokeWidth={1.7} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">Bilgi • Emek • Başarı</span>
                  <span className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">AYT Edebiyat</span>
                  <span className="mt-1 text-sm text-slate-500 dark:text-slate-400">Her gün biraz daha ileri</span>
                </div>
              </div>
              <div className="absolute left-0 top-[18%] rounded-2xl border border-white/70 bg-white/90 p-3 text-violet-700 shadow-xl dark:border-white/10 dark:bg-slate-900 dark:text-violet-200">
                <Feather className="h-7 w-7" />
              </div>
              <div className="absolute bottom-[14%] right-0 rounded-2xl border border-white/70 bg-white/90 p-3 text-sky-600 shadow-xl dark:border-white/10 dark:bg-slate-900 dark:text-sky-300">
                <GraduationCap className="h-7 w-7" />
              </div>
              <div className="absolute right-[2%] top-[8%] h-4 w-4 rounded-full bg-amber-400 shadow-lg shadow-amber-500/40" />
              <div className="absolute bottom-[8%] left-[12%] h-3 w-3 rounded-full bg-pink-400" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Platform içeriği" className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <StatCard title="Konu" value={stats.topics} icon={<BookOpen />} />
        <StatCard title="Yazar" value={stats.authors} icon={<Feather />} />
        <StatCard title="Eser" value={stats.works} icon={<LibraryBig />} />
        <StatCard title="Soru" value={stats.questions} icon={<Target />} />
      </section>

      <section className="space-y-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-violet-600 dark:text-violet-300">Çalışma alanın</p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Nasıl çalışmak istersin?</h2>
          <p className="mt-3 text-muted-foreground">İhtiyacına uygun bölümü seç, öğrenmeye hemen başla.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {learningTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.href} href={tool.href} className="learning-card group rounded-2xl border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl tool-icon-${tool.tone}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold">{tool.title}</h3>
                <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-muted-foreground">{tool.description}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold text-violet-700 dark:text-violet-300">
                  Keşfet <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-50 via-white to-sky-50 p-5 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 sm:p-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Küçük ama etkili rutin</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">Bugünkü çalışma rotanı oluştur</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Konuyu öğren, kısa bir testle kendini dene ve yanlışlarını inceleyerek bilgini kalıcı hâle getir.</p>
          </div>
          <Link href="/panel" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300">İlerlemem <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <Link href="/konular" className="group flex items-start gap-4 rounded-2xl border bg-card/90 p-4 transition hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-lg">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><BookOpen className="h-5 w-5" /></span>
            <span><span className="block text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-300">01 · Öğren</span><span className="mt-1 block font-bold">Bir konu seç</span><span className="mt-1 block text-sm leading-5 text-muted-foreground">Dönemleri ve önemli yazarları anlamlandır.</span></span>
          </Link>
          <Link href="/testler" className="group flex items-start gap-4 rounded-2xl border bg-card/90 p-4 transition hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-lg">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"><Timer className="h-5 w-5" /></span>
            <span><span className="block text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-300">02 · Uygula</span><span className="mt-1 block font-bold">Kendini test et</span><span className="mt-1 block text-sm leading-5 text-muted-foreground">Süre tutarak öğrendiklerini pekiştir.</span></span>
          </Link>
          <Link href="/yanlislarim" className="group flex items-start gap-4 rounded-2xl border bg-card/90 p-4 transition hover:-translate-y-1 hover:border-amber-400/60 hover:shadow-lg">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200"><TrendingUp className="h-5 w-5" /></span>
            <span><span className="block text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-300">03 · Geliş</span><span className="mt-1 block font-bold">Yanlışlarını incele</span><span className="mt-1 block text-sm leading-5 text-muted-foreground">Eksiklerini fark et, tekrar ederek ilerle.</span></span>
          </Link>
        </div>
      </section>

      {latestTopics.length > 0 && (
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Bilgini güçlendir</p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Son eklenen konular</h2>
            </div>
            <Link href="/konular" className="shrink-0 text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300">Tüm konular <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {latestTopics.map((topic: any, index: number) => (
              <Link key={topic.id} href={`/konular/${topic.slug}`} className="topic-card group rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{topic.periods?.name ?? "Genel"}</span>
                  <span className="text-sm font-bold text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="font-bold leading-6 group-hover:text-violet-700 dark:group-hover:text-violet-300">{topic.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">{topic.summary}</p>
                <span className="mt-4 inline-flex items-center text-sm font-semibold">Konuya git <ArrowRight className="ml-1 h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {featuredQuizzes.length > 0 && (
        <section className="rounded-3xl border bg-gradient-to-br from-slate-50 to-violet-50/80 p-5 dark:from-slate-900 dark:to-violet-950/30 sm:p-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-300">Kendini dene</p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">Öne çıkan testler</h2>
            </div>
            <NotebookPen className="h-9 w-9 text-violet-500" />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featuredQuizzes.map((quiz: any) => (
              <Card key={quiz.id} className="rounded-2xl border-white/70 bg-white/85 shadow-sm dark:border-white/10 dark:bg-slate-900/75">
                <CardHeader>
                  <CardTitle className="text-lg"><Link href={`/testler/${quiz.slug}`} className="hover:text-violet-700 dark:hover:text-violet-300">{quiz.title}</Link></CardTitle>
                  <CardDescription>{quiz.duration_minutes} dakika · {quiz.kind === "deneme" ? "Deneme" : "Konu Testi"}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
                  <span className="line-clamp-2">{quiz.description}</span>
                  <Link href={`/testler/${quiz.slug}`} aria-label={`${quiz.title} testini çöz`} className="shrink-0 rounded-full bg-violet-100 p-2 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><ArrowRight className="h-4 w-4" /></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <Card className="stat-card rounded-2xl border bg-card shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 sm:p-5">
        <div>
          <CardDescription className="text-xs font-semibold sm:text-sm">{title}</CardDescription>
          <CardTitle className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</CardTitle>
        </div>
        <div className="rounded-xl bg-violet-100 p-2.5 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{icon}</div>
      </CardHeader>
    </Card>
  );
}
