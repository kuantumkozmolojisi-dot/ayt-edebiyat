import Link from "next/link";
import { ArrowRight, ClipboardList, Dna, Leaf } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { SubjectCourseExplorer, type SubjectCatalogSection } from "@/components/subject-course-explorer";
import { tytBiologyUnits, tytBiologyTopicCount } from "@/lib/subjects/tyt-biyoloji";

export const metadata = {
  title: "TYT Biyoloji Çalışma Merkezi",
  description: "TYT Biyoloji konularını üniteye göre ara, filtrele ve kaynak temelli derslere geç."
};

const topicQuizSlugs: Record<string, string> = {
  "biyoloji-ve-canlilarin-ortak-ozellikleri": "tyt-biyoloji-yasam-bilimi-test-1",
  "inorganik-bilesikler": "tyt-biyoloji-inorganik-bilesikler-test-1",
  "organik-bilesikler": "tyt-biyoloji-organik-bilesikler-test-1",
  "enzimler-vitaminler-hormonlar": "tyt-biyoloji-enzimler-vitaminler-hormonlar-test-1",
  "nukleik-asitler-atp": "tyt-biyoloji-nukleik-asitler-atp-test-1"
};

export default function TytBiologyPage() {
  const sections: SubjectCatalogSection[] = [{
    id: "tyt-biyoloji",
    title: "TYT Biyoloji",
    eyebrow: "TYT · FEN BİLİMLERİ",
    description: "Üniteleri sırayla veya arama ve filtrelerle seç. Hazır anlatımlar ile içerik hazırlığı süren başlıklar açıkça ayrılmıştır.",
    meta: tytBiologyUnits.length + " ünite",
    units: tytBiologyUnits.map((unit, index) => ({
      id: unit.slug,
      title: unit.title,
      topics: unit.topics.map((topic) => ({
        id: topic.slug,
        title: topic.title,
        href: "/tyt-biyoloji/" + unit.slug + "/" + topic.slug,
        status: index === 0 ? "Anlatım hazır" : "İçerik hazırlanıyor",
        practiceHref: topicQuizSlugs[topic.slug]
          ? "/tyt-biyoloji/testler/" + topicQuizSlugs[topic.slug]
          : undefined,
        practiceLabel: "Testi çöz"
      }))
    }))
  }];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-8">
      <PageHeading
        eyebrow="TYT · FEN BİLİMLERİ"
        title="TYT Biyoloji Çalışma Merkezi"
        description="Üniteleri sırayla çalış, kaynak temelli konu anlatımlarını oku ve testlerle pekiştir. Biyoloji, Edebiyat ve Tarih gibi bağımsız bir ders alanıdır."
        icon={<Dna />}
        meta={tytBiologyUnits.length + " ünite · " + tytBiologyTopicCount + " konu başlığı"}
      />

      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-[#092f2b] via-[#105447] to-[#176b65] p-5 text-white shadow-lg shadow-emerald-950/10 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.035),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[.14em] text-emerald-100">
            <Leaf className="h-3.5 w-3.5" /> NETROTA · BİYOLOJİ
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Aradığın konuyu bul, öğrenmeye başla.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50/85">
            İlk ünite olan Yaşam Bilimi Biyoloji için beş konu anlatımı ve konu testleri hazır. Diğer üniteler aynı katalog düzeninde listelenir; içerik durumu konu başlığının yanında gösterilir.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-emerald-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">TYT kapsamı</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ünite ve konu filtresi</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Konuya özel testler</span>
          </div>
        </div>
      </section>

      <SubjectCourseExplorer
        sections={sections}
        theme="emerald"
        searchPlaceholder="Biyoloji konusu veya ünite ara..."
        heading="Üniteleri keşfet, konunu seç"
        description="Konu adını yazarak ara veya ünite filtresini kullan. Anlatımı hazır olan konulara ve varsa konu testine doğrudan geç."
      />

      <section className="rounded-2xl border border-emerald-200/70 bg-emerald-50/60 p-4 dark:border-emerald-400/15 dark:bg-emerald-400/5 sm:p-5">
        <h2 className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100">İçerik kalite standardı</h2>
        <p className="mt-1 text-xs leading-6 text-emerald-950/80 dark:text-emerald-100/80">
          İlk ünitenin beş konusu için anlatım, tekrar notları ve toplam 30 özgün soru içeren beş konu testi hazırlandı. Testler mevcut ortak soru motorunu kullanır; sonuçlar hesaplanır ve oturum açan öğrenciler için kişisel geçmişe kaydedilir.
        </p>
        <Link
          href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/konu-pekistirme/tyt/biyoloji/files/basic-html/page6.html"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-emerald-800 underline underline-offset-4 dark:text-emerald-200"
        >
          OGM Materyal kaynak içindekilerini incele <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </section>
    </div>
  );
}
