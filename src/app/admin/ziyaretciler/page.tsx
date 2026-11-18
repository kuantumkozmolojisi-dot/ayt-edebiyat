import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Ziyaretçi İstatistikleri" };

type Analytics = {
  today: { visitors: number; pageviews: number };
  last7: { visitors: number; pageviews: number };
  last30: { visitors: number; pageviews: number };
  daily: { date: string; visitors: number; pageviews: number }[];
  topPages: { path: string; views: number; visitors: number }[];
  updatedAt: string;
};

function MetricCard({ title, visitors, pageviews, description }: {
  title: string; visitors: number; pageviews: number; description: string;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl tabular-nums">{visitors.toLocaleString("tr-TR")}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Tekil tarayıcı tahmini</p>
        <p className="mt-2 text-sm font-medium">{pageviews.toLocaleString("tr-TR")} sayfa görüntüleme</p>
        <p className="mt-1 text-xs text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default async function VisitorAnalyticsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.rpc("get_site_analytics");
  const analytics = data as Analytics | null;

  if (error || !analytics) {
    return (
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">Ziyaretçi İstatistikleri</h1>
        <Card><CardContent className="pt-6 text-sm text-muted-foreground">
          İstatistikler şu anda yüklenemedi. Sayfayı yenileyebilirsin.
        </CardContent></Card>
      </div>
    );
  }

  const maxVisitors = Math.max(1, ...analytics.daily.map((item) => item.visitors));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Ziyaretçi İstatistikleri</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Yalnızca ölçüme izin veren tarayıcılardan alınan yaklaşık değerler. Uygulama istatistiklerinde IP adresi tutulmaz; barındırma sağlayıcısının teknik kayıtları ayrı olabilir. Önizleme trafiği yeni sürümde sayılmaz; önceki kayıtlar ortam bilgisi taşımadığından geçmiş verilerde önizleme testleri bulunabilir.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard title="Bugün" visitors={analytics.today.visitors} pageviews={analytics.today.pageviews} description="Türkiye saatine göre bugün" />
        <MetricCard title="Son 7 gün" visitors={analytics.last7.visitors} pageviews={analytics.last7.pageviews} description="Son 7 takvim günü" />
        <MetricCard title="Son 30 gün" visitors={analytics.last30.visitors} pageviews={analytics.last30.pageviews} description="Son 30 takvim günü" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Son 30 günün ziyaretçi grafiği</CardTitle>
          <CardDescription>Her gün için farklı tarayıcı kimlikleri sayılır. Aynı tarayıcı farklı günlerde tekrar sayılabilir.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-44 items-end gap-1 overflow-x-auto pb-2" role="img" aria-label="Son 30 günün günlük tekil tarayıcı tahmini grafiği">
            {analytics.daily.map((item) => {
              const height = Math.max(4, (item.visitors / maxVisitors) * 100);
              return (
                <div key={item.date} className="flex h-full min-w-2 flex-1 flex-col items-center justify-end gap-1" title={`${item.date}: ${item.visitors} ziyaretçi tahmini, ${item.pageviews} görüntüleme`}>
                  <span className="text-[10px] tabular-nums text-muted-foreground">{item.visitors || ""}</span>
                  <div className="w-full rounded-t-md bg-primary/80" style={{ height: `${height}%` }} />
                  <span className="text-[9px] text-muted-foreground">{item.date.slice(8)}</span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>En çok ziyaret edilen sayfalar</CardTitle>
          <CardDescription>Son 30 günlük sayfa görüntülemelerine göre sıralanır.</CardDescription>
        </CardHeader>
        <CardContent>
          {analytics.topPages.length === 0 ? (
            <p className="text-sm text-muted-foreground">Henüz ziyaret kaydı yok. İzin veren ziyaretçiler geldikçe burada görünecek.</p>
          ) : (
            <div className="space-y-3">
              {analytics.topPages.map((page) => (
                <div key={page.path} className="flex items-center justify-between gap-3 border-b pb-3 last:border-0 last:pb-0">
                  <span className="min-w-0 truncate text-sm font-medium">{page.path}</span>
                  <span className="shrink-0 text-right text-sm tabular-nums text-muted-foreground">
                    {page.views.toLocaleString("tr-TR")} görüntüleme · {page.visitors.toLocaleString("tr-TR")} tarayıcı
                  </span>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <p className="text-xs text-muted-foreground">
        Son güncelleme: {new Date(analytics.updatedAt).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" })}. İstatistikler yalnızca ölçüme izin veren ziyaretçileri kapsar; kesin insan sayısı değildir.
      </p>
    </div>
  );
}
