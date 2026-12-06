import Link from "next/link";
import { ArrowLeft, Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";
import { AdvancedPhysicsLab } from "@/components/physics-advanced-lab";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı",
  description: "25 etkileşimli fizik deneyi: hareket, mekanik, akışkanlar, termodinamik, dalgalar, optik, elektrik ve elektromanyetizma."
};

export default function PhysicsSimulationPage({ searchParams }: { searchParams?: { from?: string } }) {
  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <PageHeading
        eyebrow="FİZİK · İNTERAKTİF LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Bir parametreyi değiştir, üç boyutlu deney düzeneğini döndür, animasyonu izle ve fiziksel sonuçları ölç. Toplam 25 deneyde gerçek zamanlı grafikler, vektörler, formüller ve keşif görevleri bulunur."
        icon={<Atom />}
        meta="25 deney başlığı · 15 yeni 3B deney · Sayısal modelleme · Korunum kontrolleri"
      />
      {searchParams?.from === "testler" && (
        <Link href="/testler?ders=fizik" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-xs font-extrabold text-sky-900 transition hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-900 dark:text-sky-100 dark:hover:bg-slate-800">
          <ArrowLeft className="h-4 w-4" /> Fizik testlerine geri dön
        </Link>
      )}
      <PhysicsSimulationLab />
      <AdvancedPhysicsLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar açıklanan ideal fizik varsayımlarına dayanır. Sayısal deneyler eğitim içindir; gerçek sistemlerde ölçüm belirsizliği, rüzgâr, yüzey farklılıkları ve modele alınmayan kuvvetler sonucu değiştirebilir.
      </p>
    </div>
  );
}
