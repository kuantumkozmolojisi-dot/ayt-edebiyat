import { getMovements } from "@/lib/queries";
import { MOVEMENT_GUIDE } from "@/lib/movement-guide";

export const metadata = {
  title: "Edebî Akımlar",
  description: "Edebî akımların temel özellikleri, temsilcileri ve Türk edebiyatındaki etkileri."
};

type Movement = {
  id: string;
  slug: string;
  name: string;
  description: string;
};

function MovementCard({ movement }: { movement: Movement }) {
  const guide = MOVEMENT_GUIDE[movement.slug];

  if (!guide) {
    return (
      <article className="rounded-2xl border bg-white p-5 shadow-sm">
        <h3 className="text-xl font-bold">{movement.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{movement.description}</p>
      </article>
    );
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className={guide.category === "western" ? "rounded-full bg-violet-100 px-3 py-1 text-violet-800" : "rounded-full bg-emerald-100 px-3 py-1 text-emerald-800"}>
            {guide.category === "western" ? "Batı kökenli edebî akım" : "Türk edebiyatında topluluk / hareket"}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{guide.period}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">{guide.birthplace}</span>
        </div>
        <h3 className="mt-3 text-xl font-bold tracking-tight text-slate-950">{movement.name}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">{guide.summary}</p>
      </div>

      <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-2">
        <section>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Ayırt edici özellikler</h4>
          <ul className="mt-3 space-y-2">
            {guide.features.map((feature) => (
              <li key={feature} className="flex gap-2 text-sm leading-6 text-slate-700">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          {guide.representatives.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {guide.category === "western" ? "Dünya edebiyatı / sanatından isimler" : "Öne çıkan isimler"}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {guide.representatives.map((name) => (
                  <span key={name} className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700">{name}</span>
                ))}
              </div>
            </div>
          )}
          {guide.turkishContext && (
            <div className="rounded-xl border border-sky-100 bg-sky-50/80 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900">
                {guide.category === "western" ? "Türk edebiyatındaki yeri" : "Sınav için not"}
              </h4>
              <p className="mt-2 text-sm leading-6 text-sky-950">{guide.turkishContext}</p>
            </div>
          )}
          {guide.examNote && (
            <p className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              <strong>AYT ayrıntısı:</strong> {guide.examNote}
            </p>
          )}
        </section>
      </div>
    </article>
  );
}

export default async function MovementsPage() {
  const movements = (await getMovements()) as Movement[];
  const western = movements.filter((movement) => MOVEMENT_GUIDE[movement.slug]?.category === "western");
  const turkish = movements.filter((movement) => MOVEMENT_GUIDE[movement.slug]?.category === "turkish");

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <header className="overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-700">AYT konu rehberi</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Edebî Akımlar</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
          Akımları tanım, ayırt edici özellik ve temsilcileriyle birlikte öğren. Türk edebiyatındaki topluluk ve şiir hareketleri, Batı kökenli akımlardan ayrı bir başlıkta gösterilmiştir.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <a href="#bati-akimlari" className="rounded-full bg-violet-700 px-4 py-2 text-white">Batı kökenli akımlar</a>
          <a href="#turk-hareketleri" className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-emerald-800">Türk edebiyatındaki hareketler</a>
        </div>
      </header>

      <section id="bati-akimlari" className="scroll-mt-24 space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-violet-700">01 · Batı edebiyatı</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">Batı kökenli edebî akımlar</h2>
          <p className="mt-2 text-sm text-slate-600">Bu bölümde akımların doğduğu dönem, temel anlayışı ve önemli temsilcileri bir arada bulunur.</p>
        </div>
        <div className="grid gap-4">
          {western.map((movement) => <MovementCard key={movement.id} movement={movement} />)}
        </div>
      </section>

      <section id="turk-hareketleri" className="scroll-mt-24 space-y-4 border-t border-slate-200 pt-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">02 · Türk edebiyatı</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">Topluluklar ve şiir hareketleri</h2>
          <p className="mt-2 text-sm text-slate-600">Bunların hepsi Batı edebiyatındaki anlamıyla birer edebî akım değildir. Türlerini özellikle belirttik.</p>
        </div>
        <div className="grid gap-4">
          {turkish.map((movement) => <MovementCard key={movement.id} movement={movement} />)}
        </div>
      </section>

      <aside className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-bold text-amber-950">AYT için önemli hatırlatma</h2>
        <p className="mt-2 text-sm leading-6 text-amber-950">
          Bir sanatçıyı yalnızca tek bir akımla eşleştirmek her zaman doğru değildir. Bir sanatçı farklı dönemlerde farklı etkiler taşıyabilir; aynı eser birden fazla akımın özelliğini gösterebilir. Sorularda sanatçının ve eserin belirgin yönüne odaklan.
        </p>
      </aside>

      <section className="space-y-3 border-t border-slate-200 pt-6">
        <h2 className="text-lg font-bold text-slate-950">Yararlanılan kaynaklar</h2>
        <p className="text-sm leading-6 text-slate-600">Tanımlar ve Türk edebiyatındaki etkiler hazırlanırken MEB ders materyalleri ve akademik / ansiklopedik kaynaklar esas alınmıştır.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a className="font-medium text-violet-700 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/11/unite1/files/basic-html/page10.html" target="_blank" rel="noreferrer">MEB · Edebî akımlar (sayfa 10)</a>
          <a className="font-medium text-violet-700 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/11/unite1/files/basic-html/page11.html" target="_blank" rel="noreferrer">MEB · Romantizm ve realizm</a>
          <a className="font-medium text-violet-700 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/11/unite1/files/basic-html/page12.html" target="_blank" rel="noreferrer">MEB · Natüralizm, parnasizm, sembolizm</a>
          <a className="font-medium text-violet-700 underline underline-offset-4" href="https://ataturkansiklopedisi.gov.tr/detay/100/Yedi-Me%C5%9Faleciler-%281928-1933%29" target="_blank" rel="noreferrer">Atatürk Ansiklopedisi · Yedi Meşaleciler</a>
          <a className="font-medium text-violet-700 underline underline-offset-4" href="https://islamansiklopedisi.org.tr/gurpinar-huseyin-rahmi" target="_blank" rel="noreferrer">TDV İslâm Ansiklopedisi · Hüseyin Rahmi Gürpınar</a>
        </div>
      </section>
    </div>
  );
}
