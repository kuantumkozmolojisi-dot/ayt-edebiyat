import { Atom } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { PhysicsSimulationLab } from "@/components/physics-simulation-lab";

export const metadata = {
  title: "Fizik Simülasyonu",
  description: "Hareket, Newton'un hareket yasaları ve atış hareketini etkileşimli fizik deneyleriyle keşfet."
};

export default function PhysicsSimulationPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-10">
      <PageHeading
        eyebrow="FİZİK · İNTERAKTİF LABORATUVAR"
        title="Fizik Simülasyonu"
        description="Fizik kurallarını parametreleri değiştirerek deneyimle. Hareketi çalıştır, anlık değerleri izle ve grafiklerle sonuçları yorumla."
        icon={<Atom />}
        meta="3 deney · Anlık hesaplama · Mobil uyumlu"
      />
      <PhysicsSimulationLab />
      <p className="text-center text-[10px] leading-5 text-muted-foreground">
        Bu simülasyonlar öğrenme amacıyla ideal fizik modelleri kullanır. Gerçek deneylerde hava direnci, yüzey yapısı ve ölçüm belirsizlikleri gibi ek etkenler sonucu değiştirebilir.
      </p>
    </div>
  );
}
