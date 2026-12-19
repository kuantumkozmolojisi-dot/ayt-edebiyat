import Link from "next/link";
import { ArrowRight, BookOpenText, Dna, Leaf } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { biologyGrades } from "@/lib/subjects/biology";

const examPaths = biologyGrades.filter((grade) => grade.id.startsWith("yks-2027"));
const classPaths = biologyGrades.filter((grade) => ["9", "10", "11", "12"].includes(grade.id));

function BiologyMap({ grade }: { grade: (typeof biologyGrades)[number] }) {
  const count = grade.units.reduce((total, unit) => total + unit.topics.length, 0);
  return (
    <section id={grade.id} className="space-y-4 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950 dark:border-emerald-400/20 dark:bg-emerald-400/5 dark:text-emerald-100">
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
        {grade.units.map((unit, index) => (
          <article key={unit.slug} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="border-b border-slate-100 bg-slate-50/80 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-xs font-black text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200">{String(index + 1).padStart(2, "0")}</span>
                <div><h3 className="text-sm font-extrabold leading-5">{unit.title}</h3><p className="mt-1 text-[10px] text-muted-foreground">{unit.topics.length} konu başlığı</p></div>
              </div>
            </div>
            <div className="divide-y divide-slate-100 p-1 dark:divide-slate-800">
              {unit.topics.map((topic) => (
                <Link key={topic.slug} href={`/biyoloji/${grade.id}/${unit.slug}/${topic.slug}`} className="group flex min-h-12 items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-emerald-50 dark:hover:bg-emerald-400/10">
                  <BookOpenText className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <span className="min-w-0 flex-1 text-sm font-semibold leading-5 text-slate-800 dark:text-slate-100">{topic.title}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-700" />
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export const metadata = {
  title: "Biyoloji Öğrenme Alanı | NetRota",
  description: "MEB Türkiye Yüzyılı Maarif Modeli ve 2027 YKS kapsamına göre biyoloji konu haritası, özetler, anlatımlar ve tam ekran okuma."
};

export default function BiologyHomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 pb-12">
      <PageHeading eyebrow="FEN BİLİMLERİ · 2027 YKS" title="Biyoloji Öğrenme Alanı" description="TYT ve AYT biyoloji konularını ayrı çalışma yollarında öğren. Ayrıca 9, 10, 11 ve 12. sınıfın MEB temalarını takip et. Her konuda özet, açıklayıcı anlatım ve tam ekran okuma modu bulunur." icon={<Dna />} meta="MEB TYMM · 2027 YKS · TYT + AYT · Tam ekran okuma" />
      <section className="relative overflow-hidden rounded-3xl border border-emerald-200/70 bg-gradient-to-br from-[#073b35] via-[#12604f] to-[#287b68] p-5 text-white shadow-lg shadow-emerald-950/10 sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10 shadow-[0_0_0_18px_rgba(255,255,255,.03),0_0_0_38px_rgba(255,255,255,.02)]" />
        <div className="relative max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.14em] text-emerald-100"><Leaf className="h-3.5 w-3.5" /> NETROTA · BİYOLOJİ</span>
          <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">Yaşamın mantığını keşfet.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-emerald-50/90">Önce temel kavramları öğren, sonra hücreden ekosisteme ve genetik bilgiden insan fizyolojisine uzanan bağlantıları kur. Okuma ekranında yazı boyutunu ayarlayarak dikkatini derse verebilirsin.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {examPaths.map((grade) => <a key={grade.id} href={`#${grade.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold transition hover:bg-white/20">{grade.exam} Biyoloji <ArrowRight className="h-4 w-4" /></a>)}
          </div>
        </div>
      </section>
      <div className="space-y-3">
        <div><p className="text-xs font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">SINAV HAZIRLIĞI</p><h2 className="text-xl font-black">TYT ve AYT konu haritası</h2></div>
        {examPaths.map((grade) => <BiologyMap key={grade.id} grade={grade} />)}
      </div>
      <div className="space-y-3">
        <div><p className="text-xs font-black tracking-[.16em] text-emerald-700 dark:text-emerald-300">SINIF DÜZEYİ</p><h2 className="text-xl font-black">9, 10, 11 ve 12. sınıf temaları</h2><p className="text-sm leading-6 text-muted-foreground">Sınıf haritaları Türkiye Yüzyılı Maarif Modeli biyoloji programına göre düzenlenmiştir.</p></div>
        {classPaths.map((grade) => <BiologyMap key={grade.id} grade={grade} />)}
      </div>
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
        <p className="font-bold">Resmî kaynaklar</p>
        <div className="mt-2 flex flex-wrap gap-4">
          <a href="https://tymm.meb.gov.tr/ogretim-programlari/ders/biyoloji-dersi" target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-300">MEB · Türkiye Yüzyılı Maarif Modeli Biyoloji</a>
          <a href="https://ttkb.meb.gov.tr/www/osym-tarafindan-2027-yilinda-gerceklestirilecek-yuksekogretim-kurumlari-sinavi039na-yks-esas-derslere-ait-konu-ve-kazanimlar-bakanligimizca-belirlendi/icerik/950/tr" target="_blank" rel="noreferrer" className="font-bold text-emerald-700 underline dark:text-emerald-300">MEB TTKB · 2027 YKS konu ve kazanımları</a>
        </div>
      </section>
    </main>
  );
}
