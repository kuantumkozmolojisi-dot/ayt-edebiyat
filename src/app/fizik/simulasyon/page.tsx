import { Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı",
  description: "Doğrusal hareket, Newton yasaları ve sürtünme, hava dirençli atış ve düzgün çembersel hareketi etkileşimli deneylerle keşfet."
};

export default function PhysicsSimulationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <PageHeading
        eyebrow="FİZİK · İNTERAKTİF LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Bir parametreyi değiştir, deneyi çalıştır ve fiziksel sonuçları ölç. Hareket çizimleri, vektörler, canlı grafikler ve model açıklamaları birlikte çalışır."
        icon={<Atom />}
        meta="4 deney · Fiziksel modelleme · Anlık ölçümler"
      />
      <PhysicsSimulationLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar açıklanan ideal fizik varsayımlarına dayanır. Sayısal deneyler eğitim içindir; gerçek sistemlerde ölçüm belirsizliği, rüzgâr, yüzey farklılıkları ve modele alınmayan kuvvetler sonucu değiştirebilir.
      </p>
    </div>
  );
}
