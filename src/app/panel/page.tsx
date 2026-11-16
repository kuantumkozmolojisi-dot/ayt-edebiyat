import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Kullanıcı Paneli" };

export default async function DashboardPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = createSupabaseServerClient();
  const [{ data: attempts }, { data: bookmarks }, { data: gameScores, count: gameCount }, { data: bestGame }] = await Promise.all([
    supabase.from("attempts").select("id, net, correct_count, wrong_count, blank_count, finished_at, quizzes(title, slug)").eq("user_id", current.user.id).order("started_at", { ascending: false }).limit(20),
    supabase.from("bookmarks").select("id, kind, target_id, created_at").eq("user_id", current.user.id).order("created_at", { ascending: false }).limit(20),
    supabase.from("game_scores").select("id, score, correct_count, question_count, streak_bonus, created_at", { count: "exact" }).eq("user_id", current.user.id).order("created_at", { ascending: false }).limit(10),
    supabase.from("game_scores").select("score").eq("user_id", current.user.id).order("score", { ascending: false }).limit(1).maybeSingle()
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

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Merhaba, {current.profile?.display_name ?? "öğrenci"}</h1>
          <p className="text-muted-foreground">Çözdüğün testler, oyun puanların ve favorilerin burada.</p>
        </div>
        <Link href="/ayarlar" className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent">Profil ve Ayarlar</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Toplam Doğru" value={totals.correct} />
        <Stat title="Toplam Yanlış" value={totals.wrong} />
        <Stat title="Toplam Boş" value={totals.blank} />
        <Stat title="Toplam Net" value={totals.net.toFixed(2)} />
      </div>

      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-semibold">Yazar-Eser Oyunu</h2>
          <Link href="/oyunlar/yazar-eser" className="text-sm underline">Oyuna git</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat title="Oynanan tur" value={gameCount ?? 0} />
          <Stat title="En iyi puan" value={bestGameScore} />
          <Stat title="Son tur puanı" value={gameScores?.[0]?.score ?? 0} />
        </div>
        <div className="space-y-2">
          {(gameScores ?? []).map((game) => (
            <Card key={game.id}>
              <CardContent className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                <span>{new Date(game.created_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}</span>
                <span className="font-semibold">{game.score} puan</span>
                <span className="text-muted-foreground">{game.correct_count}/{game.question_count} doğru · {game.streak_bonus} bonus</span>
              </CardContent>
            </Card>
          ))}
          {!gameScores?.length && <p className="text-sm text-muted-foreground">Henüz eşleştirme oyunu oynamadın.</p>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Son Denemeler</h2>
        <div className="space-y-3">
          {(attempts ?? []).map((attempt: any) => (
            <Card key={attempt.id}>
              <CardHeader>
                <CardTitle className="text-base">{attempt.quizzes?.title}</CardTitle>
                <CardDescription>
                  Net: {Number(attempt.net ?? 0).toFixed(2)} · Doğru: {attempt.correct_count} · Yanlış: {attempt.wrong_count} · Boş: {attempt.blank_count}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link className="text-sm underline" href={`/testler/${attempt.quizzes?.slug}`}>Testi tekrar çöz</Link>
              </CardContent>
            </Card>
          ))}
          {!attempts?.length && <p className="text-muted-foreground">Henüz test çözmedin.</p>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Favoriler</h2>
        <p className="text-muted-foreground">{bookmarks?.length ?? 0} kayıtlı favori bulunuyor.</p>
      </section>
    </div>
  );
}

function Stat({ title, value }: { title: string; value: number | string }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}
