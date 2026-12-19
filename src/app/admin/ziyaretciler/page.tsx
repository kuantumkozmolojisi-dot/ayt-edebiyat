import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartNoAxesCombined } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getCurrentUser } from "@/lib/auth";
import { appwriteAdminFetch } from "@/lib/appwrite/admin";
import { APPWRITE_DATABASE_ID } from "@/lib/appwrite/schema";
import { redirect } from "next/navigation";

export const metadata = { title: "Ziyaretçi İstatistikleri" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

type Visit = { $id: string; visitor_id: string; session_id: string; page_path: string; visited_at: string };

function dateInTurkey(value: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(value);
  const get = (key: string) => parts.find((part) => part.type === key)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}
function distinctVisitors(visits: Visit[]) {
  return new Set(visits.map((visit) => visit.visitor_id)).size;
}
function Metric({ title, visitors, pageviews, detail }: { title: string; visitors: number; pageviews: number; detail: string }) {
  return (
    <Card>
      <CardHeader className="pb-2"><CardDescription>{title}</CardDescription><CardTitle className="text-3xl tabular-nums">{visitors.toLocaleString("tr-TR")}</CardTitle></CardHeader>
      <CardContent><p className="text-sm font-medium">{pageviews.toLocaleString("tr-TR")} sayfa görüntüleme</p><p className="mt-1 text-xs text-muted-foreground">{detail}</p></CardContent>
    </Card>
  );
}

export default async function VisitorAnalyticsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  let visits: Visit[] = [];
  let error = "";
  try {
    const limit = encodeURIComponent(JSON.stringify({ method: "limit", values: [100] }));
    const order = encodeURIComponent(JSON.stringify({ method: "orderDesc", attribute: "visited_at" }));
    const response = await appwriteAdminFetch<{ rows?: Visit[] }>(
      `/databases/${APPWRITE_DATABASE_ID}/tables/site_visits/rows?queries%5B%5D=${order}&queries%5B%5D=${limit}`
    );
    visits = response.rows ?? [];
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Ziyaret verileri Appwrite üzerinden okunamadı.";
  }

  const today = dateInTurkey(new Date());
  const day7 = shiftDate(today, -6);
  const day30 = shiftDate(today, -29);
  const todayRows = visits.filter((visit) => dateInTurkey(new Date(visit.visited_at)) === today);
  const weekRows = visits.filter((visit) => dateInTurkey(new Date(visit.visited_at)) >= day7);
  const monthRows = visits.filter((visit) => dateInTurkey(new Date(visit.visited_at)) >= day30);
  const dailyMap = new Map<string, Visit[]>();
  for (const visit of monthRows) {
    const key = dateInTurkey(new Date(visit.visited_at));
    dailyMap.set(key, [...(dailyMap.get(key) ?? []), visit]);
  }
  const daily = Array.from({ length: 30 }, (_, index) => {
    const date = shiftDate(today, index - 29);
    const rows = dailyMap.get(date) ?? [];
    return { date, visitors: distinctVisitors(rows), pageviews: rows.length };
  });
  const topMap = new Map<string, Visit[]>();
  for (const visit of monthRows) topMap.set(visit.page_path, [...(topMap.get(visit.page_path) ?? []), visit]);
  const topPages = Array.from(topMap.entries())
    .map(([path, rows]) => ({ path, views: rows.length, visitors: distinctVisitors(rows) }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading eyebrow="YÖNETİM PANELİ" title="Ziyaretçi İstatistikleri" description="Açık rıza veren ziyaretçilerden gelen anonim tarayıcı ve sayfa görüntüleme kayıtları. IP adresi saklanmaz." icon={<ChartNoAxesCombined />} meta="Appwrite · Son 100 kayıt" />
      {error ? <Card><CardContent className="p-5 text-sm text-amber-800 dark:text-amber-200">{error}</CardContent></Card> : (
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <Metric title="Bugün" visitors={distinctVisitors(todayRows)} pageviews={todayRows.length} detail={today} />
            <Metric title="Son 7 gün" visitors={distinctVisitors(weekRows)} pageviews={weekRows.length} detail="Rıza veren tarayıcılar" />
            <Metric title="Son 30 gün" visitors={distinctVisitors(monthRows)} pageviews={monthRows.length} detail="Son 100 kayıt içindeki değerler" />
          </div>
          <Card>
            <CardHeader><CardTitle>Günlük görünüm</CardTitle><CardDescription>Son 30 gün; en fazla 100 ziyaret kaydı dikkate alınır.</CardDescription></CardHeader>
            <CardContent className="space-y-2">
              {daily.map((item) => <div key={item.date} className="grid grid-cols-[92px_1fr_52px] items-center gap-3 text-sm">
                <span className="text-muted-foreground">{item.date.slice(5)}</span>
                <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-violet-600" style={{ width: `${Math.min(100, item.pageviews / Math.max(1, ...daily.map((day) => day.pageviews)) * 100)}%` }} /></div>
                <span className="text-right tabular-nums">{item.pageviews}</span>
              </div>)}
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>En çok ziyaret edilen sayfalar</CardTitle><CardDescription>Son 30 güne ait son 100 kayıt içinde.</CardDescription></CardHeader>
            <CardContent>
              {topPages.length ? <div className="space-y-3">{topPages.map((item) => <div key={item.path} className="flex items-center justify-between gap-3 text-sm"><span className="truncate font-medium">{item.path}</span><span className="shrink-0 text-muted-foreground tabular-nums">{item.views} görüntüleme · {item.visitors} ziyaretçi</span></div>)}</div> : <p className="text-sm text-muted-foreground">Henüz ziyaret kaydı yok.</p>}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
