import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { CodeReviewClient } from "./code-review-client";

export const metadata = { title: "Kod İnceleme Asistanı" };
export const dynamic = "force-dynamic";

export default async function CodeReviewPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const enabled = process.env.CODE_REVIEW_AI_ENABLED === "true";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Kod İnceleme Asistanı</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Kod parçalarını hata, güvenlik, performans ve okunabilirlik açısından incele.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Güvenli kullanım</CardTitle>
          <CardDescription>
            Bu araç yalnızca yönetici hesabına açıktır. Kod, analiz için sunucu üzerinden yapay zekâ sağlayıcısına gönderilir;
            site veritabanına kaydedilmez ve otomatik olarak çalıştırılmaz.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>Gerçek API anahtarı, parola, servis rolü anahtarı, özel anahtar veya kişisel veri yapıştırma.</p>
          <p>İnceleme önerileri otomatik olarak dosyalarına uygulanmaz. Değişiklikleri önce ayrıca kontrol et.</p>
          {!enabled ? (
            <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3 text-amber-800 dark:text-amber-200">
              Asistan şu anda kapalı. Beklenmedik yapay zekâ kullanım maliyeti oluşmaması için etkinleştirme varsayılan olarak kapalıdır.
            </p>
          ) : null}
        </CardContent>
      </Card>

      <CodeReviewClient enabled={enabled} />
    </div>
  );
}
