import Link from "next/link";
import { ArrowRight, Atom, BookOpenText, GraduationCap } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { getPhysicsLesson, physicsLessonCount } from "@/lib/physics-lessons";
import { physicsYksComplementaryCount, getPhysicsYksComplementsByExam, physicsYksSourceLinks } from "@/lib/physics-yks-complements";
import { physicsGrades } from "@/lib/subjects/physics";

export const metadata = {
  title: "Fizik Öğrenme Alanı",
  description: "MEB fizik konu haritası, TYT–AYT tamamlayıcı başlıklar, ayrıntılı anlatım ve geçmiş YKS çalışma öncelikleri."
};

const gradeTone: Record<string, string> = {
  "9": "border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100",
  "10": "border-cyan-200 bg-cyan-50 text-cyan-900 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100",
  "11": "border-indigo-200 bg-indigo-50 text-indigo-900 dark:border-indigo-400/20 dark:bg-indigo-400/5 dark:text-indigo-100",
  "12": "border-violet-200 bg-violet-50 text-violet-900 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-violet-100"
};

const priorityTone = {
  yüksek: "bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-200",
  orta: "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200",
  temel: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
} as const;

const priorityLabel = {
  yüksek: "Geçmiş YKS · Yüksek",
  orta: "Geçmiş YKS · Orta",
  temel: "Temel destek"
} as const;

export default function PhysicsHomePage() {
  const tytComplements = getPhysicsYksComplementsByExam("TYT");
  const aytComplements = getPhysicsYksComplementsByExam("AYT");

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-8">
      <PageHeading
        eyebrow="FEN BİLİMLERİ · TYT + AYT"
        title="Fizik Öğrenme Alanı"
        description="Güncel MEB 9–12 konu haritasını kısa özet, ayrıntılı anlatım ve sınav notlarıyla çalış. Geçmiş YKS kapsamındaki tamamlayıcı başlıklar ayrıca listelenir."
        icon={<Atom />}
        meta={`${physicsGrades.length} sınıf · ${physicsLessonCount} MEB konusu · ${physicsYksComplementaryCount} YKS tamamlayıcı konu`}
      />

      <section className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-[#082c48] via-[#123e70] to-[#264c9a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-white/15 shadow-[0_0_0_18px_rgba(255,255,255,.035),0_0_0_38px_rgba(255,255,255,.025)]" />
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-100/20 bg-white/10 px-3 py-1 text-[10px] font-black tracking-[.14em] text-sky-100">
            <Atom className="h-3.5 w-3.5" /> NETROTA · FİZİK
          </span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Fiziği temelden sınav düzeyine öğren.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-sky-50/90">
            Önce MEB sınıf haritasındaki konuları tamamla; ardından geçmiş TYT–AYT konu listelerinde ayrı geçen tamamlayıcı başlıklarla kapsamı pekiştir. Her konuda tam ekran okuma bulunur.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-sky-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">TYT · 9–10. sınıf</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">AYT · 11–12. sınıf</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">MEB konu sırası</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Tam ekran okuma</span>
          </div>
        </div>
      </section>

      <section id="siniflar" className="space-y-3">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">DERS DÜZEYİ</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">Sınıfını seç</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {physicsGrades.map((grade) => (
            <Link
              key={grade.id}
              href={`#sinif-${grade.id}`}
              className={`flex min-h-24 items-center justify-between gap-4 rounded-2xl border p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${gradeTone[grade.id]}`}
            >
              <span>
                <span className="block text-xl font-black">{grade.title}</span>
                <span className="mt-1 block text-sm opacity-80">{grade.exam} hazırlık · {grade.units.length} ünite · {grade.units.reduce((sum, unit) => sum + unit.topics.length, 0)} konu</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <section id="konular" className="space-y-5">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">GÜNCEL MEB MÜFREDATI</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">9–12. sınıf üniteleri ve konu anlatımları</h2>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Bu bölüm MEB Türkiye Yüzyılı Maarif Modeli sınıf ve ünite yapısını izler.</p>
        </div>

        {physicsGrades.map((grade) => (
          <section key={grade.id} id={`sinif-${grade.id}`} className="scroll-mt-24 space-y-3">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-black tracking-[.14em] text-sky-700 dark:text-sky-300">
                  <GraduationCap className="h-4 w-4" /> {grade.exam} · SINIF {grade.id}
                </span>
                <h3 className="mt-1 text-lg font-black">{grade.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{grade.description}</p>
              </div>
              <a href={grade.sourceUrl} target="_blank" rel="noreferrer" className="text-xs font-bold text-sky-700 underline underline-offset-4 dark:text-sky-300">MEB programı</a>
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
                    {unit.topics.map((topic) => {
                      const lesson = getPhysicsLesson(topic.slug);
                      return (
                        <li key={topic.slug} className="flex flex-wrap items-center gap-2 px-4 py-3">
                          <BookOpenText className="h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
                          <Link href={`/fizik/${grade.id}/${unit.slug}/${topic.slug}`} className="min-w-0 flex-1 text-xs font-semibold leading-5 text-slate-800 underline-offset-4 hover:text-sky-700 hover:underline dark:text-slate-100 dark:hover:text-sky-300">{topic.title}</Link>
                          {lesson && <span className={`shrink-0 rounded-md px-2 py-1 text-[9px] font-bold ${priorityTone[lesson.priority]}`}>{priorityLabel[lesson.priority]}</span>}
                        </li>
                      );
                    })}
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

      <section id="yks-tamamlayici" className="space-y-5 rounded-3xl border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-400/15 dark:bg-amber-400/[0.04] sm:p-6">
        <div>
          <p className="text-[10px] font-black tracking-[.16em] text-amber-800 dark:text-amber-300">YKS KAPSAMINI TAMAMLA</p>
          <h2 className="mt-1 text-xl font-black tracking-tight">TYT–AYT tamamlayıcı konuları</h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">Bu başlıklar güncel MEB sınıf haritasındaki 82 konudan ayrı tutulur. Geçmiş YKS konu listelerinde ayrıca yer alan veya yeni ünite adları içinde bağımsız başlık olarak görünmeyen kapsamı tamamlar.</p>
        </div>
        {[
          {exam:"TYT" as const,items:tytComplements},
          {exam:"AYT" as const,items:aytComplements}
        ].map((group)=>(
          <div key={group.exam} className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">{group.exam} tamamlayıcı konuları</h3>
              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-900 dark:text-slate-300">{group.items.length} konu</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {group.items.map((lesson)=>(
                <Link key={lesson.slug} href={`/fizik/yks/${lesson.exam.toLowerCase()}/${lesson.slug}`} className="flex min-h-14 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-3 transition hover:border-amber-300 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <BookOpenText className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-300"/>
                  <span className="min-w-0 flex-1 text-xs font-semibold leading-5">{lesson.title}</span>
                  <span className={`shrink-0 rounded-md px-2 py-1 text-[9px] font-bold ${priorityTone[lesson.priority]}`}>{priorityLabel[lesson.priority]}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400"/>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-sky-200/70 bg-sky-50/70 p-4 text-xs leading-6 text-sky-950 dark:border-sky-400/15 dark:bg-sky-400/5 dark:text-sky-100">
        <p className="font-extrabold">YKS öncelik etiketleri nasıl okunmalı?</p>
        <p className="mt-1">Yüksek, orta ve temel destek etiketleri geçmiş sınav dağılımlarına göre çalışma sırasını belirlemeye yardımcı olur. ÖSYM gelecekte hangi konudan kaç soru çıkacağını veya konu bazında resmî olasılığı yayımlamaz. Geçmiş sınav dağılımları gelecek sınav için garanti değildir.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <a href={physicsYksSourceLinks.mebDistribution} target="_blank" rel="noreferrer" className="font-bold text-sky-800 underline underline-offset-4 dark:text-sky-200">MEB Yenimahalle 2021–2025 konu dağılım çizelgesi</a>
          <a href={physicsYksSourceLinks.independentAytDistribution} target="_blank" rel="noreferrer" className="font-bold text-sky-800 underline underline-offset-4 dark:text-sky-200">2018–2026 bağımsız AYT dağılım analizi</a>
          <a href={physicsYksSourceLinks.officialOgmAytBook} target="_blank" rel="noreferrer" className="font-bold text-sky-800 underline underline-offset-4 dark:text-sky-200">OGM AYT Fizik çalışma kaynağı</a>
          <a href={physicsYksSourceLinks.officialOsym2026} target="_blank" rel="noreferrer" className="font-bold text-sky-800 underline underline-offset-4 dark:text-sky-200">ÖSYM 2026 resmî soru kitapçıkları</a>
        </div>
      </section>

      <p className="text-center text-[10px] leading-5 text-muted-foreground">MEB konu haritası güncel Türkiye Yüzyılı Maarif Modeli Fizik Dersi programına göre; tamamlayıcı liste geçmiş YKS dağılım çizelgeleri dikkate alınarak hazırlanmıştır.</p>
    </div>
  );
}
