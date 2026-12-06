import Link from "next/link";
import { redirect } from "next/navigation";
import { Activity, BookOpenCheck, ClipboardList, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Yönetim Paneli" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

type Metric = { label: string; value: number | null; note: string; icon: typeof Users };

function MetricCard({ label, value, note, icon: Icon }: Metric) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-muted-foreground">{label}</p>
          <p className="mt-0.5 text-2xl font-black tabular-nums">{value === null ? "—" : value.toLocaleString("tr-TR")}</p>
          <p className="text-[11px] text-muted-foreground">{note}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export default async function AdminPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const [questions, pending, quizzes, members] = await Promise.all([
    supabase.from("questions").select("id", { count: "exact", head: true }),
    supabase.from("questions").select("id", { count: "exact", head: true }).eq("needs_review", true),
    supabase.from("quizzes").select("id", { count: "exact", head: true }).eq("published", true),
    supabase.rpc("list_site_members")
  ]);

  const resources = [
    { href: "/admin/konular", title: "Konular", description: "Konu ekle, güncelle veya sil." },
    { href: "/admin/yazarlar", title: "Yazarlar", description: "Yazar biyografilerini yönet." },
    { href: "/admin/eserler", title: "Eserler", description: "Eser bilgilerini yönet." },
    { href: "/admin/sorular", title: "Soru yönetimi", description: "Soruları ara, düzenle; kaynak ve editoryal inceleme sonrası yayımla." },
    { href: "/admin/testler", title: "Test yayın yönetimi", description: "Testleri derslerine göre incele, güvenli biçimde yayımla veya yayından kaldır." },
    { href: "/admin/sohbet", title: "Sohbet denetimi", description: "Genel sohbetin son mesajlarını incele ve gerektiğinde kaldır." },
    { href: "/admin/tarih", title: "Tarih İçerik Stüdyosu", description: "Tarih dönemlerini, konularını, kavramlarını, kronolojisini ve haritalarını yönet." },
    { href: "/admin/tarih/hukumdarlar", title: "Hükümdar Kronolojisi", description: "Devletlerin öne çıkan hükümdarlarını, zirve dönemlerini ve kaynaklı saltanat aralıklarını incele." },
    { href: "/admin/tarih/liderler", title: "Tarihî Liderler", description: "Hükümdarlar, devlet adamları ve kurucu liderlerin kaynaklı profillerini incele." },
    { href: "/admin/ziyaretciler", title: "Ziyaretçi İstatistikleri", description: "Günlük, haftalık ve aylık gizlilik odaklı ziyaretçi tahminlerini görüntüle." },
    { href: "/admin/uyeler", title: "Kayıtlı Üyeler", description: "Üyeleri, giriş durumlarını ve görünen adlarını yönet." }
  ];

  const metrics: Metric[] = [
    { label: "Soru bankası", value: questions.error ? null : questions.count ?? 0, note: questions.error ? "Veri alınamadı" : "Toplam kayıt", icon: BookOpenCheck },
    { label: "İnceleme bekleyen", value: pending.error ? null : pending.count ?? 0, note: pending.error ? "Veri alınamadı" : "Yayınlanmadan önce kontrol edilmeli", icon: ShieldCheck },
    { label: "Yayındaki testler", value: quizzes.error ? null : quizzes.count ?? 0, note: quizzes.error ? "Veri alınamadı" : "Öğrenci kataloğunda etkin", icon: ClipboardList },
    { label: "Kayıtlı üyeler", value: members.error ? null : (members.data ?? []).length, note: members.error ? "Veri alınamadı" : "Yalnızca sayı gösterilir", icon: Users }
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-black tracking-[.16em] text-primary">NETROTA · YÖNETİM</p>
        <h1 className="mt-2 text-3xl font-black">Yönetim Paneli</h1>
        <p className="mt-1 text-sm text-muted-foreground">İçerik, yayın, topluluk ve platform durumunu tek yerden yönet.</p>
      </div>

      <section aria-label="Canlı platform istatistikleri" className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {resources.map((resource) => (
          <Card key={resource.href} className="transition hover:border-primary/40 hover:shadow-sm">
            <CardHeader className="p-4">
              <CardTitle className="text-base"><Link href={resource.href} className="inline-flex items-center gap-2 hover:text-primary">{resource.title}<Activity className="size-4" /></Link></CardTitle>
              <CardDescription className="leading-5">{resource.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
      <p className="text-xs leading-5 text-muted-foreground">İstatistikler Supabase sorgularından alınır; bağlantı hatasında sıfır yerine “—” gösterilir. Öğrenci verileri ve soru cevap anahtarları yönetici ekranı dışına açılmaz.</p>
    </div>
  );
}
