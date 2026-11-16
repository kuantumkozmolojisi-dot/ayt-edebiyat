import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, Lightbulb } from "lucide-react";
import { getPeriod, getPeriodQuestions, getTopics } from "@/lib/queries";
import { PeriodQuickCheck } from "@/components/period-quick-check";

type Work = { id: string; title: string; slug: string; genre: string | null; summary: string };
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
  const [period, allTopics, periodQuestions] = await Promise.all([getPeriod(params.slug), getTopics(), getPeriodQuestions(params.slug)]);
  if (!period) notFound();

  const authors = ([...(period.authors ?? [])] as Author[]).sort((a, b) => a.name.localeCompare(b.name, "tr"));
  const topics = [...(period.topics ?? [])].sort((a: any, b: any) => a.title.localeCompare(b.title, "tr"));
  const featuredNames = ["Şinasi", "Namık Kemal", "Ziya Paşa", "Recaizade Mahmut Ekrem", "Ahmet Mithat Efendi"];
  const featuredAuthors = period.slug === "tanzimat"
    ? featuredNames.map((name) => authors.find((author) => author.name === name)).filter((author): author is Author => Boolean(author))
    : authors.slice(0, 5);
  const featuredIds = new Set(featuredAuthors.map((author) => author.id));
  const otherAuthors = authors.filter((author) => !featuredIds.has(author.id));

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
        {featuredAuthors.length > 0 ? (
          <div className="grid gap-3 md:grid-cols-2">
            {featuredAuthors.map((author, index) => {
              const accents = ["border-l-cyan-500 bg-cyan-50/60", "border-l-violet-500 bg-violet-50/60", "border-l-amber-500 bg-amber-50/60", "border-l-emerald-500 bg-emerald-50/60", "border-l-rose-500 bg-rose-50/60"];
              return <div key={author.id} className={`rounded-2xl border border-l-4 p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${accents[index % accents.length]}`}>
                <div className="flex items-start justify-between gap-3">
                  <div><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">Yazar / sanatçı</p><Link href={`/yazarlar/${author.slug}`} className="mt-1 inline-block font-bold text-slate-900 underline-offset-4 hover:underline">{author.name}</Link><p className="mt-1 text-xs text-slate-600">{author.birth_year ?? "—"}{author.death_year ? `–${author.death_year}` : ""}</p></div>
                  <span className="rounded-full bg-white/80 px-2.5 py-1 text-[11px] font-bold text-slate-600">{String(author.works.length).padStart(2, "0")} eser</span>
                </div>
                <div className="my-3 h-px bg-slate-300/70" />
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">Öne çıkan eserler</p>
                <ul className="space-y-2">{author.works.slice(0, 4).map((work, workIndex) => <li key={work.id} className="flex gap-2 text-sm"><span className="font-bold text-slate-400">{String(workIndex + 1).padStart(2, "0")}</span><span><Link href={`/eserler/${work.slug}`} className="font-semibold text-slate-900 hover:underline">{work.title}</Link><span className="block text-xs text-slate-600">{work.genre ?? "Tür belirtilmemiş"}</span></span></li>)}
                {author.works.length === 0 && <li className="text-sm text-slate-600">Eser kaydı henüz eklenmemiş.</li>}</ul>
              </div>;
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed bg-muted/40 p-6 text-sm leading-6 text-muted-foreground">Bu dönem için yazar kayıtları henüz eklenmedi. İçerik eksikliği nedeniyle tabloyu boş göstermiyoruz; kayıtlar tamamlandığında burada görünecek.</div>
        )}
        {otherAuthors.length > 0 && <div className="rounded-2xl border p-5"><h3 className="font-semibold">Dönemin diğer önemli yazarı</h3><div className="mt-3 flex flex-wrap gap-2">{otherAuthors.map((author) => <Link key={author.id} href={`/yazarlar/${author.slug}`} className="rounded-full bg-muted px-3 py-2 text-sm hover:bg-accent">{author.name}</Link>)}</div></div>}
        {period.slug === "tanzimat" && featuredAuthors.length < 5 && <p className="text-sm text-amber-800">Not: Tanzimat için öne çıkarılan beş yazarlık tabloyu tamamlamak üzere yönetici panelindeki yazar kayıtlarını gözden geçirmek gerekiyor.</p>}
      </section>

      {topics.length > 0 && <section className="space-y-4">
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
