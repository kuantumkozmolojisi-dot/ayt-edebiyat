import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, Lightbulb } from "lucide-react";
import { getPeriod, getPeriodQuestions } from "@/lib/queries";
import { getTopicGuide } from "@/lib/topic-guides";
import { PeriodQuickCheck } from "@/components/period-quick-check";
import { PeriodAuthorCatalog } from "@/components/period-author-catalog";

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

const periodDescriptions: Record<string, string> = {
  "islamiyet-oncesi": "İslamiyet öncesi Türk edebiyatı, sözlü şiir ve destan geleneği ile Göktürk yazıtları gibi yazılı anıtları bir arada barındırır. Ürünlerde töre, doğa, kahramanlık, toplumsal hafıza ve devlet düşüncesi öne çıkar.",
  "gecis-donemi": "Karahanlı Türkçesiyle verilen 11–13. yüzyıl çevresindeki eserler, eski Türk kültürü ile İslamî düşüncenin buluştuğu geçişi gösterir. Yüzyıl sınırları yaklaşık kabul edilmeli; eserlerin tarihleri ayrı ayrı öğrenilmelidir.",
  "halk-edebiyati": "Anonim halk şiiri, âşık tarzı ve tekke-tasavvuf edebiyatı kollarından oluşan canlı bir gelenektir. Sözlü aktarım, sade söyleyiş ve hece ölçüsü yaygın olsa da her kolun türleri ve amaçları farklıdır; gelenek günümüze kadar sürer.",
  "divan-edebiyati": "13. yüzyıldan 19. yüzyıla uzanan klasik Türk edebiyatı geleneği, aruz ölçüsü, beyit düzeni ve mazmunlarıyla gelişir. Yüzyıllar boyunca değişen şiir üslupları, nesir türleri ve sanatçı çevreleri bulunur; tarih sınırları yaklaşık bir çerçeve sunar.",
  "tanzimat": "1860'ta Tercümân-ı Ahvâl'in yayımlanmasıyla belirginleşen Tanzimat edebiyatı, gazete ve çeviri faaliyetleriyle yeni türlerin yaygınlaştığı; I. ve II. dönem olarak incelenen yenileşme evresidir.",
  "servet-i-funun": "1896–1901 arasında Servet-i Fünun dergisi çevresinde gelişen Edebiyât-ı Cedîde, şiir ve romanda Batı tekniğine yönelmiş; estetik kaygı, bireysel temalar ve sanatlı dil ile öne çıkmıştır.",
  "fecr-i-ati": "1909'da oluşan Fecr-i Âti topluluğu, ilkelerini 24 Şubat 1910'da yayımlanan beyannamesiyle duyurmuştur. “Sanat şahsi ve muhteremdir” görüşüyle bireysel estetik anlayışı savunmuş; ancak uzun ömürlü ve bütünlüklü bir ekole dönüşmemiştir.",
  "milli-edebiyat": "II. Meşrutiyet sonrasında güçlenen Millî Edebiyat hareketi, özellikle 1910–1923 arasındaki edebî faaliyetlerde sade Türkçe, millî kültür ve yerli konuları öne çıkarır. Kesin bir kuruluş tarihi veya tüm üyeleri kapsayan tek bir kadrosu yoktur.",
  "cumhuriyet": "1923'ten günümüze uzanan Cumhuriyet dönemi edebiyatı, şiir ve anlatı türlerinde çok sayıda yönelişi kapsar. Toplumsal değişim, Anadolu, bireyin iç dünyası, modernist arayışlar ve farklı şiir akımları yan yana gelişir."
};

const periodDateLabels: Record<string, string> = {
  "islamiyet-oncesi": "İslamiyet öncesi",
  "gecis-donemi": "11.–13. yüzyıl · yaklaşık",
  "halk-edebiyati": "Orta Çağ'dan günümüze",
  "divan-edebiyati": "13.–19. yüzyıl · yaklaşık",
  "tanzimat": "1860–1896",
  "servet-i-funun": "1896–1901",
  "fecr-i-ati": "1909–1912/13 · yaklaşık",
  "milli-edebiyat": "1910–1923 · yaklaşık",
  "cumhuriyet": "1923'ten günümüze"
};

function getPeriodDescription(slug: string, fallback?: string | null) {
  return periodDescriptions[slug] ?? fallback ?? "Türk edebiyatının tarihsel dönemlerinden biri.";
}

function getPeriodDateLabel(slug: string, startYear: number | null, endYear: number | null) {
  return periodDateLabels[slug] ?? (startYear && endYear ? `${startYear}–${endYear}` : startYear ? `${startYear}'den günümüze` : "Tarihsel dönem");
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const period = await getPeriod(params.slug);
  return {
    title: period?.name ?? "Edebiyat Dönemi",
    description: period ? getPeriodDescription(period.slug, period.summary) : "Türk edebiyatı dönemleri, yazarları ve eserleri."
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
          <span className="flex items-center gap-1"><CalendarDays size={14} /> {getPeriodDateLabel(period.slug, period.start_year, period.end_year)}</span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">{period.name}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-700 sm:text-lg">{getPeriodDescription(period.slug, period.summary)}</p>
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
          <p className="leading-7 text-muted-foreground">{getPeriodDescription(period.slug, period.summary)}</p>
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
        <PeriodAuthorCatalog authors={authors} periodSlug={period.slug} periodName={period.name} />
      </section>

      {topics.length > 0 && <section className="space-y-4">
        <div className="flex items-center gap-3"><span className="rounded-xl bg-indigo-100 p-2 text-indigo-900"><Lightbulb size={22} /></span><div><p className="text-sm font-semibold text-indigo-800">04 · Derinleş</p><h2 className="text-2xl font-bold">Dönem konu notları</h2></div></div>
        <div className="grid gap-3 md:grid-cols-2">
          {topics.map((topic: any) => {
            const guide = getTopicGuide(topic.slug);
            return (
              <div key={topic.id} className="rounded-2xl border bg-card p-5">
                <h3 className="font-extrabold">{topic.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{guide?.intro ?? topic.summary}</p>
                {guide && (
                  <ul className="mt-3 space-y-2 border-t pt-3 text-sm leading-6">
                    {guide.keyPoints.slice(0, 3).map((point) => <li key={point} className="flex gap-2"><span className="text-primary">✓</span><span>{point}</span></li>)}
                  </ul>
                )}
                <Link href={`/konular/${topic.slug}`} className="mt-4 inline-flex min-h-10 w-full items-center justify-between rounded-xl bg-primary/5 px-4 text-sm font-bold text-primary transition hover:bg-primary hover:text-primary-foreground">
                  Tam konu anlatımına geç <ArrowUpRight size={16} />
                </Link>
              </div>
            );
          })}
        </div>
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
        <p className="text-sm leading-6 text-muted-foreground">Dönem bilgisini TDV İslâm Ansiklopedisi ve MEB/OGM öğretim materyalleriyle birlikte incele. Tartışmalı tarihler ve “ilk” iddiaları için kullanılan tanımı dikkatle oku.</p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/sinasi" target="_blank" rel="noreferrer">Şinasi · TDV <ArrowUpRight size={14} /></a>
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/namik-kemal" target="_blank" rel="noreferrer">Namık Kemal · TDV <ArrowUpRight size={14} /></a>
          <a className="inline-flex items-center gap-1 text-primary underline" href="https://islamansiklopedisi.org.tr/recaizade-mahmud-ekrem" target="_blank" rel="noreferrer">Recaizade Mahmut Ekrem · TDV <ArrowUpRight size={14} /></a>
        </div>
      </section>
    </article>
  );
}
