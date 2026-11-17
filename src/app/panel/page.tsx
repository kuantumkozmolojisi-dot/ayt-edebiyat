import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookMarked, CalendarCheck2, Flame, Gamepad2, Target } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Kullanıcı Paneli" };

function dateInIstanbul(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(date);
}

export default async function DashboardPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/panel");

  const supabase = createSupabaseServerClient();
  const [{ data: attempts, count: attemptCount }, { data: bookmarks }, { data: gameScores, count: gameCount }, { data: bestGame }, { data: activityDays }, { data: progress }, { count: topicCount }] = await Promise.all([
    supabase.from("attempts").select("id, net, correct_count, wrong_count, blank_count, finished_at, quizzes(title, slug)", { count: "exact" }).eq("user_id", current.user.id).order("started_at", { ascending: false }).limit(20),
    supabase.from("bookmarks").select("id, kind, target_id, created_at").eq("user_id", current.user.id).order("created_at", { ascending: false }).limit(30),
    supabase.from("game_scores").select("id, score, correct_count, question_count, streak_bonus, created_at", { count: "exact" }).eq("user_id", current.user.id).order("created_at", { ascending: false }).limit(10),
    supabase.from("game_scores").select("score").eq("user_id", current.user.id).order("score", { ascending: false }).limit(1).maybeSingle(),
    supabase.from("user_activity_days").select("activity_date").eq("user_id", current.user.id).order("activity_date", { ascending: false }).limit(90),
    supabase.from("progress").select("topic_id, status").eq("user_id", current.user.id),
    supabase.from("topics").select("id", { count: "exact", head: true }).eq("published", true)
  ]);

  const totals = (attempts ?? []).reduce(
    (acc, attempt) => ({
      correct: acc.correct + (attempt.correct_count ?? 0),
      wrong: acc.wrong + (attempt.wrong_count ?? 0),
      blank: acc.blank + (attempt.blank_count ?? 0),
      net: acc.net + Number(attempt.net ?? 0)
    }),
    { correct: 0, wrong: 0, blank: 0, net: 0 }
  );

  const savedBookmarks = bookmarks ?? [];
  const idsFor = (kind: string) => savedBookmarks.filter((item) => item.kind === kind).map((item) => item.target_id);
  const [topics, authors, works, movements, glossary] = await Promise.all([
    idsFor("topic").length ? supabase.from("topics").select("id,title,slug").in("id", idsFor("topic")) : Promise.resolve({ data: [] }),
    idsFor("author").length ? supabase.from("authors").select("id,name,slug").in("id", idsFor("author")) : Promise.resolve({ data: [] }),
    idsFor("work").length ? supabase.from("works").select("id,title,slug").in("id", idsFor("work")) : Promise.resolve({ data: [] }),
    idsFor("movement").length ? supabase.from("movements").select("id,name,slug").in("id", idsFor("movement")) : Promise.resolve({ data: [] }),
    idsFor("glossary").length ? supabase.from("glossary").select("id,term,slug").in("id", idsFor("glossary")) : Promise.resolve({ data: [] })
  ]);

  const bookmarkDetails = new Map<string, { title: string; href: string }>();
  for (const item of topics.data ?? []) bookmarkDetails.set(item.id, { title: item.title, href: `/konular/${item.slug}` });
  for (const item of authors.data ?? []) bookmarkDetails.set(item.id, { title: item.name, href: `/yazarlar/${item.slug}` });
  for (const item of works.data ?? []) bookmarkDetails.set(item.id, { title: item.title, href: `/eserler/${item.slug}` });
  for (const item of movements.data ?? []) bookmarkDetails.set(item.id, { title: item.name, href: `/akimlar/${item.slug}` });
  for (const item of glossary.data ?? []) bookmarkDetails.set(item.id, { title: item.term, href: `/sozluk#${item.slug}` });

  const completedTopics = (progress ?? []).filter((item) => item.status === "completed").length;
  const topicProgress = topicCount ? Math.min(100, Math.round((completedTopics / topicCount) * 100)) : 0;
  const bestGameScore = bestGame?.score ?? 0;

  const today = dateInIstanbul(new Date());
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${today}T12:00:00Z`);
    date.setUTCDate(date.getUTCDate() - (6 - index));
    return date.toISOString().slice(0, 10);
  });
  const activeDates = new Set((activityDays ?? []).map((item) => item.activity_date));
  const weekActivity = weekDates.map((date) => ({
    date,
    active: activeDates.has(date),
    label: new Intl.DateTimeFormat("tr-TR", { weekday: "short", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`))
  }));
  let streak = 0;
  const streakCursor = new Date(`${today}T12:00:00Z`);
  while (activeDates.has(streakCursor.toISOString().slice(0, 10))) {
    streak += 1;
    streakCursor.setUTCDate(streakCursor.getUTCDate() - 1);
  }

  return (
    <div className="space-y-8 pb-8">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-700 p-6 text-white shadow-lg shadow-indigo-950/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-sm font-semibold text-white/75">Çalışma merkezine hoş geldin</p>
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Merhaba, {current.profile?.display_name ?? "öğrenci"}!</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/80">Bugünkü küçük adımlar, sınav günündeki büyük farkı oluşturur. Nereden devam edeceğini aşağıdan seç.</p>
          </div>
          <Link href="/ayarlar" className="rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold backdrop-blur transition hover:bg-white/20">Profil ve ayarlar</Link>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-3">
          <Link href="/konular" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-indigo-800 shadow-sm transition hover:bg-indigo-50">Konu çalış <ArrowRight className="h-4 w-4" /></Link>
          <Link href="/testler" className="inline-flex items-center gap-2 rounded-xl border border-white/35 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"><Target className="h-4 w-4" /> Test çöz</Link>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Doğru cevap" value={totals.correct} detail="Son 20 testte" />
        <Stat title="Yanlış cevap" value={totals.wrong} detail="Son 20 testte" />
        <Stat title="Boş soru" value={totals.blank} detail="Son 20 testte" />
        <Stat title="Net toplamı" value={totals.net.toFixed(2)} detail="Son 20 testte" />
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="rounded-2xl">
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <div><CardTitle className="flex items-center gap-2"><CalendarCheck2 className="h-5 w-5 text-violet-600" /> Haftalık çalışma takibi</CardTitle><CardDescription>Son 7 gündeki çalışma günlerin</CardDescription></div>
              <div className="text-right"><p className="text-2xl font-extrabold tabular-nums">{streak}</p><p className="text-xs text-muted-foreground">günlük seri</p></div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {weekActivity.map((day) => (
                <div key={day.date} className="flex flex-col items-center gap-2">
                  <span className="text-xs font-medium capitalize text-muted-foreground">{day.label}</span>
                  <div aria-label={`${day.date}: ${day.active ? "çalışıldı" : "çalışılmadı"}`} className={`flex h-10 w-full max-w-12 items-center justify-center rounded-xl border ${day.active ? "border-violet-300 bg-violet-100 text-violet-700 dark:border-violet-400/30 dark:bg-violet-400/15 dark:text-violet-200" : "bg-muted/60 text-muted-foreground"}`}>
                    {day.active ? <Flame className="h-4 w-4" /> : <span className="text-xs">—</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Konu ilerlemen</span>
              <strong>{completedTopics}/{topicCount ?? 0} konu · %{topicProgress}</strong>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-gradient-to-r from-violet-600 to-sky-500 transition-all" style={{ width: `${topicProgress}%` }} /></div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl">
          <CardHeader><CardTitle className="flex items-center gap-2"><Gamepad2 className="h-5 w-5 text-violet-600" /> Yazar–eser oyunu</CardTitle><CardDescription>Oyun performansın</CardDescription></CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            <MiniStat label="Oynanan tur" value={gameCount ?? 0} />
            <MiniStat label="En iyi puan" value={bestGameScore} />
            <div className="col-span-2 rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Son turun</p><p className="mt-1 text-xl font-bold">{gameScores?.[0]?.score ?? 0} puan</p></div>
            <Link href="/oyunlar/yazar-eser" className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90">Oyuna devam et <ArrowRight className="h-4 w-4" /></Link>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2"><div><h2 className="text-xl font-bold">Son denemelerin</h2><p className="text-sm text-muted-foreground">Toplam {attemptCount ?? 0} kayıtlı test · Son 20 kayıt gösteriliyor</p></div><Link href="/istatistikler" className="text-sm font-semibold text-primary hover:underline">Tüm istatistikler</Link></div>
        <div className="space-y-3">
          {(attempts ?? []).map((attempt: any) => (
            <Card key={attempt.id} className="rounded-2xl">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0"><p className="truncate font-semibold">{attempt.quizzes?.title ?? "Test"}</p><p className="mt-1 text-xs text-muted-foreground">{attempt.finished_at ? new Date(attempt.finished_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" }) : "Tarih bilgisi yok"}</p></div>
                <div className="flex flex-wrap items-center gap-3 text-sm"><span className="font-bold text-violet-700 dark:text-violet-300">{Number(attempt.net ?? 0).toFixed(2)} net</span><span className="text-muted-foreground">{attempt.correct_count}D · {attempt.wrong_count}Y · {attempt.blank_count}B</span></div>
                {attempt.quizzes?.slug ? <Link aria-label={`${attempt.quizzes.title} testini tekrar çöz`} href={`/testler/${attempt.quizzes.slug}`} className="rounded-lg border p-2 hover:bg-accent"><ArrowRight className="h-4 w-4" /></Link> : null}
              </CardContent>
            </Card>
          ))}
          {!attempts?.length && <EmptyState text="Henüz test çözmedin. İlk testini çözerek gelişimini takip etmeye başla." href="/testler" label="Testleri keşfet" />}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3"><div><h2 className="text-xl font-bold">Favori içeriklerin</h2><p className="text-sm text-muted-foreground">Kaydettiğin konu, yazar ve eserleri buradan açabilirsin.</p></div><span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{savedBookmarks.length} kayıt</span></div>
        {savedBookmarks.length ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedBookmarks.map((bookmark) => {
              const detail = bookmarkDetails.get(bookmark.target_id);
              const title = detail?.title ?? (bookmark.kind === "question" ? "Kaydedilmiş soru" : "İçerik artık mevcut değil");
              const href = detail?.href ?? (bookmark.kind === "question" ? "/yanlislarim" : "/konular");
              return <Link key={bookmark.id} href={href} className="group flex items-center gap-3 rounded-2xl border bg-card p-4 transition hover:-translate-y-0.5 hover:border-violet-400/60 hover:shadow-md"><span className="rounded-xl bg-violet-100 p-2.5 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><BookMarked className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{title}</span><span className="mt-1 block text-xs text-muted-foreground">{bookmark.kind === "topic" ? "Konu" : bookmark.kind === "author" ? "Yazar" : bookmark.kind === "work" ? "Eser" : bookmark.kind === "movement" ? "Akım" : bookmark.kind === "glossary" ? "Sözlük" : "Soru"}</span></span><ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-1" /></Link>;
            })}
          </div>
        ) : <EmptyState text="Henüz favori eklemedin. Beğendiğin konu ve eserleri favorilerine ekleyerek burada biriktirebilirsin." href="/konular" label="Konulara göz at" />}
      </section>
    </div>
  );
}

function Stat({ title, value, detail }: { title: string; value: number | string; detail: string }) {
  return <Card className="rounded-2xl"><CardHeader className="space-y-1 p-4 sm:p-5"><CardDescription>{title}</CardDescription><CardTitle className="text-3xl tabular-nums">{value}</CardTitle><p className="text-xs text-muted-foreground">{detail}</p></CardHeader></Card>;
}

function MiniStat({ label, value }: { label: string; value: number | string }) {
  return <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-bold tabular-nums">{value}</p></div>;
}

function EmptyState({ text, href, label }: { text: string; href: string; label: string }) {
  return <div className="rounded-2xl border border-dashed p-6 text-center"><p className="text-sm text-muted-foreground">{text}</p><Link href={href} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">{label} <ArrowRight className="h-4 w-4" /></Link></div>;
}
