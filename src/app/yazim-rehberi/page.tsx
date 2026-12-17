import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "MEB ve TDK kaynaklarından derlenmiş 500 kelime ve ifadenin doğru yazımı, A–Z harf dizini ve 34 başlıkta Türkçe yazım kuralları."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="Harf dizininden kelime seç veya 500 maddede ara. Yazım kurallarını ayrı bölümde incele."
        icon={<BookText />}
        meta="500 kaynaklı madde · A–Z harf dizini · 34 kural başlığı"
      />
      <SpellingGuide />
    </div>
  );
}
