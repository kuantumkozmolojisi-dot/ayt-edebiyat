import { AlertTriangle, BookOpen, Swords } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export function DuelRoom({ code }: { code: string; userId: string; displayName: string }) {
  return (
    <Card className="mx-auto max-w-2xl overflow-hidden rounded-3xl">
      <CardHeader className="space-y-3">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
          <Swords className="size-6" />
        </div>
        <CardTitle>Canlı düello geçici olarak kullanılamıyor</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">
          Canlı düello odaları şu anda bakımda. Mevcut davet kodları geçici olarak kullanılamaz; tek kişilik testleri kullanmaya devam edebilirsin.
        </div>
        <p className="text-sm text-muted-foreground">Davet kodu: <span className="font-mono font-semibold">{code}</span></p>
        <Link href="/testler" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <BookOpen className="size-4" /> Test çözmeye devam et
        </Link>
      </CardContent>
    </Card>
  );
}
