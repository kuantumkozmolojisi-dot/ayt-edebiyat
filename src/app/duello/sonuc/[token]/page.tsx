import Link from "next/link";
import { notFound } from "next/navigation";
import { Award, BookOpen, Swords, Trophy } from "lucide-react";
import { createAppwriteAdminClient, APPWRITE_DATABASE_ID, Query, TablesDB } from "@/lib/appwrite/server";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Düello Sonucu | NETROTA",
  description: "NETROTA canlı düello sonuç kartı.",
  robots: { index: false, follow: false },
};

type Row = Record<string, any> & { $id: string };

export default async function DuelResultPage({ params: paramsPromise }: { params: Promise<{ token: string }> }) {
  const params = await paramsPromise;
  const token = String(params.token ?? "").trim();
  if (!/^[a-f0-9]{48}$/i.test(token)) notFound();

  const db = new TablesDB(createAppwriteAdminClient());
  const matches = await db.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "duel_rooms",
    queries: [
      Query.equal("share_token", token),
      Query.equal("share_enabled", true),
      Query.equal("status", "completed"),
      Query.limit(1),
    ],
  });
  const room = matches.rows[0] as unknown as Row | undefined;
  if (!room) notFound();

  const [playersResult, answersResult] = await Promise.all([
    db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "duel_players",
      queries: [Query.equal("room_id", room.$id), Query.limit(100)],
    }),
    db.listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId: "duel_answers",
      queries: [Query.equal("room_id", room.$id), Query.limit(500)],
    }),
  ]);
  const players = playersResult.rows as unknown as Row[];
  const answers = answersResult.rows as unknown as Row[];
  const ranking = players.map((player) => {
    const own = answers.filter((answer) => answer.user_id === player.user_id);
    return {
      name: String(player.display_name || "Oyuncu"),
      score: own.reduce((sum, answer) => sum + Number(answer.points_awarded || 0), 0),
      correct: own.filter((answer) => answer.is_correct).length,
      totalTime: own.reduce((sum, answer) => sum + Number(answer.time_taken_ms || 0), 0),
      hasLeft: Boolean(player.has_left),
      userId: String(player.user_id),
    };
  }).sort((a, b) => Number(a.hasLeft) - Number(b.hasLeft) || b.score - a.score || a.totalTime - b.totalTime);

  const top = ranking[0];
  const draw = ranking.length > 1 && ranking[0].score === ranking[1].score && ranking[0].totalTime === ranking[1].totalTime;
  const title = draw ? "Maç berabere tamamlandı" : "Düello tamamlandı";
  const formattedDate = new Date(String(room.completed_at || room.started_at || room.$createdAt)).toLocaleString("tr-TR", {
    dateStyle: "long", timeStyle: "short",
  });

  return (
    <main className="mx-auto max-w-3xl space-y-6 py-8">
      <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">
        <div className="bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-700 px-6 py-8 text-center text-white sm:px-10">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Trophy className="size-7" /></div>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[.2em] text-violet-100">NETROTA · CANLI DÜELLO</p>
          <h1 className="mt-2 text-3xl font-black">{title}</h1>
          <p className="mt-2 text-sm text-indigo-100">{formattedDate} · {Number(room.question_count)} soru</p>
        </div>
        <div className="space-y-4 p-5 sm:p-8">
          {!draw && top && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center dark:border-amber-400/20 dark:bg-amber-400/10">
              <Award className="mx-auto size-7 text-amber-600 dark:text-amber-300" />
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-200">Kazanan</p>
              <p className="mt-1 text-xl font-black text-amber-950 dark:text-amber-100">{top.name}</p>
            </div>
          )}
          <div className="space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold"><Swords className="size-5 text-violet-600" /> Sıralama</h2>
            {ranking.map((player, index) => (
              <article key={player.userId} className="flex items-center gap-3 rounded-2xl border bg-background p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted font-black">{index + 1}</span>
                <div className="min-w-0 flex-1"><p className="truncate font-bold">{player.name}{player.hasLeft ? " · ayrıldı" : ""}</p><p className="text-xs text-muted-foreground">{player.correct}/{Number(room.question_count)} doğru</p></div>
                <p className="text-xl font-black tabular-nums">{player.score}<span className="ml-1 text-xs font-semibold text-muted-foreground">puan</span></p>
              </article>
            ))}
          </div>
          <Link href="/oyunlar/duello" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"><BookOpen className="size-4" /> Yeni düello oluştur</Link>
        </div>
      </section>
    </main>
  );
}
