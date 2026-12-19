import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { ChartNoAxesCombined, Flame, Target, Clock3, Trophy, BookOpen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { getTopics } from "@/lib/queries";
import { Query, TablesDB } from "node-appwrite";

export const metadata = { title: "İstatistiklerim" };
export const dynamic = "force-dynamic";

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
function Metric({ title, value, note, icon }: { title: string; value: string; note: string; icon: React.ReactNode }) {
  return <Card><CardHeader className="pb-2"><CardDescription className="flex items-center gap-2">{icon}{title}</CardDescription><CardTitle className="text-3xl tabular-nums">{value}</CardTitle></CardHeader><CardContent><p className="text-xs text-muted-foreground">{note}</p></CardContent></Card>;
}

export default async function StatisticsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");
  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const userId = current.user.id;
  const [attemptResponse, activityResponse, gameResponse, topics] = await Promise.all([
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "quiz_attempts", queries: [Query.equal("user_id", userId), Query.orderDesc("completed_at"), Query.limit(100)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "activity_days", queries: [Query.equal("user_id", userId), Query.orderAsc("activity_date"), Query.limit(370)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "game_scores", queries: [Query.equal("user_id", userId), Query.orderDesc("created_at"), Query.limit(100)] }),
    getTopics(),
  ]);

  const attempts = attemptResponse.rows ?? [];
  const attemptIds = attempts.map((attempt: any) => attempt.$id);
  const answerResponse = attemptIds.length ? await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "attempt_answers",
    queries: [Query.equal("attempt_id", attemptIds), Query.limit(100)],
  }) : { rows: [] as any[] };

  const answerRows = answerResponse.rows ?? [];
  const totals = attempts.reduce((sum: any, attempt: any) => ({
    correct: sum.correct + Number(attempt.correct_count ?? 0),
    wrong: sum.wrong + Number(attempt.wrong_count ?? 0),
    blank: sum.blank + Number(attempt.blank_count ?? 0),
    net: sum.net + Number(attempt.net ?? 0),
    seconds: sum.seconds + Number(attempt.elapsed_seconds ?? 0),
  }), { correct: 0, wrong: 0, blank: 0, net: 0, seconds: 0 });

  const questionTotal = totals.correct + totals.wrong + totals.blank;
  const accuracy = questionTotal ? Math.round(totals.correct / questionTotal * 100) : 0;
  const averageNet = attempts.length ? totals.net / attempts.length : 0;
  const activities = activityResponse.rows ?? [];
  const activitySet = new Set(activities.map((item: any) => String(item.activity_date)));
  const today = turkeyDate(new Date());
  let streakCursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activitySet.has(streakCursor)) {
    streak += 1;
    streakCursor = shiftDate(streakCursor, -1);
  }

  const dailyQuestionCounts = new Map<string, number>();
  for (const attempt of attempts as any[]) {
    if (!attempt.completed_at) continue;
    const day = turkeyDate(new Date(attempt.completed_at));
    const count = Number(attempt.correct_count ?? 0) + Number(attempt.wrong_count ?? 0) + Number(attempt.blank_count ?? 0);
    dailyQuestionCounts.set(day, (dailyQuestionCounts.get(day) ?? 0) + count);
  }
  const last14Days = Array.from({ length: 14 }, (_, index) => {
    const date = shiftDate(today, index - 13);
    return { date, count: dailyQuestionCounts.get(date) ?? 0, active: activitySet.has(date) };
  });
  const maxDaily = Math.max(1, ...last14Days.map((item) => item.count));

  const topicById = new Map(topics.map((topic: any) => [topic.id, topic]));
  const questionIds = [...new Set(answerRows.map((answer: any) => answer.question_id))].filter(Boolean);
  const questionRows = await Promise.all(questionIds.map((id: string) =>
    tables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: id }).catch(() => null)
  ));
  const questionById = new Map(questionRows.filter(Boolean).map((question: any) => [question.$id, question]));
  const topicStats = new Map<string, { title: string; total: number; correct: number }>();
  for (const answer of answerRows as any[]) {
    const question = questionById.get(answer.question_id) as any;
    const topic = question?.topic_id ? topicById.get(question.topic_id) as any : null;
    if (!topic) continue;
    const stat = topicStats.get(topic.id) ?? { title: topic.title, total: 0, correct: 0 };
    stat.total += 1;
    if (answer.is_correct) stat.correct += 1;
    topicStats.set(topic.id, stat);
  }
  const weakestTopics = Array.from(topicStats.entries())
    .map(([id, stat]) => ({ id, ...stat, accuracy: Math.round(stat.correct / stat.total * 100) }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 6);

  const games = gameResponse.rows ?? [];
  const bestGame = games.reduce((best: number, game: any) => Math.max(best, Number(game.score ?? 0)), 0);

  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <PageHeading eyebrow="KİŞİSEL ÇALIŞMA RAPORU" title="İstatistiklerim" description="Çalışma düzenini, test performansını ve zaman içindeki gelişimini takip et." icon={<ChartNoAxesCombined />} meta="Appwrite · Kişisel verilerin yalnızca hesabına açık" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric title="Çözülen test" value={String(attemptResponse.total ?? attempts.length)} note="Tamamlanmış test oturumları" icon={<Target className="size-4" />} />
        <Metric title="Doğruluk" value={`%${accuracy}`} note={`${totals.correct} doğru · ${totals.wrong} yanlış · ${totals.blank} boş`} icon={<Target className="size-4" />} />
        <Metric title="Ortalama net" value={averageNet.toFixed(2)} note="Test başına ortalama" icon={<ChartNoAxesCombined className="size-4" />} />
        <Metric title="Çalışma serisi" value={`${streak} gün`} note={`${activitySet.size} farklı aktif gün`} icon={<Flame className="size-4" />} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Metric title="Toplam çözülen soru" value={questionTotal.toLocaleString("tr-TR")} note="Kaydedilmiş tüm testlerden" icon={<BookOpenIcon />} />
        <Metric title="Toplam çalışma süresi" value={formatDuration(totals.seconds)} note="Testlerde geçirilen süre" icon={<Clock3 className="size-4" />} />
        <Metric title="Oyun rekoru" value={bestGame.toLocaleString("tr-TR")} note={`${games.length} kaydedilmiş oyun`} icon={<Trophy className="size-4" />} />
      </div>

      <Card>
        <CardHeader><CardTitle>Son 14 gün</CardTitle><CardDescription>Günlük çözdüğün soru sayısı ve aktif çalışma günleri.</CardDescription></CardHeader>
        <CardContent className="grid grid-cols-7 gap-2 sm:grid-cols-14">
          {last14Days.map((day) => <div key={day.date} className="space-y-2 text-center">
            <div className="flex h-24 items-end justify-center rounded-lg bg-muted/60 p-1">
              <div className="w-full rounded-md bg-violet-600" style={{ height: `${Math.max(day.count ? 8 : 2, day.count / maxDaily * 100)}%`, opacity: day.count ? 1 : 0.14 }} />
            </div>
            <p className="text-[10px] text-muted-foreground">{day.date.slice(8)}</p>
            <p className="text-[10px] font-semibold tabular-nums">{day.count}</p>
          </div>)}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Geliştirmen gereken konular</CardTitle><CardDescription>Yanlış cevaplarına göre doğruluk yüzdesi en düşük konular.</CardDescription></CardHeader>
        <CardContent>
          {weakestTopics.length ? <div className="space-y-4">{weakestTopics.map((topic) => <div key={topic.id} className="space-y-1.5">
            <div className="flex items-center justify-between gap-3 text-sm"><span className="font-semibold">{topic.title}</span><span className="tabular-nums text-muted-foreground">%{topic.accuracy} · {topic.total} cevap</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-violet-600" style={{ width: `${topic.accuracy}%` }} /></div>
          </div>)}</div> : <p className="text-sm text-muted-foreground">Konu bazlı analiz için birkaç test çözmen yeterli.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Son testlerin</CardTitle><CardDescription>En son tamamladığın test oturumları.</CardDescription></CardHeader>
        <CardContent>
          {attempts.length ? <div className="divide-y">{attempts.slice(0, 10).map((attempt: any, index: number) => <div key={attempt.$id} className="flex items-center justify-between gap-3 py-3 text-sm">
            <div><p className="font-semibold">{index + 1}. test</p><p className="text-xs text-muted-foreground">{attempt.completed_at ? new Date(attempt.completed_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" }) : "Tarih yok"}</p></div>
            <div className="text-right"><p className="font-bold tabular-nums">{Number(attempt.net ?? 0).toFixed(2)} net</p><p className="text-xs text-muted-foreground">{attempt.correct_count} doğru · {attempt.wrong_count} yanlış · {attempt.blank_count} boş</p></div>
          </div>)}</div> : <p className="text-sm text-muted-foreground">Henüz kaydedilmiş test sonucun yok.</p>}
        </CardContent>
      </Card>
    </div>
  );
}

function BookOpenIcon() {
  return <BookOpen className="size-4" />;
}
