import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight, Award, Bookmark, BookOpen, CheckCircle2,
  Clock3, Gamepad2, Settings2, Target, XCircle
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Kullanıcı Paneli" };

export default async function DashboardPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = createSupabaseServerClient();
  const [
    { data: attempts },
    { data: bookmarks, count: bookmarkCount },
    { data: gameScores, count: gameCount },
    { data: bestGame }
  ] = await Promise.all([
    supabase.from("attempts")
      .select("id, net, correct_count, wrong_count, blank_count, finished_at, quizzes(title, slug)")
      .eq("user_id", current.user.id)
      .order("started_at", { ascending: false })
      .limit(20),
    supabase.from("bookmarks")
      .select("id, kind, target_id, created_at", { count: "exact" })
      .eq("user_id", current.user.id)
      .order("created_at", { ascending: false })
      .limit(20),
    supabase.from("game_scores")
      .select("id, score, correct_count, question_count, streak_bonus, created_at", { count: "exact" })
      .eq("user_id", current.user.id)
      .order("created_at", { ascending: false })
      .limit(10),
    supabase.from("game_scores")
      .select("score")
      .eq("user_id", current.user.id)
      .order("score", { ascending: false })
      .limit(1)
      .maybeSingle()
  ]);

  const totals = (attempts ?? []).reduce(
    (acc, attempt) => ({
      correct: acc.correct + attempt.correct_count,
      wrong: acc.wrong + attempt.wrong_count,
      blank: acc.blank + attempt.blank_count,
      net: acc.net + Number(attempt.net ?? 0)
    }),
    { correct: 0, wrong: 0, blank: 0, net: 0 }
  );

  const bestGameScore = bestGame?.score ?? 0;
  const displayName = current.profile?.display_name || "Öğrenci";
  const initial = displayName.trim().charAt(0).toLocaleUpperCase("tr-TR") || "Ö";
  const emailConfirmed = Boolean(current.user.email_confirmed_at);

  return (
    <div className="space-y-8">
      <section className="hero-panel relative isolate overflow-hidden rounded-3xl border p-5 sm:p-8">
        <div aria-hidden="true" className="hero-orb hero-orb-one" />
        <div aria-hidden="true" className="hero-orb hero-orb-two" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-2xl font-extrabold text-white shadow-lg shadow-violet-600/20">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-violet-700 dark:text-violet-300">Kişisel çalışma alanın</p>
              <h1 className="mt-1 truncate text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-3xl">
                Merhaba, {displayName}
              </h1>
              <p className="mt-1 truncate text-sm text-slate-600 dark:text-slate-300">{current.user.email}</p>
              <span className={"mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold " + (emailConfirmed
                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200"
                : "bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-200")}>
                {emailConfirmed ? "E-posta doğrulandı" : "E-posta doğrulaması bekleniyor"}
              </span>
            </div>
          </div>
          <Link href="/ayarlar" className={buttonVariants({ variant: "outline", className: "rounded-xl bg-white/70 dark:bg-slate-950/40" })}>
            <Settings2 className="h-4 w-4" /> Profil ve Ayarlar
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Hızlı erişim</p>
          <h2 className="mt-1 text-2xl font-black tracking-tight">Bugün ne çalışmak istersin?</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <QuickLink href="/testler" icon={<Target className="h-5 w-5" />} title="Test çöz" description="Bilgini ölç ve sonuçlarını kaydet." />
          <QuickLink href="/yanlislarim" icon={<BookOpen className="h-5 w-5" />} title="Yanlışlarını incele" description="Eksiklerini gör ve tekrar et." />
          <QuickLink href="/flash-kartlar" icon={<Bookmark className="h-5 w-5" />} title="Flash kartlar" description="Kısa tekrarlarla bilgini pekiştir." />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Son 20 deneme</p>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Çalışma özetin</h2>
          <p className="mt-1 text-sm text-muted-foreground">Aşağıdaki değerler son 20 test denemenden hesaplanır.</p>
        </div>
        <div className="grid gap-3 grid-cols-2 xl:grid-cols-4">
          <Stat title="Doğru" value={totals.correct} icon={<CheckCircle2 />} tone="emerald" />
          <Stat title="Yanlış" value={totals.wrong} icon={<XCircle />} tone="rose" />
          <Stat title="Boş" value={totals.blank} icon={<Clock3 />} tone="amber" />
          <Stat title="Net toplamı" value={totals.net.toFixed(2)} icon={<Award />} tone="violet" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Oyun performansı</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Yazar–eser oyunu</h2>
          </div>
          <Link href="/oyunlar/yazar-eser" className="text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300">
            Oyuna git <ArrowRight className="ml-1 inline h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat title="Oynanan tur" value={gameCount ?? 0} icon={<Gamepad2 />} tone="blue" />
          <Stat title="En iyi puan" value={bestGameScore} icon={<Award />} tone="amber" />
          <Stat title="Favori kayıtların" value={bookmarkCount ?? bookmarks?.length ?? 0} icon={<Bookmark />} tone="violet" />
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-700 dark:text-violet-300">Geçmiş</p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight">Son denemelerin</h2>
          </div>
          <Link href="/testler" className="text-sm font-semibold text-violet-700 hover:underline dark:text-violet-300">Tüm testler <ArrowRight className="ml-1 inline h-4 w-4" /></Link>
        </div>
        <div className="space-y-3">
          {(attempts ?? []).map((attempt: any) => (
            <Card key={attempt.id} className="study-content-card">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{attempt.quizzes?.title ?? "Test"}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {new Date(attempt.finished_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-extrabold tabular-nums">{Number(attempt.net ?? 0).toFixed(2)} net</p>
                  <p className="text-xs text-muted-foreground">{attempt.correct_count} D · {attempt.wrong_count} Y · {attempt.blank_count} B</p>
                </div>
                {attempt.quizzes?.slug ? (
                  <Link href={"/testler/" + attempt.quizzes.slug} className={buttonVariants({ variant: "outline", size: "sm" })}>Tekrar çöz</Link>
                ) : null}
              </CardContent>
            </Card>
          ))}
          {!attempts?.length && (
            <Card className="rounded-2xl border-dashed">
              <CardContent className="flex flex-col items-center gap-2 p-8 text-center">
                <div className="rounded-2xl bg-violet-100 p-3 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200"><BookOpen className="h-6 w-6" /></div>
                <p className="font-bold">Henüz test geçmişin yok</p>
                <p className="max-w-sm text-sm text-muted-foreground">İlk testini çöz. Sonuçların burada birikmeye başlayacak.</p>
                <Link href="/testler" className={buttonVariants({ className: "mt-2" })}>İlk testine başla <ArrowRight className="h-4 w-4" /></Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">Son oyun turların</h2>
          <span className="text-sm text-muted-foreground">{gameCount ?? 0} tur toplam</span>
        </div>
        <div className="space-y-2">
          {(gameScores ?? []).map((game) => (
            <Card key={game.id} className="rounded-2xl">
              <CardContent className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                <span className="text-muted-foreground">{new Date(game.created_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>
                <span className="font-extrabold">{game.score} puan</span>
                <span className="text-muted-foreground">{game.correct_count}/{game.question_count} doğru · {game.streak_bonus} bonus</span>
              </CardContent>
            </Card>
          ))}
          {!gameScores?.length && <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">Henüz oyun turu oynamadın. Yazar–eser eşleştirme oyunuyla başlayabilirsin.</p>}
        </div>
      </section>
    </div>
  );
}

function QuickLink({ href, icon, title, description }: { href: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <Link href={href} className="group rounded-2xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-1 hover:border-violet-300/70 hover:shadow-lg dark:hover:border-violet-400/30">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 transition-transform group-hover:scale-105 dark:bg-violet-400/15 dark:text-violet-200">
        {icon}
      </div>
      <h3 className="font-bold">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
      <span className="mt-3 inline-flex items-center text-xs font-bold text-violet-700 dark:text-violet-300">Aç <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" /></span>
    </Link>
  );
}

function Stat({ title, value, icon, tone }: { title: string; value: number | string; icon: React.ReactNode; tone: "emerald" | "rose" | "amber" | "violet" | "blue" }) {
  const tones = {
    emerald: "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200",
    rose: "bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-200",
    amber: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200",
    blue: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
  };

  return (
    <Card className="rounded-2xl">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 sm:p-5">
        <div className="min-w-0">
          <CardDescription className="text-xs font-semibold sm:text-sm">{title}</CardDescription>
          <CardTitle className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">{value}</CardTitle>
        </div>
        <div className={"flex h-10 w-10 shrink-0 items-center justify-center rounded-xl " + tones[tone]}>
          {icon}
        </div>
      </CardHeader>
    </Card>
  );
}
