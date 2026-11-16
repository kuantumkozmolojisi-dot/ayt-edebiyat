import Link from "next/link";
import { redirect } from "next/navigation";
import { Medal, Trophy, Users, Target, BookOpen } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Başarı Sıralaması" };

type Props = { searchParams?: { period?: string; window?: string } };

export default async function LeaderboardPage({ searchParams }: Props) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/giris");

  const periodId = searchParams?.period && /^[0-9a-f-]{36}$/i.test(searchParams.period)
    ? searchParams.period : null;
  const windowKey = ["all", "week", "month"].includes(searchParams?.window ?? "")
    ? searchParams?.window ?? "all" : "all";

  const [{ data: periods, error: periodsError }, { data: leaderboard, error: leaderboardError }] = await Promise.all([
    supabase.from("periods").select("id, name, sort_order").eq("published", true).order("sort_order", { ascending: true }),
    supabase.rpc("get_public_leaderboard", { p_period_id: periodId, p_window: windowKey })
  ]);

  const rows = (leaderboard ?? []) as Array<{
    user_id: string; display_name: string; answered_count: number | string;
    correct_total: number | string; wrong_total: number | string;
    net_total: number | string; accuracy_pct: number | string;
  }>;
  const periodRows = periods ?? [];
  const activePeriod = periodRows.find((period) => period.id === periodId);
  const windowLabel = windowKey === "week" ? "Son 7 gün" : windowKey === "month" ? "Son 30 gün" : "Tüm zamanlar";
  const answered = rows.reduce((sum, row) => sum + Number(row.answered_count), 0);
  const correct = rows.reduce((sum, row) => sum + Number(row.correct_total), 0);

  function href(nextPeriod: string | null, nextWindow: string) {
    const params = new URLSearchParams();
    if (nextPeriod) params.set("period", nextPeriod);
    if (nextWindow !== "all") params.set("window", nextWindow);
    const query = params.toString();
    return query ? `/siralamalar?${query}` : "/siralamalar";
  }

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-indigo-800 to-sky-800 p-6 text-white shadow-xl sm:p-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-indigo-100"><Trophy className="h-4 w-4" /> AYT Edebiyat başarı tablosu</div>
        <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Emek sıralamada karşılık bulsun.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">Dönemlere göre veya genel tabloda diğer öğrencilerle yarış. Sıralama tamamlanmış testlerdeki ilk cevapların üzerinden hesaplanır.</p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><Users className="h-4 w-4" /> Listelenen öğrenci</div><p className="mt-2 text-2xl font-black tabular-nums">{rows.length}</p></div>
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><BookOpen className="h-4 w-4" /> Değerlendirilen cevap</div><p className="mt-2 text-2xl font-black tabular-nums">{answered.toLocaleString("tr-TR")}</p></div>
        <div className="rounded-2xl border bg-card p-4"><div className="flex items-center gap-2 text-sm text-muted-foreground"><Target className="h-4 w-4" /> Doğru cevap</div><p className="mt-2 text-2xl font-black tabular-nums">{correct.toLocaleString("tr-TR")}</p></div>
      </section>

      <section className="rounded-2xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h2 className="font-bold">Sıralamayı filtrele</h2><p className="text-sm text-muted-foreground">Bütün dönemler veya tek bir edebiyat dönemi</p></div>
          <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold">{windowLabel}</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href={href(null, windowKey)} className={`rounded-lg px-3 py-2 text-xs font-semibold ${!periodId ? "bg-violet-700 text-white" : "bg-muted text-muted-foreground"}`}>Genel</Link>
          {periodRows.map((period) => <Link key={period.id} href={href(period.id, windowKey)} className={`rounded-lg px-3 py-2 text-xs font-semibold ${periodId === period.id ? "bg-violet-700 text-white" : "bg-muted text-muted-foreground"}`}>{period.name}</Link>)}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border-t pt-4">
          {[{ id: "week", label: "Son 7 gün" }, { id: "month", label: "Son 30 gün" }, { id: "all", label: "Tüm zamanlar" }].map((item) => (
            <Link key={item.id} href={href(periodId, item.id)} aria-current={windowKey === item.id ? "page" : undefined} className={`rounded-lg px-3 py-2 text-xs font-semibold ${windowKey === item.id ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-muted text-muted-foreground"}`}>{item.label}</Link>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="border-b p-5"><h2 className="font-bold">{activePeriod ? activePeriod.name + " sıralaması" : "Genel sıralama"}</h2><p className="mt-1 text-sm text-muted-foreground">Net puanı yüksek olan üst sırada yer alır.</p></div>
        {periodsError || leaderboardError ? <p role="alert" className="p-5 text-sm text-red-600">Sıralama yüklenemedi. Lütfen sayfayı yenile.</p> : rows.length ? <div className="divide-y">
          {rows.map((row, index) => {
            const mine = row.user_id === user.id;
            return <div key={row.user_id} className={`flex items-center gap-3 px-4 py-4 sm:px-5 ${mine ? "bg-violet-50/70 dark:bg-violet-950/20" : ""}`}>
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black ${index === 0 ? "bg-amber-100 text-amber-700" : index === 1 ? "bg-slate-200 text-slate-700" : index === 2 ? "bg-orange-100 text-orange-700" : "bg-muted text-muted-foreground"}`}>{index + 1}</span>
              <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold">{row.display_name}{mine ? <span className="ml-2 text-xs text-violet-700 dark:text-violet-300">(Sen)</span> : null}</p><p className="mt-1 text-xs text-muted-foreground">{Number(row.answered_count)} soru · {Number(row.correct_total)} doğru · %{Number(row.accuracy_pct).toFixed(1)} başarı</p></div>
              <div className="text-right"><p className="font-black tabular-nums">{Number(row.net_total).toFixed(2)}</p><p className="text-[11px] text-muted-foreground">net</p></div>
              {index < 3 ? <Medal className={`h-5 w-5 shrink-0 ${index === 0 ? "text-amber-500" : index === 1 ? "text-slate-500" : "text-orange-500"}`} /> : null}
            </div>;
          })}
        </div> : <div className="p-10 text-center"><Trophy className="mx-auto h-9 w-9 text-muted-foreground" /><h3 className="mt-3 font-bold">Henüz sıralama oluşmadı</h3><p className="mt-1 text-sm text-muted-foreground">Tamamlanmış test çözen öğrenciler burada görünür. İlk testi çözerek başlayabilirsin.</p></div>}
        <p className="border-t bg-muted/30 px-5 py-3 text-xs leading-5 text-muted-foreground">Adil puanlama: Her öğrencinin aynı sorudaki ilk tamamlanmış test cevabı sayılır. Tekrar çözerek fazladan puan kazanılamaz. Net = doğru − yanlış / 4. Eşitlikte doğru oranı, ardından çözülen soru sayısı belirleyicidir.</p>
      </section>
    </div>
  );
}
