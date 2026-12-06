import Link from "next/link";
import { Activity, ArrowRight, Atom, BookOpenText, Download, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { physicsGrades } from "@/lib/subjects/physics";
import { physicsLessonCount } from "@/lib/physics-lessons";
import { PHYSICS_EXAM_PREVIEW_20 } from "@/lib/physics-assessment-20";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";

export const metadata = {
  title: "Fizik Öğrenme Alanı",
  description: "2027 YKS için 2018 MEB programı ve 2028+ için Türkiye Yüzyılı Maarif Modeli fizik anlatımları."
};

const canShowPhysicsExam = isAssessmentQuestionBankPublished(PHYSICS_EXAM_PREVIEW_20);

const displayedGrades = [
  ...physicsGrades.filter((grade) => grade.id.startsWith("yks-2027")),
  ...physicsGrades.filter((grade) => !grade.id.startsWith("yks-2027"))
];

const gradeTone: Record<string, string> = {
  "9": "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100",
  "10": "border-cyan-200 bg-cyan-50 text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100",
  "11": "border-indigo-200 bg-indigo-50 text-indigo-900 dark:border-indigo-400/20 dark:bg-indigo-400/5 dark:text-indigo-100",
  "12": "border-violet-200 bg-violet-50 text-violet-900 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-violet-100",
  "yks-2027-tyt": "border-cyan-200 bg-cyan-50 text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100",
  "yks-2027-ayt": "border-rose-200 bg-rose-50 text-rose-900 dark:border-rose-400/20 dark:bg-rose-400/5 dark:text-rose-100"
};

export default function PhysicsHomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <PageHeading
        eyebrow="FEN BİLİMLERİ · TYT + AYT"
        title="Fizik Öğrenme Alanı"
        description="2027 YKS için son yayımlanan MEB sınav kazanımlarına dayalı TYT–AYT çalışma yollarını ve 2028+ için TYMM sınıf anlatımlarını birlikte keşfet."
        icon={<Atom />}
        meta={`4 sınıf düzeyi · 2 YKS çalışma yolu · ${physicsLessonCount} konu anlatımı`}
      />

      <section className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-[#082c48] via-[#123e70] to-[#264c9a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.035),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-100/20 bg-white/10 px-3 py-1 text-[10px] font-black tracking-[.14em] text-sky-100">
            <Atom className="h-3.5 w-3.5" /> NETROTA · FİZİK
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Fiziği temelden ileri düzeye keşfet.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-sky-50/90">
            2027 TYT ve AYT yolları 2018 MEB programını; sınıf bazlı TYMM yolları ise yeni öğretim programını izler. Her başlıkta özet, ayrıntılı anlatım, öğrenme hedefleri ve sınav notları bulunur.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-sky-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">2027 YKS · 2018 MEB programı</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">2028+ · TYMM</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Resmî kazanım sırası</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Tam ekran okuma</span>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden rounded-3xl border border-cyan-300/25 bg-gradient-to-br from-[#0b1729] via-[#112c43] to-[#123d4c] p-5 text-white shadow-lg sm:p-6">
        <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
          <div className="flex items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-100/20 bg-cyan-300/10 text-cyan-200"><Activity className="h-6 w-6" /></span>
            <div className="min-w-0">
              <p className="text-[10px] font-black tracking-[.16em] text-cyan-200">UYGULAMALI FİZİK · ETKİLEŞİMLİ LABORATUVAR</p>
              <h2 className="mt-1 text-lg font-black tracking-tight sm:text-xl">Fizik Simülasyon Laboratuvarı</h2>
              <p className="mt-1 max-w-2xl text-sm leading-6 text-sky-50/80">Hareket ve kuvveti altı deneyde keşfet: parametreleri değiştir, animasyonu adım adım izle, canlı ölçümleri ve grafikleri karşılaştır.</p>
              <p className="mt-2 text-[11px] font-semibold text-cyan-100/80">Yatay düzlem · Eğik düzlem · Serbest düşme · Eğik atış · Çarpışma · Dairesel hareket</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 sm:justify-end">
            <Link href="/fizik/simulasyon" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-cyan-300 px-4 text-xs font-black text-slate-950 transition hover:bg-cyan-200"><Activity className="h-4 w-4" /> Laboratuvarı aç <ArrowRight className="h-4 w-4" /></Link>
            <a href="/fizik-horizontal-verileri.csv" download className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-xs font-bold text-white transition hover:bg-white/15"><Download className="h-4 w-4" /> Örnek CSV</a>
          </div>
        </div>
      </section>

      {canShowPhysicsExam && <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-400/15 dark:bg-sky-400/5">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-sky-800 shadow-sm dark:bg-slate-900 dark:text-sky-200"><Atom className="h-5 w-5" /></span>
          <div><h2 className="text-sm font-extrabold">Bilgini denemeyle ölç</h2><p className="mt-1 text-xs text-slate-600 dark:text-slate-300">AYT Fizik için 20 özgün, açıklamalı soru.</p></div>
        </div>
        <Link href="/fizik/testler" className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-800 px-4 text-xs font-extrabold text-white hover:bg-sky-900">Fizik testleri <ArrowRight className="h-3.5 w-3.5" /></Link>
      </section>}

      <section id="siniflar" className="space-y-3">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">DERS DÜZEYİ</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">Çalışma yolunu seç</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {displayedGrades.map((grade) => (
            <Link
              key={grade.id}
              href={`#sinif-${grade.id}`}
              className={`flex min-h-24 items-center justify-between gap-4 rounded-2xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${gradeTone[grade.id]}`}
            >
              <span>
                <span className="block text-xl font-black">{grade.title}</span>
                <span className="mt-1 block text-sm opacity-80">{grade.levelLabel ?? `${grade.id}. SINIF`} · {grade.units.length} ünite · {grade.units.reduce((sum, unit) => sum + unit.topics.length, 0)} konu</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <section id="konular" className="space-y-5">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">FİZİK MÜFREDAT HARİTASI</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">Üniteler ve konu anlatımları</h2>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Her başlıkta konu özeti, ayrıntılı anlatım, konuya özgü öğrenme hedefleri ve çalışma önceliği bulunur.</p>
        </div>

        {displayedGrades.map((grade) => (
          <section key={grade.id} id={`sinif-${grade.id}`} className="scroll-mt-24 space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[.14em] text-sky-700 dark:text-sky-300">
                  <GraduationCap className="h-4 w-4" /> {grade.exam} · {grade.levelLabel ?? `${grade.id}. SINIF`}
                </span>
                <h3 className="mt-1 text-lg font-black">{grade.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{grade.description}</p>
              </div>
              <a href={grade.sourceUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">{grade.id.startsWith("yks-2027") ? "MEB 2026 YKS kazanım belgesi" : "MEB TYMM programı"}</a>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {grade.units.map((unit, index) => (
                <article key={unit.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sm font-black text-sky-900 dark:bg-sky-400/10 dark:text-sky-200">{String(index + 1).padStart(2, "0")}</span>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-extrabold leading-5">{unit.title}</h4>
                      <p className="text-[10px] text-muted-foreground">{unit.topics.length} konu başlığı</p>
                    </div>
                    <Atom className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                  </div>
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {unit.topics.map((topic) => (
                      <li key={topic.slug} className="flex items-start gap-3 px-4 py-3">
                        <BookOpenText className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
                        <Link href={`/fizik/${grade.id}/${unit.slug}/${topic.slug}`} className="min-w-0 flex-1 text-xs font-semibold leading-5 text-slate-800 underline-offset-4 hover:text-sky-700 hover:underline dark:text-slate-100 dark:hover:text-sky-300">{topic.title}</Link>
                        <span className="shrink-0 rounded-md bg-sky-50 px-2 py-1 text-[9px] font-bold text-sky-700 dark:bg-sky-400/10 dark:text-sky-200">Özet + anlatım</span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-slate-100 px-4 py-3 dark:border-slate-800">
                    <a href={unit.sourceUrl} target="_blank" rel="noreferrer" className="text-[10px] font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">Bu ünitenin MEB kaynağı</a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>

      <section className="rounded-2xl border border-sky-200/70 bg-sky-50/70 p-4 text-xs leading-6 text-sky-950 dark:border-sky-400/15 dark:bg-sky-400/5 dark:text-sky-100">
        <p className="font-extrabold">YKS öncelik etiketleri nasıl okunmalı?</p>
        <p className="mt-1">Yüksek, orta ve temel destek etiketleri çalışma planı oluşturmaya yardımcı olur. AYT’de geçmiş soru konu dağılımları ve MEB kazanımları dikkate alınır; bunlar ÖSYM’nin resmî tahmini, kesin çıkma olasılığı veya garanti değildir. Temel destek konuları da diğer başlıkları anlamak için önemlidir.</p>
      </section>

      <p className="text-center text-[10px] leading-5 text-muted-foreground">2027 YKS yolları, son yayımlanan MEB/TTKB 2026 sınav kazanım belgesindeki 2018 programını esas alır. MEB, yeni TYMM programına göre ilk YKS’nin 2028’de yapılacağını açıklamıştır. 2027’ye özel yeni kazanım belgesi yayımlanırsa bu yol güncellenecektir. <a href="https://www.meb.gov.tr/yks-ve-lgsde-yeni-mufredata-uyumlu-soru-modeli-2028de-hayata-gececek/haber/39265/tr" target="_blank" rel="noreferrer" className="font-bold underline">MEB açıklaması</a>.</p>
    </div>
  );
}
