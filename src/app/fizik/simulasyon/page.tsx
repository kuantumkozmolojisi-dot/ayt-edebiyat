import Link from "next/link";
import { ArrowLeft, Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { AdvancedPhysicsLab } from "@/components/physics-advanced-lab";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı v0.5.0 · 25 Deney",
  description: "Mekanik, akışkanlar, termodinamik, dalgalar, optik, elektrik ve manyetizma alanlarında 25 etkileşimli, üç boyutlu fizik deneyi."
};

export default function PhysicsSimulationPage({ searchParams }: { searchParams?: { from?: string } }) {
  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">
      <PageHeading
        eyebrow="FİZİK · 25 DENEY · ETKİLEŞİMLİ 3B LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Bilimsel bir laboratuvar düzeninde 25 deneyi tek katalogdan seç. Düzeneği üç boyutlu incele, fiziksel parametreleri değiştir, simülasyonu çalıştır ve sonuçları grafiklerle karşılaştır."
        icon={<Atom />}
        meta="v0.5.0 · Geliştirme aşamasında · 25 deney · 3B sahneler · Canlı ölçümler"
      />
      <div className="flex flex-wrap gap-2">
        <Link href="/laboratuvar" replace className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-xs font-extrabold text-sky-900 transition hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-900 dark:text-sky-100 dark:hover:bg-slate-800">
          <ArrowLeft className="h-4 w-4" /> Bilim Laboratuvarına dön
        </Link>
        {searchParams?.from === "testler" && (
          <Link href="/testler?ders=fizik" replace className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-xs font-extrabold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
            Fizik testlerine geri dön
          </Link>
        )}
      </div>
      <AdvancedPhysicsLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar, her deneyde belirtilen fizik modeli ve ideal varsayımlara göre hesaplanır. 3B sahneler bu hesapların görsel temsilidir; gerçek sistemlerde modele alınmayan etkiler ve ölçüm belirsizlikleri sonuçları değiştirebilir.
      </p>
    </div>
  );
}
