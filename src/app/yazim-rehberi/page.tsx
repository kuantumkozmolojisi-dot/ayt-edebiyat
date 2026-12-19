import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Doğru Yazım Sözlüğü ve Yazım Kuralları",
  description: "1.500 kelimelik doğru yazım arşivini, TDK anlamlarını, karıştırılan yazımları ve yazım kurallarını tek aramayla bul."
};

export default async function SpellingGuidePage({ searchParams: searchParamsPromise }: { searchParams?: Promise<{ ara?: string; bolum?: string }> }) {
  const searchParams = searchParamsPromise ? await searchParamsPromise : undefined;
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · YAZIM"
        title="Kelimelerin Doğru Yazımı"
        description="1.500 kelimelik arşivde ara; TDK Güncel Türkçe Sözlük anlamlarını ve yakın yazım eşleşmelerini de gör."
        icon={<BookText />}
        meta="1.500 kelime · TDK anlam servisi · 156 karıştırılan kayıt · 34 kural başlığı"
      />
      <SpellingGuide initialQuery={searchParams?.ara ?? ""} initialView={searchParams?.bolum === "confusions" ? "confusions" : "words"} />
    </div>
  );
}
