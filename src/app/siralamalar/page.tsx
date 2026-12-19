import Link from "next/link";
import { Trophy, AlertTriangle, BookOpen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = { title: "Başarı Sıralaması" };

export default async function LeaderboardPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeading
        eyebrow="NETROTA ÖĞRENCİ TOPLULUĞU"
        title="Başarı Sıralaması"
        description="Testlerdeki gelişimini diğer öğrencilerle karşılaştır."
        icon={<Trophy />}
        meta="Gizlilik odaklı toplu puanlama"
      />
      <Card className="mx-auto max-w-2xl rounded-3xl">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
            <AlertTriangle className="size-6" />
          </div>
          <CardTitle>Genel sıralama geçici olarak kapalı</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Öğrenci test sonuçları Appwrite üzerinde kişiye özel tutuluyor. Başka öğrencilerin özel deneme kayıtlarını açığa çıkarmadan sıralama üretecek toplu istatistik servisi tamamlanana kadar genel liste gösterilmiyor.
          </p>
          <Link href="/istatistikler" className="inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-accent">
            <Trophy className="size-4" /> Kendi istatistiklerim
          </Link>
          <Link href="/testler" className="ml-2 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            <BookOpen className="size-4" /> Test çöz
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
