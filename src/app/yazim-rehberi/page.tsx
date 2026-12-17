import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "MEB ve TDK kaynaklarından derlenmiş 300 kelime ve ifadenin doğru yazımı ile 34 başlıkta Türkçe yazım kuralları."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="Aradığın kelimenin doğru yazılışını bul; ardından ekleri, birleşik kelimeleri, büyük harfleri, sayıları ve noktalama kurallarını örneklerle incele."
        icon={<BookText />}
        meta="300 kaynaklı madde · 34 kural başlığı · MEB ve TDK kaynakları"
      />
      <SpellingGuide />
    </div>
  );
}
