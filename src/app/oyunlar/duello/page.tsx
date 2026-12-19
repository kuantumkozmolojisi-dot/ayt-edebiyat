import { Swords, AlertTriangle, BookOpen } from "lucide-react";
import Link from "next/link";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Canlı Düello | NETROTA",
  description: "NETROTA canlı edebiyat düellosu. Appwrite altyapısına taşınıyor."
};

export default async function DuelLobbyPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <PageHeading
        eyebrow="NETROTA EDEBİYAT OYUNLARI"
        title="Canlı Düello"
        description="Bir arkadaşınla aynı soruları aynı anda çözerek yarış."
        icon={<Swords />}
        meta="Appwrite gerçek zamanlı altyapısına geçiş"
      />
      <Card className="mx-auto max-w-2xl rounded-3xl">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
            <AlertTriangle className="size-6" />
          </div>
          <CardTitle>Canlı düello kısa süreliğine durduruldu</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Eski Supabase oda ve gerçek zamanlı bağlantıları kapatıldı. Appwrite üzerinde güvenli oda, davet kodu, oyuncu durumu ve canlı eşitleme tamamlanana kadar yeni düello oluşturma ve katılma işlemleri kullanılamaz.
          </p>
          <Link href="/testler" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            <BookOpen className="size-4" /> Test çözmeye devam et
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
