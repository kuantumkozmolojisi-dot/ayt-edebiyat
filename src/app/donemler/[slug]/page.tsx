import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, Lightbulb } from "lucide-react";
import { getPeriod, getPeriodQuestions } from "@/lib/queries";
import { PeriodQuickCheck } from "@/components/period-quick-check";
import { PeriodAuthorCatalog } from "@/components/period-author-catalog";
import { PreIslamicGuide } from "@/components/pre-islamic-guide";

type Work = { id: string; title: string; slug: string; genre: string | null; summary: string; publish_year: number | null };
type Author = {
  id: string;
  name: string;
  slug: string;
  bio: string;
  birth_year: number | null;
  death_year: number | null;
  works: Work[];
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const period = await getPeriod(params.slug);
  return {
    title: period?.name ?? "Edebiyat Dönemi",
    description: period?.summary ?? "Türk edebiyatı dönemleri, yazarları ve eserleri."
  };
}

export default async function PeriodDetailPage({ params }: { params: { slug: string } }) {
  const [period, periodQuestions] = await Promise.all([getPeriod(params.slug), getPeriodQuestions(params.slug)]);
  if (!period) notFound();

  const authorOrder: Record<string, string[]> = {
    "islamiyet-oncesi": ["Bilge Tonyukuk", "Yolluğ Tigin", "Aprınçur Tigin"],
    "halk-edebiyati": ["Yunus Emre", "Karacaoğlan", "Âşık Veysel Şatıroğlu"],
    "gecis-donemi": ["Yusuf Has Hacib", "Kaşgarlı Mahmud", "Edip Ahmet Yükneki", "Ahmet Yesevi"]
  };
  const preferred = authorOrder[period.slug] ?? [];
  const authors = ([...(period.authors ?? [])] as Author[]).sort((a, b) => {
    const ai = preferred.indexOf(a.name);
    const bi = preferred.indexOf(b.name);
    if (ai !== -1 || bi !== -1) return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    if (a.birth_year && b.birth_year) return a.birth_year - b.birth_year;
    if (a.birth_year) return -1;
    if (b.birth_year) return 1;
    return a.name.localeCompare(b.name, "tr");
  });
  const topics = [...(period.topics ?? [])].sort((a: any, b: any) => a.title.localeCompare(b.title, "tr"));

  return (
    <article className="mx-auto max-w-5xl space-y-10">
      <header className="overflow-hidden rounded-3xl border bg-gradient-to-br from-amber-50 via-white to-orange-50 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-800">
          <span className="rounded-full bg-amber-100 px-3 py-1">AYT çalışma rehberi</span>
          <span className="flex items-center gap-1"><CalendarDays size={14} /> {period.start_year ?? "?"}–{period.end_year ?? "?"}</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">{period.name}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">{period.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <a href="#donem-ozellikleri" className="rounded-full bg-slate-900 px-4 py-2 font-medium text-white">Dönemi öğren</a>
          {period.slug === "islamiyet-oncesi" && <a href="#turk-destanlari" className="rounded-full border border-violet-200 bg-violet-50 px-4 py-2 font-medium text-violet-900">Destanlar</a>}
          {period.slug === "islamiyet-oncesi" && <a href="#orhun-yazitlari" className="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 font-medium text-sky-900">Orhun Yazıtları</a>}
          <a href="#yazar-eser" className="rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800">Yazar–eser tablosu</a>
          <a href="#kendini-dene" className="rounded-full border border-slate-300 bg-white px-4 py-2 font-medium text-slate-800">Kendini dene</a>
        </div>
      </header>

      {period.slug === "tanzimat" && <section id="donem-ozellikleri" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-amber-100 p-2 text-amber-900"><BookOpen size={22} /></span>
          <div><p className="text-sm font-semibold text-amber-800">01 · Büyük resim</p><h2 className="text-2xl font-bold">Dönemin temel özellikleri</h2></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Batı etkisi", "Fransız edebiyatı örnek alınarak roman, tiyatro, makale ve eleştiri gibi türler yaygınlaşmaya başladı."],
            ["Gazetenin rolü", "Gazete, yeni fikirlerin ve edebî türlerin okura ulaşmasında önemli bir araç oldu."],
            ["Toplumsal konular", "Vatan, hürriyet, adalet, eşitlik, eğitim ve yanlış Batılılaşma gibi konular işlendi."],
            ["Dil tartışması", "Özellikle ilk dönemde halka ulaşma düşüncesiyle daha anlaşılır bir dil arayışı öne çıktı."]
          ].map(([title, body]) => (
            <div key={title} className="rounded-2xl border bg-card p-5">
              <h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>}

      {period.slug !== "tanzimat" && <section id="donem-ozellikleri" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-amber-100 p-2 text-amber-900"><BookOpen size={22} /></span>
          <div><p className="text-sm font-semibold text-amber-800">01 · Büyük resim</p><h2 className="text-2xl font-bold">{period.name} döneminin genel çerçevesi</h2></div>
        </div>
        <div className="rounded-2xl border bg-card p-5">
          <p className="leading-7 text-muted-foreground">{period.summary}</p>
        </div>
      </section>}

      {period.slug === "islamiyet-oncesi" && <PreIslamicGuide />}

      {period.slug === "tanzimat" && <section className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-sky-100 p-2 text-sky-900"><GraduationCap size={22} /></span>
          <div><p className="text-sm font-semibold text-sky-800">02 · Karşılaştır</p><h2 className="text-2xl font-bold">Tanzimat I. ve II. dönem</h2></div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-sky-200 bg-sky-50/60 p-5">
            <p className="text-sm font-bold text-sky-900">I. Dönem · 1860–1876</p>
            <h3 className="mt-2 text-xl font-bold">Toplum için sanat</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Vatan, millet, hürriyet ve hak gibi toplumsal temalar.</li>
              <li>Dil ve anlatımda sadeleşme düşüncesi.</li>
              <li>Gazete, tiyatro ve öğretici yazılar ön planda.</li>
              <li>Şinasi, Namık Kemal ve Ziya Paşa öne çıkar.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-violet-200 bg-violet-50/60 p-5">
            <p className="text-sm font-bold text-violet-900">II. Dönem · 1876–1896</p>
            <h3 className="mt-2 text-xl font-bold">Sanat ve estetik kaygı</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
              <li>Bireysel konular ve estetik kaygı daha belirgin.</li>
              <li>Dil ağırlaşabilir; Batı edebiyatının etkisi artar.</li>
              <li>Şiir, tiyatro ve romanda biçim arayışları görülür.</li>
              <li>Recaizade Mahmut Ekrem ve Abdülhak Hamit öne çıkar.</li>
            </ul>
          </div>
        </div>
        <p className="rounded-xl bg-muted p-4 text-sm leading-6"><strong>Sınav ipucu:</strong> Bu ayrım genel eğilimi anlatır; her sanatçıyı tek bir kalıba sokmaz. Ahmet Mithat gibi yazarlar dönemler arası üretimleriyle ayrıca değerlendirilmelidir.</p>
      </section>}

      <section id="yazar-eser" className="scroll-mt-24 space-y-4">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-emerald-100 p-2 text-emerald-900"><BookOpen size={22} /></span>
          <div><p className="text-sm font-semibold text-emerald-800">03 · Ezber tablosu</p><h2 className="text-2xl font-bold">Önemli yazarlar ve eserleri</h2></div>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">Aşağıdaki eserler sitenin mevcut yazar–eser kayıtlarından alınmıştır. Her yazarın kartında kayıtlı eserleri ve türleri listelenir.</p>
        <PeriodAuthorCatalog authors={authors} periodSlug={period.slug} periodName={period.name} />
      </section>

      {topics.length > 0 && period.slug !== "islamiyet-oncesi" && <section className="space-y-4">
        <div className="flex items-center gap-3"><span className="rounded-xl bg-indigo-100 p-2 text-indigo-900"><Lightbulb size={22} /></span><div><p className="text-sm font-semibold text-indigo-800">04 · Derinleş</p><h2 className="text-2xl font-bold">Dönem konu notları</h2></div></div>
        <div className="space-y-3">{topics.map((topic: any) => <details key={topic.id} className="group rounded-2xl border p-5"><summary className="cursor-pointer list-none font-semibold marker:hidden">{topic.title}<span className="float-right text-muted-foreground transition group-open:rotate-180">⌄</span><p className="mt-2 text-sm font-normal text-muted-foreground">{topic.summary}</p></summary><div className="mt-4 space-y-3 border-t pt-4 text-sm leading-7"><p>{topic.detail}</p>{topic.exam_note && <p className="rounded-lg bg-amber-50 p-3 text-amber-950"><strong>AYT notu:</strong> {topic.exam_note}</p>}</div></details>)}</div>
      </section>}

      {period.slug === "tanzimat" && <section className="rounded-2xl border bg-muted/40 p-5 sm:p-6">
        <p className="text-sm font-semibold text-primary">05 · Akılda tut</p>
        <h2 className="mt-2 text-xl font-bold">Bu dönemde ne değişti?</h2>
        <p className="mt-2 leading-7 text-muted-foreground">Edebiyat, gazete ve yeni türlerle daha geniş bir okur kitlesine yöneldi. Roman ve tiyatro gibi türler gelişirken sanatçılar toplumsal meseleleri, bireyi ve Batı edebiyatından gelen yeni biçimleri tartışmaya açtı.</p>
      </section>}

      <section id="kendini-dene" className="scroll-mt-24">
        <PeriodQuickCheck periodName={period.name} periodSlug={period.slug} questions={periodQuestions} />
      </section>

      <section className="space-y-3 border-t pt-6">
        <h2 className="text-lg font-bold">Kaynak ve ileri okuma</h2>
        <p className="text-sm leading-6 text-muted-foreground">Yazar biyografileri ve edebiyat tarihi bilgileri için TDV İslâm Ansiklopedisi maddeleri. Eser türleri, adlandırmalar ve “ilk” iddiaları sınav kaynaklarıyla ayrıca karşılaştırılmalıdır.</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/sinasi" target="_blank" rel="noreferrer">Şinasi · TDV <ArrowUpRight size={14} /></a>
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/namik-kemal" target="_blank" rel="noreferrer">Namık Kemal · TDV <ArrowUpRight size={14} /></a>
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/recaizade-mahmud-ekrem" target="_blank" rel="noreferrer">Recaizade Mahmut Ekrem · TDV <ArrowUpRight size={14} /></a>
        </div>
      </section>
    </article>
  );
}
