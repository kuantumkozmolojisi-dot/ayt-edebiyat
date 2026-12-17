import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "144 sık karıştırılan kelimenin doğru yazılışı ve Türkçenin yazım kuralları: ekler, birleşik kelimeler, büyük harfler, sayılar ve noktalama."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="Aradığın kelimenin doğru yazılışını bul; ardından ekleri, birleşik kelimeleri, büyük harfleri, sayıları ve noktalama kurallarını örneklerle incele."
        icon={<BookText />}
        meta="144 kelime · 34 kural başlığı · TDK 2026 Yazım Kılavuzu temel alınmıştır"
      />
      <SpellingGuide />
    </div>
  );
}
