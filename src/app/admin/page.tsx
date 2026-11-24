import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";

export const metadata = { title: "Yönetim Paneli" };

export default async function AdminPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const resources = [
    { href: "/admin/konular", title: "Konular", description: "Konu ekle, güncelle veya sil." },
    { href: "/admin/yazarlar", title: "Yazarlar", description: "Yazar biyografilerini yönet." },
    { href: "/admin/eserler", title: "Eserler", description: "Eser bilgilerini yönet." },
    { href: "/admin/sorular", title: "Sorular", description: "Test sorularını yönet." },
    { href: "/admin/tarih", title: "Tarih İçerik Stüdyosu", description: "Tarih dönemlerini, konularını, kavramlarını, kronolojisini ve haritalarını yönet." },
    { href: "/admin/ziyaretciler", title: "Ziyaretçi İstatistikleri", description: "Günlük, haftalık ve aylık ziyaretçi tahminlerini görüntüle." },
    { href: "/admin/uyeler", title: "Kayıtlı Üyeler", description: "Üyeleri, e-posta doğrulama ve giriş durumlarını görüntüle; görünen adlarını düzenle." }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Yönetim Paneli</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {resources.map((resource) => (
          <Card key={resource.href}>
            <CardHeader>
              <CardTitle><Link href={resource.href}>{resource.title}</Link></CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
