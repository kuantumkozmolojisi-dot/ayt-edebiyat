import { Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";

export const metadata = {
  title: "Fizik Simülasyon Laboratuvarı",
  description: "Hareket, Newton yasaları, atış, çembersel hareket, yay titreşimi ve ilerleyen dalgaları etkileşimli deneylerle keşfet."
};

export default function PhysicsSimulationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <PageHeading
        eyebrow="FİZİK · İNTERAKTİF LABORATUVAR"
        title="Fizik Simülasyon Laboratuvarı"
        description="Bir parametreyi değiştir, animasyonu izle ve fiziksel sonuçları ölç. Altı deneyde hareket çizimleri, yay titreşimi, dalga profilleri, vektörler, canlı grafikler ve tam ekran görünüm birlikte çalışır."
        icon={<Atom />}
        meta="6 deney · Fiziksel modelleme · Anlık ölçümler"
      />
      <PhysicsSimulationLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Simülasyonlar açıklanan ideal fizik varsayımlarına dayanır. Sayısal deneyler eğitim içindir; gerçek sistemlerde ölçüm belirsizliği, rüzgâr, yüzey farklılıkları ve modele alınmayan kuvvetler sonucu değiştirebilir.
      </p>
    </div>
  );
}
