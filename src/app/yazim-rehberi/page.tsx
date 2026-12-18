import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "800 kaynaklı kelime ve ifadeyi, karıştırılan yazımları ve yazım kurallarını tek aramayla bul. Türkçe kelime veya kişi adını TDK sözlüklerinde de ara."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="Kelime, kişi adı veya yazım kuralını tek arama alanında bul; eşleşme yoksa TDK sözlüklerinde ara."
        icon={<BookText />}
        meta="800 kaynaklı madde · 156 karıştırılan kayıt · 34 kural başlığı"
      />
      <SpellingGuide />
    </div>
  );
}
