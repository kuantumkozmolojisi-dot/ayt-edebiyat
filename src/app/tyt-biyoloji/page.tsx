import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  CheckCircle2,
  ClipboardList,
  Dna,
  FlaskConical,
  Leaf,
  Microscope
} from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { tytBiologyUnits, tytBiologyTopicCount } from "@/lib/subjects/tyt-biyoloji";

export const metadata = {
  title: "TYT Biyoloji Çalışma Merkezi",
  description: "TYT Biyoloji konu başlıklarını düzenli bir çalışma alanında keşfet."
};

const topicQuizSlugs: Record<string, string> = {
  "biyoloji-ve-canlilarin-ortak-ozellikleri": "tyt-biyoloji-yasam-bilimi-test-1",
  "inorganik-bilesikler": "tyt-biyoloji-inorganik-bilesikler-test-1",
  "organik-bilesikler": "tyt-biyoloji-organik-bilesikler-test-1",
  "enzimler-vitaminler-hormonlar": "tyt-biyoloji-enzimler-vitaminler-hormonlar-test-1",
  "nukleik-asitler-atp": "tyt-biyoloji-nukleik-asitler-atp-test-1"
};

const learningAreas = [
  {
    title: "Konu anlatımları",
    description: "Ünite ve konu bazında düzenlenmiş anlatımlar ve sınav notları.",
    icon: BookOpenText,
    status: "İlk ünite hazır"
  },
  {
    title: "Testler ve denemeler",
    description: "İlk ünitenin beş konusu için açıklamalı, süreli konu testleri.",
    icon: ClipboardList,
    status: "5 konu testi hazır"
  },
  {
    title: "Tekrar ve ilerleme",
    description: "Tamamlanan konularını, çözdüğün soruları ve tekrar ihtiyaçlarını takip et.",
    icon: CheckCircle2,
    status: "İlerleme takibi sıradaki aşama"
  }
];

export default function TytBiologyPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <PageHeading
        eyebrow="TYT · FEN BİLİMLERİ"
        title="TYT Biyoloji Çalışma Merkezi"
        description="Üniteleri sırayla çalış, kaynak temelli konu anlatımlarını oku ve testlerle pekiştir. Biyoloji, Edebiyat ve Tarih gibi bağımsız bir ders alanıdır."
        icon={<Dna />}
        meta={`${tytBiologyUnits.length} ünite · ${tytBiologyTopicCount} konu başlığı`}
      />

      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/80 bg-gradient-to-br from-[#092f2b] via-[#105447] to-[#176b65] p-5 text-white shadow-lg shadow-emerald-950/10 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.035),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[.14em] text-emerald-100">
            <Leaf className="h-3.5 w-3.5" /> YENİ DERS ALANI
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Biyolojiyi adım adım öğren.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-emerald-50/85">
            İlk ünite olan Yaşam Bilimi Biyoloji için beş konu anlatımı, öğrenme hedefleri ve sınav tekrar notları hazır. Sonraki üniteler aynı kaynak ve kalite standardıyla aşamalı olarak eklenecek.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-emerald-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">TYT kapsamı</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ünite ve konu düzeni</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Mobil uyumlu çalışma</span>
          </div>
        </div>
      </section>

      <section className="grid gap-3 md:grid-cols-3">
        {learningAreas.map((area) => {
          const Icon = area.icon;
          return (
            <article key={area.title} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-200">
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-3 text-sm font-extrabold">{area.title}</h2>
              <p className="mt-1 min-h-10 text-xs leading-5 text-muted-foreground">{area.description}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {area.status}
              </p>
            </article>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-[10px] font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">DERSİN İÇERİK HARİTASI</p>
            <h2 className="mt-1 text-xl font-black tracking-tight">Üniteler ve konular</h2>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">İlk ünitenin beş konusu için ayrıntılı anlatım ve konu testi hazır.</p>
          </div>
          <Link href="/tyt-biyoloji/testler" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-800">
            <ClipboardList className="h-4 w-4" /> Konu testleri
          </Link>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {tytBiologyUnits.map((unit, index) => (
            <article key={unit.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-sm font-black text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-extrabold">{unit.title}</h3>
                  <p className="text-[10px] text-muted-foreground">{unit.topics.length} konu başlığı</p>
                </div>
                <Microscope className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
              </div>
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {unit.topics.map((topic) => (
                  <li key={topic.slug} className="flex items-start gap-3 px-4 py-3">
                    <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" />
                    <Link href={`/tyt-biyoloji/${unit.slug}/${topic.slug}`} className="min-w-0 flex-1 text-xs font-semibold leading-5 text-slate-800 underline-offset-4 hover:text-emerald-700 hover:underline dark:text-slate-100 dark:hover:text-emerald-300">{topic.title}</Link>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className={`rounded-md px-2 py-1 text-[9px] font-bold ${index === 0 ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"}`}>{index === 0 ? "Anlatım hazır" : "İçerik hazırlanıyor"}</span>
                      {topicQuizSlugs[topic.slug] && <Link href={`/tyt-biyoloji/testler/${topicQuizSlugs[topic.slug]}`} className="text-[10px] font-extrabold text-emerald-700 underline underline-offset-2 dark:text-emerald-300">Testi çöz</Link>}
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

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
