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
  const { data: attempts } = await supabase
    .from("attempts")
    .select("id, net, correct_count, wrong_count, blank_count, finished_at, quizzes(title, slug)")
    .eq("user_id", current.user.id)
    .order("started_at", { ascending: false })
    .limit(20);

  const { data: bookmarks } = await supabase
    .from("bookmarks")
    .select("id, kind, target_id, created_at")
    .eq("user_id", current.user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  const totals = (attempts ?? []).reduce(
    (acc, attempt) => ({
      correct: acc.correct + attempt.correct_count,
      wrong: acc.wrong + attempt.wrong_count,
      blank: acc.blank + attempt.blank_count,
      net: acc.net + Number(attempt.net ?? 0)
    }),
    { correct: 0, wrong: 0, blank: 0, net: 0 }
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Merhaba, {current.profile?.display_name ?? "öğrenci"}</h1>
        <p className="text-muted-foreground">Çözülen testler, netlerin ve favorilerin burada.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Toplam Doğru" value={totals.correct} />
        <Stat title="Toplam Yanlış" value={totals.wrong} />
        <Stat title="Toplam Boş" value={totals.blank} />
        <Stat title="Toplam Net" value={totals.net.toFixed(2)} />
      </div>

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
