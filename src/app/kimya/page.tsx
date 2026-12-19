import Link from "next/link";
import { ArrowRight, Atom, BookOpenText, FlaskConical } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { chemistryGrades } from "@/lib/subjects/chemistry";

export const metadata = {
  title: "Kimya Öğrenme Alanı | NetRota",
  description: "MEB öğretim programı ve 2027 YKS kapsamına göre TYT ve AYT kimya konu anlatımları, örnekler ve tam ekran okuma."
};

function ExamMap({ grade }: { grade: (typeof chemistryGrades)[number] }) {
  const count = grade.units.reduce((total, unit) => total + unit.topics.length, 0);
  const isTyt = grade.exam === "TYT";
  return (
    <section id={grade.id} className="scroll-mt-24 space-y-4">
      <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${isTyt ? "border-cyan-200 bg-cyan-50 text-cyan-950 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100" : "border-violet-200 bg-violet-50 text-violet-950 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-violet-100"}`}>
        <div>
          <p className="text-[10px] font-black tracking-[.16em]">{grade.levelLabel}</p>
          <h2 className="mt-1 text-xl font-black">{grade.title}</h2>
          <p className="mt-1 text-xs leading-5 opacity-80">{grade.description}</p>
        </div>
        <div className="rounded-xl border border-current/15 bg-white/70 px-3 py-2 text-center dark:bg-slate-950/40">
          <span className="block text-xl font-black tabular-nums">{count}</span>
          <span className="text-[9px] font-bold tracking-wide">KONU</span>
        </div>
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {grade.units.map((unit, unitIndex) => (
          <article key={unit.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black ${isTyt ? "bg-cyan-100 text-cyan-900 dark:bg-cyan-400/10 dark:text-cyan-200" : "bg-violet-100 text-violet-900 dark:bg-violet-400/10 dark:text-violet-200"}`}>{String(unitIndex + 1).padStart(2, "0")}</span>
              <div className="min-w-0"><h3 className="text-sm font-extrabold leading-5">{unit.title}</h3><p className="mt-1 text-[10px] text-muted-foreground">{unit.topics.length} konu başlığı</p></div>
            </div>
            <div className="divide-y divide-slate-100 p-1 dark:divide-slate-800">
              {unit.topics.map((topic) => (
                <Link key={topic.slug} href={`/kimya/${grade.id}/${unit.slug}/${topic.slug}`} className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition ${isTyt ? "hover:bg-cyan-50 dark:hover:bg-cyan-400/10" : "hover:bg-violet-50 dark:hover:bg-violet-400/10"}`}>
                  <BookOpenText className={`h-4 w-4 shrink-0 ${isTyt ? "text-cyan-700 dark:text-cyan-300" : "text-violet-700 dark:text-violet-300"}`} />
                  <span className="min-w-0 flex-1 text-sm font-semibold leading-5 text-slate-800 dark:text-slate-100">{topic.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5" />
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function ChemistryHomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 pb-12">
      <PageHeading eyebrow="FEN BİLİMLERİ · 2027 YKS" title="Kimya Öğrenme Alanı" description="TYT ve AYT kimyayı ayrı çalışma yollarında öğren. Konu özetleri, adım adım açıklamalar, küçük çözümlü örnekler ve sınavda dikkat edilecek noktalar bir arada." icon={<Atom />} meta="MEB · TTKB 2027 YKS kapsamı · TYT + AYT · Tam ekran okuma" />
      <section className="relative overflow-hidden rounded-3xl border border-cyan-200/70 bg-gradient-to-br from-[#082f49] via-[#12536c] to-[#386a9b] p-5 text-white shadow-lg shadow-cyan-950/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10 shadow-[0_0_0_18px_rgba(255,255,255,.03),0_0_0_38px_rgba(255,255,255,.02)]" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.14em] text-cyan-100"><FlaskConical className="h-3.5 w-3.5" /> NETROTA · KİMYA</span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Formülü ezberleme, ne anlattığını öğren.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-cyan-50/90">Her konu önce sade bir dille açıklanır; ardından kavramların birbiriyle ilişkisi kurulur. Uygun yerlerde kısa örneklerle formülün nasıl kullanıldığı gösterilir. Böylece yalnızca sonucu değil, sonuca nasıl ulaşıldığını da öğrenirsin.</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold text-cyan-50">
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">MEB / TTKB kaynakları</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Ayrı TYT / AYT yolları</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Örnekli konu anlatımı</span>
            <span className="rounded-lg border border-white/15 bg-white/10 px-3 py-2">Tam ekran okuma</span>
          </div>
        </div>
      </section>
      <section className="grid gap-3 sm:grid-cols-2">
        {chemistryGrades.map((grade) => (
          <a key={grade.id} href={`#${grade.id}`} className={`flex min-h-28 items-center justify-between gap-4 rounded-2xl border p-5 transition hover:-translate-y-0.5 hover:shadow-md ${grade.exam === "TYT" ? "border-cyan-200 bg-cyan-50 text-cyan-950 dark:border-cyan-400/20 dark:bg-cyan-400/5 dark:text-cyan-100" : "border-violet-200 bg-violet-50 text-violet-950 dark:border-violet-400/20 dark:bg-violet-400/5 dark:text-violet-100"}`}>
            <div><p className="text-[10px] font-black tracking-[.15em]">{grade.levelLabel}</p><h2 className="mt-1 text-lg font-black">{grade.title}</h2><p className="mt-1 text-xs opacity-80">{grade.units.length} ünite · {grade.units.reduce((n, unit) => n + unit.topics.length, 0)} konu</p></div>
            <ArrowRight className="h-5 w-5 shrink-0" />
          </a>
        ))}
      </section>
      {chemistryGrades.map((grade) => <ExamMap key={grade.id} grade={grade} />)}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="font-bold">Müfredat ve kaynak notu</p>
        <p className="mt-1">TYT ve AYT çalışma yolları TTKB'nin 2027 YKS için yayımladığı resmî konu ve kazanım belgesine göre ayrılmıştır. Belgenin kimya bölümü 2018 Kimya Dersi Öğretim Programı'nın 9–12. sınıf kazanımlarını içerir; 9–10. sınıf başlıkları TYT, 11–12. sınıf başlıkları AYT çalışma yolunda ele alınır. 2024 Türkiye Yüzyılı Maarif Modeli Kimya Programı güncel sınıf temalarını ve öğretim yaklaşımını ayrıca kontrol etmek için kullanılır; 2027 sınav kapsamının yerine geçirilmez. İçerikler NetRota için özgün ve öğretici biçimde yeniden yazılmıştır.</p>
        <div className="mt-3 flex flex-wrap gap-4">
          <a href="https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf" target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline underline-offset-4 dark:text-cyan-300">MEB TTKB · 2027 YKS konu ve kazanımları</a>
          <a href="https://tymm.meb.gov.tr/ogretim-programlari/ders/kimya-dersi" target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline underline-offset-4 dark:text-cyan-300">MEB · Türkiye Yüzyılı Maarif Modeli Kimya</a>
          <a href="https://tymm.meb.gov.tr/upload/program/2024programkim9101112Onayli.pdf" target="_blank" rel="noreferrer" className="font-bold text-cyan-800 underline underline-offset-4 dark:text-cyan-300">MEB · Onaylı Kimya Öğretim Programı (PDF)</a>
        </div>
      </section>
    </main>
  );
}
