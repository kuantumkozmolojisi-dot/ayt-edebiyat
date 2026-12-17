import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SpellingGuide } from "@/components/spelling-guide";

export const metadata = {
  title: "Yazım Rehberi",
  description: "De/da, ki, soru eki, bitişik-ayrı yazılan kelimeler ve sık karıştırılan sözcükler için aranabilir Türkçe yazım rehberi."
};

export default function SpellingGuidePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="TYT TÜRKÇE · DİL BİLGİSİ"
        title="Yazım Rehberi"
        description="Bir kelimenin nasıl yazıldığını, hangi ekin ayrı olduğunu veya hangi biçimin sıkça yanlış kullanıldığını örnekleriyle bul."
        icon={<BookText />}
        meta="TDK Yazım Kılavuzu esas alınarak hazırlanmış pratik çalışma arşivi"
      />
      <SpellingGuide />
    </div>
  );
}
