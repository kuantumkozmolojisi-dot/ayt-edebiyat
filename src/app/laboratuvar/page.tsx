import Link from "next/link";
import { Activity, ArrowRight, Atom, Calculator, CheckCircle2, Clock3, Dna, FlaskConical, Microscope, Orbit, Sparkles } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export const metadata = {
  title: "Bilim Laboratuvarı",
  description: "Fizik simülasyonlarını keşfet; biyoloji, kimya, matematik ve diğer bilim alanlarında geliştirilecek laboratuvarları takip et."
};

const areas = [
  { title: "Fizik", subtitle: "Hareket, kuvvet, enerji ve elektromanyetizma", description: "25 deney, 3B düzenek, ayarlanabilir parametreler, canlı ölçümler ve grafikler.", version: "v0.5.0", status: "Kullanıma açık", available: true, href: "/fizik/simulasyon", icon: Atom, tone: "from-sky-600 to-indigo-700", detail: "25 simülasyon" },
  { title: "Biyoloji", subtitle: "Hücreden ekosisteme canlı sistemler", description: "Hücre yapısı, organeller, genetik, sistemler ve ekosistemler için etkileşimli modeller.", href: "", version: "Sıradaki alan", status: "Geliştirme aşamasında", available: false, icon: Dna, tone: "from-emerald-500 to-teal-700", detail: "Yeni eklenecek" },
  { title: "Kimya", subtitle: "Moleküller, tepkimeler ve çözeltiler", description: "Molekül geometrisi, bağlar, tepkime hızı, denge ve çözelti davranışlarını görselleştiren deneyler.", href: "", version: "Yol haritasında", status: "Geliştirme aşamasında", available: false, icon: FlaskConical, tone: "from-violet-500 to-fuchsia-700", detail: "Yeni eklenecek" },
  { title: "Matematik", subtitle: "Geometri, fonksiyonlar ve dinamik modeller", description: "Grafikler, dönüşümler, vektörler, geometri ve üç boyutlu matematiksel yapılar.", href: "", version: "Yol haritasında", status: "Geliştirme aşamasında", available: false, icon: Calculator, tone: "from-amber-500 to-orange-700", detail: "Yeni eklenecek" },
  { title: "Astronomi ve Uzay", subtitle: "Gezegenler, yörüngeler ve gök olayları", description: "Güneş sistemi, yörünge hareketleri, ölçekler ve gök cisimlerinin etkileşimleri.", href: "", version: "Gelecek alan", status: "Planlama aşamasında", available: false, icon: Orbit, tone: "from-indigo-500 to-slate-800", detail: "Yeni eklenecek" },
  { title: "Bilimsel Keşifler", subtitle: "Disiplinler arası deneyler ve modeller", description: "Bilimsel yöntem, veri analizi ve farklı alanları birleştiren etkileşimli keşifler.", href: "", version: "Gelecek alan", status: "Planlama aşamasında", available: false, icon: Microscope, tone: "from-rose-500 to-pink-700", detail: "Yeni eklenecek" }
];

const roadmap = [
  { number: "01", title: "Fizik laboratuvarı", detail: "25 deney tek merkezde · 3B çalışma alanı", state: "AÇIK" },
  { number: "02", title: "Biyoloji simülasyonları", detail: "Hücre, genetik ve canlı sistemler", state: "SIRADA" },
  { number: "03", title: "Kimya simülasyonları", detail: "Moleküller ve tepkime modelleri", state: "PLANLANDI" },
  { number: "04", title: "Matematik laboratuvarı", detail: "Geometri ve dinamik matematik modelleri", state: "PLANLANDI" }
];

export default function ScienceLaboratoryPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-7 pb-10">
      <PageHeading eyebrow="NETROTA · BİLİM VE KEŞİF MERKEZİ" title="Bilim Laboratuvarı" description="Bütün etkileşimli deneylerin tek adresi. Bilim alanını seç, laboratuvara gir ve modelleri kendi parametrelerinle keşfet." icon={<Microscope />} meta="Tek merkez · Sürümlü simülasyonlar · Açık geliştirme durumu" />

      <section className="relative overflow-hidden rounded-[30px] border border-slate-800 bg-[radial-gradient(circle_at_82%_8%,rgba(56,189,248,.25),transparent_28%),linear-gradient(125deg,#07182b,#102b49_56%,#252b59)] p-5 text-white shadow-xl sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-20 h-72 w-72 rounded-full border border-white/10 shadow-[0_0_0_22px_rgba(255,255,255,.025),0_0_0_48px_rgba(255,255,255,.02)]" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.15em] text-sky-100"><Sparkles className="h-3.5 w-3.5" /> BİLİMİ DENEYİMLE</span>
            <span className="rounded-full border border-amber-200/25 bg-amber-300/10 px-3 py-1.5 text-[10px] font-black text-amber-100">PLATFORM v0.1.0 · GELİŞTİRİLİYOR</span>
          </div>
          <h2 className="mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">Merak ettiğin bilimi, deneyerek öğren.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200">Burası NetRota'nın deney ve simülasyon merkezi. Her alan aynı tasarım dili, sürüm takibi ve bilimsel açıklama standardıyla hazırlanacak. Hazır olan laboratuvarlar açılır; geliştirilmekte olanlar açıkça işaretlenir.</p>
          <div className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 p-3"><p className="text-2xl font-black tabular-nums">1</p><p className="text-[10px] font-semibold text-slate-300">Açık laboratuvar</p></div>
            <div className="rounded-2xl border border-white/10 bg-white/10 p-3"><p className="text-2xl font-black tabular-nums">5</p><p className="text-[10px] font-semibold text-slate-300">Geliştirilecek alan</p></div>
            <div className="col-span-2 rounded-2xl border border-white/10 bg-white/10 p-3 sm:col-span-1"><p className="text-2xl font-black">3B</p><p className="text-[10px] font-semibold text-slate-300">Etkileşimli deneyler</p></div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div><p className="text-[10px] font-black tracking-[.16em] text-sky-700 dark:text-sky-300">LABORATUVAR KATALOĞU</p><h2 className="mt-1 text-xl font-black tracking-tight">Bilim alanını seç</h2><p className="mt-1 text-xs text-muted-foreground">Açık olanı başlat; diğer alanların hazırlık durumunu takip et.</p></div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"><Activity className="h-3.5 w-3.5" /> Canlı geliştirme haritası</span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {areas.map((area) => {
            const Icon = area.icon;
            const card = (
              <article className={"group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-2xl border p-4 shadow-sm transition " + (area.available ? "border-sky-200 bg-white hover:-translate-y-0.5 hover:shadow-lg dark:border-sky-400/25 dark:bg-slate-900" : "border-slate-200 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-900/50")}>
                <div className="flex items-start justify-between gap-3">
                  <span className={"flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-md " + area.tone}><Icon className="h-6 w-6" /></span>
                  <span className={"inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[9px] font-black " + (area.available ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : "bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-100")}>{area.available ? <CheckCircle2 className="h-3 w-3" /> : <Clock3 className="h-3 w-3" />}{area.status}</span>
                </div>
                <div className="mt-4"><p className="text-[10px] font-black tracking-[.14em] text-muted-foreground">{area.subtitle}</p><h3 className="mt-1 text-xl font-black tracking-tight">{area.title}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{area.description}</p></div>
                <div className="mt-auto flex items-end justify-between gap-2 pt-4">
                  <span className="text-[10px] font-black text-slate-500 dark:text-slate-400">{area.version} · {area.detail}</span>
                  {area.available ? <span className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-3 py-2 text-[10px] font-black text-white transition group-hover:bg-sky-800">Laboratuvara gir <ArrowRight className="h-3.5 w-3.5" /></span> : <span className="rounded-xl border border-dashed border-slate-300 px-3 py-2 text-[10px] font-bold text-slate-500 dark:border-slate-700 dark:text-slate-400">Yakında</span>}
                </div>
              </article>
            );
            return area.available ? <Link key={area.title} href={area.href} className="block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500">{card}</Link> : <div key={area.title} aria-label={area.title + " laboratuvarı geliştirme aşamasında"}>{card}</div>;
          })}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200"><Activity className="h-4 w-4" /></span><div><h2 className="text-sm font-black">Geliştirme yol haritası</h2><p className="text-[10px] text-muted-foreground">Alanlar hazır oldukça bu merkezden açılacak.</p></div></div>
          <ol className="mt-4 space-y-3">
            {roadmap.map((item) => <li key={item.number} className="flex items-center gap-3"><span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black " + (item.state === "AÇIK" ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200" : item.state === "SIRADA" ? "bg-sky-100 text-sky-900 dark:bg-sky-400/10 dark:text-sky-200" : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400")}>{item.number}</span><span className="min-w-0 flex-1"><span className="block text-xs font-extrabold">{item.title}</span><span className="mt-0.5 block text-[10px] text-muted-foreground">{item.detail}</span></span><span className="shrink-0 text-[9px] font-black text-slate-400">{item.state}</span></li>)}
          </ol>
        </div>
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 to-sky-50 p-4 dark:border-indigo-400/20 dark:from-indigo-950/30 dark:to-slate-900 sm:p-5">
          <div className="flex items-center gap-2 text-indigo-950 dark:text-indigo-100"><Sparkles className="h-4 w-4" /><h2 className="text-sm font-black">Ortak laboratuvar standardı</h2></div>
          <div className="mt-3 space-y-2 text-xs leading-5 text-indigo-950/80 dark:text-indigo-100/80">
            <p>• Sürüm adı ve geliştirme durumu açıkça gösterilir.</p>
            <p>• Deneyler tek katalogdan bulunur; dağınık listeler oluşturulmaz.</p>
            <p>• Model, parametreler, ölçümler ve grafikler aynı çalışma alanındadır.</p>
            <p>• 3B sahne fiziksel modeli görselleştirir; hesaplamalar açıklanan denklemlere dayanır.</p>
          </div>
          <Link href="/fizik/simulasyon" className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-indigo-700 px-4 text-xs font-extrabold text-white hover:bg-indigo-800">Açık laboratuvarı dene <ArrowRight className="h-3.5 w-3.5" /></Link>
        </div>
      </section>

      <p className="text-center text-[10px] leading-5 text-muted-foreground">“Geliştirme aşamasında” olarak işaretlenen alanlar henüz kullanılabilir simülasyon içermez.</p>
    </div>
  );
}
