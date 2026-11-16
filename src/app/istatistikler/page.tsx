import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "İstatistiklerim" };

function turkeyDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  return hours > 0 ? `${hours} sa ${minutes % 60} dk` : `${minutes} dk`;
}

export default async function StatisticsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = createSupabaseServerClient();
  const today = turkeyDate(new Date());
  const firstDay = shiftDate(today, -89);

  const [attemptResult, activityResult, answerResult, gameResult, bestGameResult] = await Promise.all([
    supabase.from("attempts")
      .select("id, correct_count, wrong_count, blank_count, net, duration_seconds, finished_at, quizzes(title, slug)", { count: "exact" })
      .eq("user_id", current.user.id)
      .order("finished_at", { ascending: false })
      .limit(1000),
    supabase.from("user_activity_days")
      .select("activity_date")
      .eq("user_id", current.user.id)
      .gte("activity_date", firstDay)
      .order("activity_date", { ascending: true }),
    supabase.from("answers")
      .select("is_correct, attempts!inner(user_id), questions!inner(topic_id, topics(title))")
      .eq("attempts.user_id", current.user.id)
      .limit(5000),
    supabase.from("game_scores")
      .select("score, created_at", { count: "exact" })
      .eq("user_id", current.user.id)
      .order("created_at", { ascending: false })
      .limit(500),
    supabase.from("game_scores")
      .select("score")
      .eq("user_id", current.user.id)
      .order("score", { ascending: false })
      .limit(1)
      .maybeSingle()
  ]);

  const attempts = attemptResult.data ?? [];
  const activities = activityResult.data ?? [];
  const answers = answerResult.data ?? [];
  const games = gameResult.data ?? [];

  const totals = attempts.reduce((sum, attempt) => ({
    correct: sum.correct + (attempt.correct_count ?? 0),
    wrong: sum.wrong + (attempt.wrong_count ?? 0),
    blank: sum.blank + (attempt.blank_count ?? 0),
    net: sum.net + Number(attempt.net ?? 0),
    seconds: sum.seconds + (attempt.duration_seconds ?? 0)
  }), { correct: 0, wrong: 0, blank: 0, net: 0, seconds: 0 });

  const questionTotal = totals.correct + totals.wrong + totals.blank;
  const accuracy = questionTotal ? Math.round((totals.correct / questionTotal) * 100) : 0;
  const activitySet = new Set(activities.map((item) => item.activity_date));
  const activeDays = activitySet.size;
  let streakCursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activitySet.has(streakCursor)) {
    streak += 1;
    streakCursor = shiftDate(streakCursor, -1);
  }

  const dailyCounts = new Map<string, number>();
  for (const attempt of attempts) {
    if (!attempt.finished_at) continue;
    const day = turkeyDate(new Date(attempt.finished_at));
    dailyCounts.set(day, (dailyCounts.get(day) ?? 0) + attempt.correct_count + attempt.wrong_count + attempt.blank_count);
  }
  const last14Days = Array.from({ length: 14 }, (_, index) => {
    const date = shiftDate(today, index - 13);
    return { date, count: dailyCounts.get(date) ?? 0 };
  });
  const maxDaily = Math.max(1, ...last14Days.map((item) => item.count));
  const last10Performance = attempts.slice(0, 10).reverse().map((attempt, index) => {
    const total = attempt.correct_count + attempt.wrong_count + attempt.blank_count;
    return { label: "Test " + (index + 1), accuracy: total ? Math.round((attempt.correct_count / total) * 100) : 0 };
  });

  const topicMap = new Map<string, { total: number; correct: number }>();
  for (const answer of answers as any[]) {
    const question = Array.isArray(answer.questions) ? answer.questions[0] : answer.questions;
    const topic = question?.topics;
    const title = (Array.isArray(topic) ? topic[0]?.title : topic?.title) ?? "Konu etiketi bulunmayan sorular";
    const currentTopic = topicMap.get(title) ?? { total: 0, correct: 0 };
    currentTopic.total += 1;
    if (answer.is_correct) currentTopic.correct += 1;
    topicMap.set(title, currentTopic);
  }
  const topicStats = Array.from(topicMap.entries())
    .map(([title, value]) => ({ title, ...value, accuracy: Math.round((value.correct / value.total) * 100) }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 8);

  const correctPct = questionTotal ? (totals.correct / questionTotal) * 100 : 0;
  const wrongPct = questionTotal ? (totals.wrong / questionTotal) * 100 : 0;
  const donutStyle = {
    background: questionTotal
      ? `conic-gradient(#16a34a 0 ${correctPct}%, #ef4444 ${correctPct}% ${correctPct + wrongPct}%, #a1a1aa ${correctPct + wrongPct}% 100%)`
      : "conic-gradient(#e5e7eb 0 100%)"
  };

  const recentActiveDays = Array.from({ length: 90 }, (_, index) => shiftDate(today, index - 89));
  const bestGame = bestGameResult.data?.score ?? 0;
  const averageNet = attempts.length ? totals.net / attempts.length : 0;

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">Kişisel çalışma raporu</p>
        <h1 className="text-3xl font-bold sm:text-4xl">İstatistiklerim</h1>
        <p className="max-w-2xl text-muted-foreground">
          Çalışma düzenini, test performansını ve zaman içindeki gelişimini takip et. Veriler yalnızca bu hesaba aittir.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Metric title="Çözülen soru" value={questionTotal.toLocaleString("tr-TR")} detail="Kaydedilmiş testlerde" />
        <Metric title="Tamamlanan test" value={(attemptResult.count ?? attempts.length).toLocaleString("tr-TR")} detail="Toplam test denemesi" />
        <Metric title="Aktif çalışma günü" value={activeDays.toLocaleString("tr-TR")} detail="İlk açılıştan itibaren kaydedilir" />
        <Metric title="Doğru oranı" value={`%${accuracy}`} detail={`${totals.correct} doğru / ${questionTotal} soru`} />
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Doğru – yanlış – boş dağılımı</CardTitle>
            <CardDescription>Çözdüğün testlerdeki tüm kayıtlı cevapların</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6 sm:flex-row sm:justify-around">
            <div className="relative h-44 w-44 shrink-0 rounded-full" style={donutStyle} role="img" aria-label={`Doğru yüzde ${Math.round(correctPct)}, yanlış yüzde ${Math.round(wrongPct)}, boş yüzde ${questionTotal ? Math.round((totals.blank / questionTotal) * 100) : 0}`}>
              <div className="absolute inset-5 flex flex-col items-center justify-center rounded-full bg-background">
                <span className="text-3xl font-bold tabular-nums">%{accuracy}</span>
                <span className="text-xs text-muted-foreground">Doğru oranı</span>
              </div>
            </div>
            <div className="w-full max-w-xs space-y-4">
              <Legend color="bg-green-600" label="Doğru" value={totals.correct} total={questionTotal} />
              <Legend color="bg-red-500" label="Yanlış" value={totals.wrong} total={questionTotal} />
              <Legend color="bg-zinc-400" label="Boş" value={totals.blank} total={questionTotal} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Çalışma özeti</CardTitle>
            <CardDescription>Bugüne kadar kaydedilen toplamlar</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <MiniMetric label="Toplam net" value={totals.net.toFixed(2)} />
            <MiniMetric label="Ortalama net / test" value={averageNet.toFixed(2)} />
            <MiniMetric label="Çalışma süresi" value={formatDuration(totals.seconds)} />
            <MiniMetric label="Günlük seri" value={`${streak} gün`} />
            <MiniMetric label="Oyun turu" value={(gameResult.count ?? games.length).toLocaleString("tr-TR")} />
            <MiniMetric label="En iyi oyun puanı" value={bestGame.toLocaleString("tr-TR")} />
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Son 14 günde soru çözümün</CardTitle>
          <CardDescription>Her sütun bir günü, yüksekliği çözdüğün soru sayısını gösterir</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid h-48 items-end gap-1 sm:gap-2" style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}>
            {last14Days.map((item) => (
              <div key={item.date} className="flex h-full min-w-0 flex-col items-center justify-end gap-2">
                <span className="text-[10px] tabular-nums text-muted-foreground">{item.count || ""}</span>
                <div className="flex h-32 w-full items-end overflow-hidden rounded-t-md bg-muted">
                  <div className="w-full rounded-t-md bg-primary" style={{ height: `${item.count ? Math.max(5, (item.count / maxDaily) * 100) : 0}%` }} />
                </div>
                <span className="text-[9px] text-muted-foreground sm:text-[10px]">{item.date.slice(8, 10)}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Tarihler Türkiye saatine göre hesaplanır.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Başarı gelişimin</CardTitle>
          <CardDescription>Son 10 testteki doğru cevap yüzdelerin; sütun yükseldikçe başarı oranın artıyor</CardDescription>
        </CardHeader>
        <CardContent>
          {last10Performance.length ? (
            <div className="flex h-44 items-end gap-2 sm:gap-3">
              {last10Performance.map((item, index) => (
                <div key={item.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-[10px] tabular-nums text-muted-foreground">%{item.accuracy}</span>
                  <div className="flex h-32 w-full items-end overflow-hidden rounded-t-md bg-muted">
                    <div className="w-full rounded-t-md bg-emerald-600" style={{ height: `${item.accuracy}%` }} />
                  </div>
                  <span className="text-[9px] text-muted-foreground sm:text-[10px]">{index + 1}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">Başarı gelişimini görmek için önce bir test tamamla.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>90 günlük çalışma takvimi</CardTitle>
          <CardDescription>Giriş yaptığın günler işaretlenir. Aynı gün içindeki tekrar girişler tek gün sayılır.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-10 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))]">
            {recentActiveDays.map((date) => {
              const active = activitySet.has(date);
              return <div key={date} title={`${date}: ${active ? "Aktif gün" : "Kayıt yok"}`} aria-label={`${date}: ${active ? "Aktif gün" : "Kayıt yok"}`} className={`aspect-square rounded-sm border ${active ? "border-primary bg-primary" : "border-border bg-muted/60"}`} />;
            })}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span>Son 90 gün</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm border bg-muted/60" /> Aktif değil</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-3 w-3 rounded-sm bg-primary" /> Aktif gün</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Konu performansı</CardTitle>
          <CardDescription>Yanıtları konu bilgisiyle eşleşen sorulardaki doğruluk oranı</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {topicStats.length ? topicStats.map((topic) => (
            <div key={topic.title} className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-medium">{topic.title}</span>
                <span className="tabular-nums text-muted-foreground">{topic.correct}/{topic.total} doğru · %{topic.accuracy}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                <div className="h-full rounded-full bg-primary" style={{ width: `${topic.accuracy}%` }} />
              </div>
            </div>
          )) : (
            <p className="text-sm text-muted-foreground">Konu bazlı analiz için henüz yeterli cevap kaydı yok. Test çözdükçe bu alan otomatik dolacak.</p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Çalışma önerisi</CardTitle>
          <CardDescription>İstatistiklerinden hareketle küçük bir sonraki adım</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          {questionTotal === 0 ? (
            <p>İlk testini çözerek kişisel performans geçmişini oluşturmaya başlayabilirsin.</p>
          ) : topicStats.length ? (
            <p><strong>{[...topicStats].sort((a, b) => a.accuracy - b.accuracy)[0].title}</strong> konusunda tekrar yapıp ardından kısa bir test çöz. Böylece gelişimini bir sonraki raporda karşılaştırabilirsin.</p>
          ) : (
            <p>Test çözmeye devam et. Cevaplar konu etiketleriyle eşleştikçe hangi alanlarda güçlenmen gerektiğini göstereceğiz.</p>
          )}
          <p className="text-xs text-muted-foreground">Not: Aktif gün takibi bu özellik yayına girdikten sonra başlar; önceki ziyaretler geriye dönük kaydedilemez.</p>
          {attempts.length === 1000 && <p className="text-xs text-muted-foreground">Grafik hesaplamaları son 1.000 test kaydını temel alıyor.</p>}
        </CardContent>
      </Card>
    </div>
  );
}

function Metric({ title, value, detail }: { title: string; value: string; detail: string }) {
  return <Card><CardHeader className="gap-1"><CardDescription>{title}</CardDescription><CardTitle className="text-3xl tabular-nums">{value}</CardTitle><p className="text-xs text-muted-foreground">{detail}</p></CardHeader></Card>;
}

function MiniMetric({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg bg-muted/60 p-3"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-xl font-semibold tabular-nums">{value}</p></div>;
}

function Legend({ color, label, value, total }: { color: string; label: string; value: number; total: number }) {
  const percent = total ? Math.round((value / total) * 100) : 0;
  return <div className="flex items-center justify-between gap-3 text-sm"><span className="inline-flex items-center gap-2"><span className={`h-3 w-3 rounded-sm ${color}`} />{label}</span><span className="tabular-nums font-medium">{value} <span className="text-muted-foreground">(%{percent})</span></span></div>;
}
