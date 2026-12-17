import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "MEB ve TDK kaynaklarından derlenmiş 800 kelime ve ifadenin doğru yazımı, A–Z harf dizini ve 34 başlıkta Türkçe yazım kuralları."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="800 kaynaklı maddede ara; Çok Karıştırılanlar bölümünü ve yazım kurallarını ayrı ayrı çalış."
        icon={<BookText />}
        meta="800 kaynaklı madde · 156 karıştırılan kayıt · 34 kural başlığı"
      />
      <SpellingGuide />
    </div>
  );
}
