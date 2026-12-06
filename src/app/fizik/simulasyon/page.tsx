import Link from "next/link";
import { ArrowLeft, Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı",
  description: "Hareket, sürtünmeli eğik düzlem, çarpışma, büyük açılı sarkaç, gerilmiş ip dalgası ve diğer mekanik deneyleri fizik modelleriyle incele."
};

export default function PhysicsSimulationPage({ searchParams }: { searchParams?: { from?: string } }) {
  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <PageHeading
        eyebrow="FİZİK · İNTERAKTİF LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Bir parametreyi değiştir, animasyonu izle ve fiziksel sonuçları ölç. Dokuz deney başlığında fiziksel parametreler, gerçek zamanlı çizimler, vektörler, enerji ve momentum ölçümleri, senkron grafikler ve tam ekran görünüm bulunur."
        icon={<Atom />}
        meta="9 deney başlığı · Sayısal modelleme · Korunum kontrolleri"
      />
      {searchParams?.from === "testler" && (
        <Link href="/testler?ders=fizik" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 text-xs font-extrabold text-sky-900 transition hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-900 dark:text-sky-100 dark:hover:bg-slate-800">
          <ArrowLeft className="h-4 w-4" /> Fizik testlerine geri dön
        </Link>
      )}
      <PhysicsSimulationLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar açıklanan ideal fizik varsayımlarına dayanır. Sayısal deneyler eğitim içindir; gerçek sistemlerde ölçüm belirsizliği, rüzgâr, yüzey farklılıkları ve modele alınmayan kuvvetler sonucu değiştirebilir.
      </p>
    </div>
  );
}
