import Link from "next/link";
import { AlertTriangle, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Düello Sonucu | NETROTA",
  description: "NETROTA canlı düello sonuç kartı.",
  robots: { index: false, follow: false }
};

export default async function DuelResultPage() {
  return (
    <div className="mx-auto max-w-3xl py-8">
      <Card className="rounded-3xl">
        <CardHeader>
          <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
            <AlertTriangle className="size-6" />
          </div>
          <CardTitle>Eski düello sonuç kartı geçici olarak kullanılamıyor</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-6 text-muted-foreground">
            Canlı düello sonuçları Appwrite sonuç altyapısına aktarılıyor. Bu geçiş sırasında eski paylaşım bağlantıları açılmaz.
          </p>
          <Link href="/testler" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            <BookOpen className="size-4" /> Test çöz
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
