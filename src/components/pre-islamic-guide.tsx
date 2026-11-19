import type { ReactNode } from "react";
import { BookOpen, Compass, Feather, Landmark, Lightbulb, ScrollText, ShieldCheck, Sparkles } from "lucide-react";

type Tone = "sky" | "amber" | "violet" | "emerald" | "rose" | "indigo";

type MatrixRow = {
  title: string;
  badge?: string;
  cells: ReactNode[];
  tone?: Tone;
};

const toneStyles: Record<Tone, { badge: string; rail: string; heading: string }> = {
  sky: { badge: "bg-sky-100 text-sky-900", rail: "border-l-sky-500", heading: "text-sky-800" },
  amber: { badge: "bg-amber-100 text-amber-950", rail: "border-l-amber-500", heading: "text-amber-800" },
  violet: { badge: "bg-violet-100 text-violet-900", rail: "border-l-violet-500", heading: "text-violet-800" },
  emerald: { badge: "bg-emerald-100 text-emerald-900", rail: "border-l-emerald-500", heading: "text-emerald-800" },
  rose: { badge: "bg-rose-100 text-rose-900", rail: "border-l-rose-500", heading: "text-rose-800" },
  indigo: { badge: "bg-indigo-100 text-indigo-900", rail: "border-l-indigo-500", heading: "text-indigo-800" }
};

function SectionHeading({ number, title, description, tone = "amber" }: {
  number: string;
  title: string;
  description: string;
  tone?: Tone;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className={"mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl " + toneStyles[tone].badge}>
        <span className="text-sm font-extrabold tabular-nums">{number}</span>
      </span>
      <div className="min-w-0">
        <p className={"text-xs font-bold uppercase tracking-[0.16em] " + toneStyles[tone].heading}>Konu rehberi · {number}</p>
        <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-950 sm:text-2xl">{title}</h2>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  );
}

function MatrixTable({ headers, rows }: { headers: string[]; rows: MatrixRow[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead className="bg-slate-50 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <tr>
                {headers.map((header) => <th key={header} scope="col" className="px-5 py-3.5">{header}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => {
                const tone = toneStyles[row.tone ?? "sky"];
                return (
                  <tr key={row.title} className="align-top transition hover:bg-slate-50/80">
                    <th scope="row" className={"w-[22%] border-l-4 px-5 py-4 " + tone.rail}>
                      {row.badge && <span className={"mb-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold " + tone.badge}>{row.badge}</span>}
                      <span className="block text-sm font-bold leading-5 text-slate-950">{row.title}</span>
                    </th>
                    {row.cells.map((cell, index) => <td key={index} className="px-5 py-4 text-sm leading-6 text-slate-700">{cell}</td>)}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 md:hidden">
        {rows.map((row) => {
          const tone = toneStyles[row.tone ?? "sky"];
          return (
            <article key={row.title} className={"rounded-2xl border border-slate-200 border-l-4 bg-white p-4 shadow-sm " + tone.rail}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="font-bold leading-5 text-slate-950">{row.title}</h3>
                {row.badge && <span className={"rounded-full px-2.5 py-1 text-[10px] font-bold " + tone.badge}>{row.badge}</span>}
              </div>
              {row.cells.map((cell, index) => (
                <div key={index} className={index === 0 ? "mt-3" : "mt-3 border-t border-slate-100 pt-3"}>
                  <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{headers[index + 1]}</p>
                  <div className="text-sm leading-6 text-slate-700">{cell}</div>
                </div>
              ))}
            </article>
          );
        })}
      </div>
    </>
  );
}

function FactCard({ icon, label, value, tone }: {
  icon: ReactNode;
  label: string;
  value: string;
  tone: Tone;
}) {
  return (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-slate-200 bg-white p-3.5">
      <span className={"mt-0.5 rounded-lg p-2 " + toneStyles[tone].badge}>{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-semibold leading-5 text-slate-900">{value}</p>
      </div>
    </div>
  );
}

export function PreIslamicGuide() {
  const productRows: MatrixRow[] = [
    {
      title: "Sav",
      badge: "Özlü söz",
      tone: "amber",
      cells: [
        "Türklerin hayat tecrübelerini, gözlemlerini ve öğütlerini kısa, özlü ve kalıplaşmış sözlerle anlatır.",
        <><strong>Atasözü</strong> ile benzer işlev görür. Dîvânu Lugâti’t-Türk’te örnekleri kayıt altına alınmıştır.</>
      ]
    },
    {
      title: "Koşuk",
      badge: "Lirik şiir",
      tone: "emerald",
      cells: [
        "Aşk, doğa, yiğitlik, av ve eğlence gibi konuları işler. Kopuz eşliğinde, özellikle sığır ve şölenlerde söylenir.",
        <><strong>Koşma</strong> ile benzerlik kurulur; bu benzerlik iki türün her yönüyle aynı olduğu anlamına gelmez.</>
      ]
    },
    {
      title: "Sagu",
      badge: "Yas şiiri",
      tone: "rose",
      cells: [
        "Ölen kişinin ardından duyulan acıyı, onun yiğitliğini ve erdemlerini anlatır. Yuğ adı verilen yas törenlerinde söylenir.",
        <><strong>Halk edebiyatında ağıt</strong>, divan edebiyatında mersiye ile karşılaştırılır. Alp Er Tunga Sagusu en bilinen örnektir.</>
      ]
    },
    {
      title: "Destan",
      badge: "Epik anlatı",
      tone: "violet",
      cells: [
        "Toplumu derinden etkileyen savaş, göç ve felaket gibi olayları; olağanüstü özellikler taşıyan kahramanlar çevresinde anlatır.",
        "Kahramanlık, yaratılış, soyun türeyişi, yurt ve bağımsızlık temaları öne çıkar. Sözlü gelenekte zamanla farklı varyantlar oluşabilir."
      ]
    }
  ];

  const epicRows: MatrixRow[] = [
    {
      title: "Yaratılış Destanı",
      badge: "Altay–Yakut",
      tone: "sky",
      cells: [
        "Dünyanın ve canlıların yaratılışına ilişkin Altay Türkleri arasından derlenmiş anlatıdır.",
        "Radloff tarafından Altay Türkleri arasından derlenmiştir. Yaratılış inançlarını ve mitolojik düşünceyi yansıtır."
      ]
    },
    {
      title: "Alp Er Tunga Destanı · Şu Destanı",
      badge: "Saka (İskit)",
      tone: "amber",
      cells: [
        <><strong>Alp Er Tunga:</strong> Saka hükümdarı ve kahramanıdır. Şehnâme’de Efrâsiyâb adıyla anılır. Dîvânu Lugâti’t-Türk’te destandan parçalar ve Alp Er Tunga Sagusu bulunur. <strong>Şu:</strong> Hükümdar Şu ile Büyük İskender’in doğu seferi çevresinde anlatılan destan parçasıdır.</>,
        "Saka adı MEB tasnifinde kullanılır; İskit, bu topluluk için tarihî kaynaklarda kullanılan adlandırmalardan biridir. Şu anlatısında TDV, İskender yerine daha eski bir Aryânî hükümdar ihtimalini de kaydeder; bu nedenle olayı kesin tarihî karşılaşma gibi sunmamak gerekir."
      ]
    },
    {
      title: "Oğuz Kağan Destanı · Attila Destanı",
      badge: "Hun",
      tone: "rose",
      cells: [
        <><strong>Oğuz Kağan:</strong> Doğumu, kahramanlıkları, evlilikleri, seferleri ve cihan hâkimiyeti düşüncesi çevresinde gelişir. <strong>Attila:</strong> Batı Hun hükümdarı Attila’nın mücadeleleri ve Avrupa seferleriyle ilişkilendirilen destan geleneğidir.</>,
        "MEB’in destan sınıflandırmasında ikisi de Hun dönemi başlığındadır. Oğuz Kağan’ın Mete Han ile özdeşleştirilmesi yaygın bir yorumdur; ancak destanın kökeni ve kahramanın tarihî kimliği konusunda farklı görüşler vardır."
      ]
    },
    {
      title: "Bozkurt Destanı · Ergenekon Destanı",
      badge: "Köktürk (Göktürk)",
      tone: "emerald",
      cells: [
        <><strong>Bozkurt:</strong> Köktürk (Göktürk) soyunun türeyişini ve kurt motifini anlatan, Çin kaynaklarında farklı varyantları bulunan destan dairesidir. <strong>Ergenekon:</strong> Türklerin sığındıkları vadide çoğalıp demir dağı eriterek yeniden dışarı çıkışını anlatır.</>,
        "Bozkurt anlatılarında kurt, soyun devamını sağlayan ata/kurtarıcı motiftir. Ergenekon’da demir dağı eritme, demircilik ve yeniden doğuş motifleri öne çıkar."
      ]
    },
    {
      title: "Türeyiş Destanı · Göç Destanı",
      badge: "Uygur",
      tone: "violet",
      cells: [
        <><strong>Türeyiş:</strong> Yaygın anlatıda Toğla ve Selenge ırmakları arasındaki iki ağaca gökten ışık iner; beş çocuk dünyaya gelir ve Bögü Tigin öne çıkar. <strong>Göç:</strong> Kutluğ Dağ’ın Çinlilere verilmesinden sonra felaketler başlar ve Uygurlar göç etmek zorunda kalır.</>,
        "Kurtla türeyişe ilişkin başka Uygur anlatıları da vardır; bunlar ağaç–ışık anlatısıyla tek bir hikâye gibi birleştirilmemelidir. Göç anlatısının ayırt edici unsuru kutsal taş/Kutluğ Dağ ve Turfan’a göçtür."
      ]
    }
  ];

  const inscriptionRows: MatrixRow[] = [
    {
      title: "Kül Tigin Yazıtı",
      badge: "732",
      tone: "sky",
      cells: [
        "Kül Tigin’in ağabeyi Bilge Kağan tarafından diktirilmiştir. Kül Tigin’in kahramanlıkları ve II. Doğu Türk Kağanlığı’nın mücadeleleri anlatılır.",
        <><strong>Metin:</strong> Bilge Kağan’ın ağzından aktarılır. <strong>Taşa kazıyan:</strong> Yeğeni Yolluğ Tigin. Bilge Kağan’ın kardeşi için diktirdiği anıttır.</>
      ]
    },
    {
      title: "Bilge Kağan Yazıtı",
      badge: "735",
      tone: "amber",
      cells: [
        "Bilge Kağan’ın ölümünden sonra oğlu Tengri Kağan tarafından diktirilmiştir. Bilge Kağan’ın devleti yönetirken yaptıkları ve halka öğütleri öne çıkar.",
        <><strong>Metin:</strong> Bilge Kağan’ın ağzından aktarılır. <strong>Taşa kazıyan:</strong> Yolluğ Tigin. Metni oluşturan kişi ile taşı kazıyan kişiyi birbirine karıştırma.</>
      ]
    },
    {
      title: "Tonyukuk Yazıtı",
      badge: "716–734 (tahmin)",
      tone: "emerald",
      cells: [
        "II. Doğu Türk Kağanlığı’nın veziri Tonyukuk’un siyasi ve askerî olayları, bağımsızlık mücadelesini ve devletin yeniden kuruluşunu anlattığı yazıttır.",
        <><strong>Anlatıcı / metin sahibi:</strong> Tonyukuk. Yazıtı kendisi diktirmiştir. Olaylar kendi bakış açısından aktarılır.</>
      ]
    }
  ];

  const uygurRows: MatrixRow[] = [
    {
      title: "Altun Yaruk",
      badge: "Budist eser",
      tone: "amber",
      cells: [
        "“Altın Işık” anlamına gelir. Budist öğretileri, Buda’nın vaazlarını ve çeşitli dinî anlatıları içerir; Eski Uygur Türkçesinin hacimli metinlerindendir.",
        "Çinceden Eski Uygur Türkçesine Şingko Şeli Tutung tarafından çevrilmiştir. Budist çevre tercüme edebiyatının önemli eseridir."
      ]
    },
    {
      title: "Sekiz Yükmek",
      badge: "Budist eser",
      tone: "sky",
      cells: [
        "Budizme ait dinî ve ahlaki öğretileri, inançları ve gündelik yaşama ilişkin pratik bilgileri aktarır.",
        "Çinceden Eski Uygur Türkçesine çevrilmiş bir sutradır. Çevirmenin Şingko Şeli Tutung olduğu yaygın biçimde kabul edilse de eser kaydında atıf ihtiyatlı verilmelidir."
      ]
    },
    {
      title: "Kalyanamkara ve Papamkara",
      badge: "Hikâye",
      tone: "violet",
      cells: [
        "“İyi Düşünceli Prens ile Kötü Düşünceli Prens” olarak da bilinir. İyi prensin canlılara yardım etme çabasını ve maceralı yolculuğunu anlatır.",
        "Çinceden Eski Uygur Türkçesine çevrilmiş Budist çevre hikâyesidir. Dinî-ahlaki mesaj ve iki prensin karşıtlığı ayırt edici ipucudur."
      ]
    },
    {
      title: "Irk Bitig",
      badge: "Fal kitabı",
      tone: "rose",
      cells: [
        "“Fal Kitabı” anlamına gelir. 65 kısa fal metninden oluşur; iyi ve kötü talih yorumları içerir. Maniheist çevrede yazılmış olsa da dinî bir eser değildir.",
        <><strong>Önemli ayrıntı:</strong> Uygur dönemi eseridir; ancak kâğıda <strong>Köktürk/Göktürk harfleriyle</strong> yazılmıştır. Uygur dönemindeki her eserin Uygur alfabesiyle yazıldığını düşünme.</>
      ]
    }
  ];

  const extendedUygurRows: MatrixRow[] = [
    {
      title: "Kuanşi İm Pusar",
      badge: "Budist · 9–10. yy. (?)",
      tone: "sky",
      cells: [
        "“Ses İşiten İlâh” adıyla da anılır. Asil Dinin Nilüfer Çiçeği (Saddharma-Puṇḍarīka Sūtra) adlı Budist metnin 25. bölümünün Eski Uygur Türkçesine aktarılmış biçimidir.",
        "Çinceden çevrilmiştir. Avalokiteşvara Bodhisattva’nın zor durumda kalan canlılara yardım etmesi ve onları kurtarması anlatılır."
      ]
    },
    {
      title: "Maitrisimit Nom Bitig",
      badge: "Budist · 9. yy. (?)",
      tone: "violet",
      cells: [
        "Prajnārakṣita tarafından Toharcadan Eski Uygur Türkçesine çevrilmiştir. Geleceğin Budası Maitreya’nın göklerden insan dünyasına inişini ve hayatının çeşitli evrelerini anlatır.",
        "Bir giriş (yükünç) ve 27 ülüşten oluşan 28 bölümlük hacimli bir metindir. Kimi araştırmacılar dramatik yapısı nedeniyle onu sahne eseri (körünç) olarak değerlendirir; bunu kesin tür hükmü gibi ezberleme."
      ]
    },
    {
      title: "Yitiken Sudur",
      badge: "Taoist etkiler · 14. yy.",
      tone: "amber",
      cells: [
        "Beşbalıklı Alın Temür tarafından Eski Uygur Türkçesine çevrilmiştir. Metinde Yedi Yıldız / Büyük Ayı takımyıldızının yedi yıldızı ve onlara yönelik yakarışlar yer alır; Taoist kavramlar belirgindir.",
        "Tibetçe metnin kolofonuna dayanılarak 1328–1329’da basıldığı kabul edilir. Bu tarih MEB’in İslamiyet öncesi dönem şemasındaki X. yüzyıl sınırının sonrasıdır; bu nedenle çekirdek AYT listesine değil, daha sonraki Eski Uygurca külliyata ait ek bilgi olarak düşün."
      ]
    }
  ];

  const examRows: MatrixRow[] = [
    { title: "Sav – Koşuk – Sagu", badge: "Tür eşleştirmesi", tone: "amber", cells: ["Sav = özlü söz/atasözü; koşuk = doğa, aşk, av ve yiğitlik şiiri; sagu = ölüm ve yas şiiri."] },
    { title: "Sığır – Şölen – Yuğ", badge: "Tören eşleştirmesi", tone: "emerald", cells: ["Sığır = av töreni; şölen = ziyafet; yuğ = yas töreni. Koşuklar sığır ve şölenle, sagular yuğ ile ilişkilidir."] },
    { title: "Saka – Hun – Köktürk (Göktürk) – Uygur", badge: "Destan sırası", tone: "sky", cells: ["Saka = Alp Er Tunga, Şu; Hun = Oğuz Kağan, Attila; Köktürk (Göktürk) = Bozkurt, Ergenekon; Uygur = Türeyiş, Göç. Altay–Yakut = Yaratılış."] },
    { title: "Yolluğ Tigin", badge: "Kişi – görev", tone: "violet", cells: ["Kül Tigin ve Bilge Kağan yazıtlarını taşa kazıyan kişidir. Metinlerin Bilge Kağan’ın ağzından hazırlanmış olabileceği düşünülür; Tonyukuk Yazıtı ise Tonyukuk’un ağzındandır."] },
    { title: "Thomsen – Radloff", badge: "Çözülme / yayın", tone: "rose", cells: ["Thomsen, yazıtların Türkçe olduğunu 15 Aralık 1893’te açıkladı. Radloff’un ilk önemli yayını 1894’te çıktı. “Çözen” ile “yayımlayan” görevlerini ayır."] },
    { title: "Türeyiş – Göç", badge: "Uygur destanları", tone: "indigo", cells: ["Türeyiş = ağaç, gökten inen ışık ve beş çocuk anlatısı; Göç = Kutluğ Dağ’ın kaybı ve Turfan’a göç."] },
    { title: "Irk Bitig", badge: "Eser – alfabe", tone: "rose", cells: ["Uygur dönemi fal kitabıdır; Köktürk/Göktürk harfleriyle kâğıda yazılmış olması onu diğer Uygur metinlerinden ayırır."] },
    { title: "Dîvânu Lugâti’t-Türk", badge: "Sözlü ürünlerin kaydı", tone: "amber", cells: ["Sözlü döneme ait koşuk ve sagu parçalarının önemli bir bölümü 11. yüzyılda Kâşgarlı Mahmud’un eserinde yazılı olarak korunmuştur. Alp Er Tunga Sagusu bu örneklerdendir."] }
  ];

  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-900">Kapsamlı AYT konu notu</span>
          <span className="rounded-full bg-white px-3 py-1 text-[10px] font-bold text-slate-600">MEB + akademik kaynaklar</span>
        </div>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">İslamiyet Öncesi Türk Edebiyatı: Baştan sona konu haritası</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700 sm:text-base">
          Sözlü kültürden Orhun Yazıtları’na, Saka destanlarından Uygur eserlerine kadar konuyu dönem, tür, eser ve ayırt edici bilgi üzerinden çalış.
        </p>
        <nav aria-label="Konu içi gezinme" className="mt-5 flex flex-wrap gap-2">
          {[
            ["#inanc-kulturu", "İnanç ve dinler"],
            ["#sozlu-donem", "Sözlü dönem"],
            ["#turk-destanlari", "Destanlar"],
            ["#orhun-yazitlari", "Orhun Yazıtları"],
            ["#uygur-eserleri", "Uygur eserleri"],
            ["#ayt-hap-bilgiler", "AYT hap bilgiler"]
          ].map(([href, label]) => <a key={href} href={href} className="rounded-full border border-slate-200 bg-white/90 px-3 py-2 text-xs font-bold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900">{label}</a>)}
        </nav>
      </section>

      <section className="space-y-4">
        <SectionHeading number="01" title="Dönemin genel çerçevesi" description="MEB materyallerindeki temel tasnif iki ana döneme dayanır. Bu dönemlerde sözlü gelenek ile yazılı metinler bir süre birlikte yaşamıştır." tone="sky"/>
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-amber-950">I. dönem</span>
              <span className="text-xs font-bold text-amber-900">? – VIII. yüzyıl</span>
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-950">Sözlü edebiyat</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">Ürünler törenlerde ve toplumsal yaşam içinde doğar; kopuz eşliğinde kuşaktan kuşağa aktarılır. Sav, koşuk, sagu ve destan temel ürünlerdir.</p>
          </article>
          <article className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-950">II. dönem</span>
              <span className="text-xs font-bold text-sky-900">VIII. – X. yüzyıl</span>
            </div>
            <h3 className="mt-3 text-xl font-extrabold text-slate-950">Yazılı edebiyat</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">Köktürk (Göktürk) Yazıtları (Orhun) ile belirginleşir; Uygur döneminde dinî ve öğretici çeviri eserler, hikâyeler ve fal kitabı gibi farklı türler görülür.</p>
          </article>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FactCard icon={<Feather size={17}/>} label="Dil ve anlatım" value="Sade, doğal ve millî söyleyiş" tone="emerald"/>
          <FactCard icon={<BookOpen size={17}/>} label="Şiir biçimi" value="Hece ölçüsü ve dörtlük" tone="violet"/>
          <FactCard icon={<Compass size={17}/>} label="İnanç çevresi" value="Gök Tanrı; Uygurlarda Maniheizm ve Budizm etkisi" tone="amber"/>
          <FactCard icon={<Landmark size={17}/>} label="Söyleyiciler" value="Ozan, kam, baksı, şaman, oyun" tone="sky"/>
        </div>
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600">
          <strong className="text-slate-800">Tasnif notu:</strong> Bu tarihler MEB’in ders materyalindeki yaklaşık dönem şemasıdır; sözlü kültürün yazılı dönemin başlamasıyla bir anda sona erdiği anlamına gelmez.
        </p>
      </section>

      <section id="inanc-kulturu" className="scroll-mt-24 space-y-4">
        <SectionHeading number="02" title="İnançlar ve dinî çevre" description="Dönemleri yalnızca eser adlarıyla değil, hangi inanç çevresinde şekillendikleriyle de eşleştir. MEB’in genel özeti Gök Tanrı inancı, Maniheizm ve Budizm etkilerini birlikte verir." tone="amber"/>
        <MatrixTable headers={["Dönem / topluluk", "İnanç görünümü", "Sınavda dikkat edilecek nokta"]} rows={[
          {
            title: "İslamiyet öncesi Türk toplulukları",
            badge: "Genel çerçeve",
            tone: "sky",
            cells: [
              "MEB materyalinde temel inanç olarak Gök Tanrı inancı öne çıkar. Türklerin yaşadığı coğrafya ve dönemlere göre farklı dinî-kültürel çevrelerle temasları da olmuştur.",
              "Dönemin tamamını tek ve değişmez bir inançla açıklama; özellikle Uygur döneminde Maniheizm ve Budizm etkileri belirginleşir."
            ]
          },
          {
            title: "Köktürk (Göktürk) dönemi",
            badge: "Gök Tanrı",
            tone: "emerald",
            cells: [
              "Gök Tanrı inancı devlet ve hükümdarlık anlayışının merkezindedir. Kağanın yönetme yetkisinin Tanrı tarafından verildiğini anlatan kut anlayışı bu çerçevede değerlendirilir.",
              "AYT için Köktürk denince öncelikle Gök Tanrı inancını hatırla. Budizm’le temas izleri bulunması, Köktürk devletinin Budizmi resmî din olarak benimsediği anlamına gelmez."
            ]
          },
          {
            title: "Uygur dönemi – Ötüken",
            badge: "Maniheizm",
            tone: "violet",
            cells: [
              "Bögü Kağan döneminde, 762–763 dolaylarında Maniheizm devletin resmî dini hâline gelmiştir. Maniheist çevrede tövbe metinleri, ilahiler ve dinî anlatılar üretilmiştir.",
              "“Uygurların tamamı Maniheistti” deme. MEB’in beceri temelli materyali de Mani dinine inananların Uygurların tamamını kapsamadığını özellikle belirtir."
            ]
          },
          {
            title: "Uygur dönemi – Koço / Turfan",
            badge: "Budizm",
            tone: "amber",
            cells: [
              "840 sonrasında güneye göçüp Koço ve Turfan çevresinde yerleşen Uygurlarda Budizm giderek yaygınlaşmıştır. Budist çeviri külliyatı çok sayıda sutra, hikâye ve öğreti metni içerir.",
              "MEB, Uygur metinlerinin çoğunun Mani ve Buda dinlerinin etkisiyle yazıldığını söyler. AYT’de Altun Yaruk ve Sekiz Yükmek Budist; Huastuanift Maniheist çevreyle eşleştirilir."
            ]
          }
        ]}/>
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600">
          <strong className="text-slate-800">Önemli ayrım:</strong> Maniheizm’in Bögü Kağan döneminde resmî din olarak kabul edilmesi ile Budizm’in Koço–Turfan çevresinde daha sonra yaygınlaşması farklı tarihî aşamalardır. Uygur edebiyatından günümüze kalan eserler iki dinî çevreye de aittir.
        </p>
      </section>

      <section id="sozlu-donem" className="scroll-mt-24 space-y-4">
        <SectionHeading number="03" title="Sözlü kültür: törenler ve ürünler" description="Sorularda çoğu zaman ürünün tanımından önce hangi törende söylendiği veya hangi temayı işlediği sorulur." tone="amber"/>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
          <h3 className="font-bold text-slate-950">Tören → ürün bağlantısı</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-extrabold text-emerald-900">AV TÖRENİ</span>
              <h4 className="mt-2 text-lg font-extrabold text-slate-950">Sığır</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Toplu av törenidir. Koşukların söylendiği ortamlardandır.</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-extrabold text-amber-950">ZİYAFET</span>
              <h4 className="mt-2 text-lg font-extrabold text-slate-950">Şölen</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Toplu yemek ve kutlama törenidir. Koşuklarla ilişkilidir.</p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4">
              <span className="rounded-full bg-rose-100 px-2.5 py-1 text-[10px] font-extrabold text-rose-950">YAS TÖRENİ</span>
              <h4 className="mt-2 text-lg font-extrabold text-slate-950">Yuğ</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Ölünün ardından yapılan törendir. Sagu burada söylenir.</p>
            </div>
          </div>
        </div>
        <MatrixTable headers={["Ürün", "Tanım ve özellik", "Halk / divan edebiyatıyla bağlantısı"]} rows={productRows}/>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
          <h3 className="flex items-center gap-2 font-bold text-indigo-950"><Sparkles size={17}/> Sözlü şiirin ortak özellikleri</h3>
          <div className="mt-3 grid gap-2 text-sm leading-6 text-indigo-950 sm:grid-cols-2">
            <p>• Hece ölçüsü ve dörtlük yaygındır.</p>
            <p>• Yarım uyak ve ses tekrarları görülür.</p>
            <p>• Kopuz eşliğinde sözlü olarak icra edilir.</p>
            <p>• Doğa, aşk, yiğitlik, ölüm ve toplumsal yaşam işlenir.</p>
          </div>
          <p className="mt-3 border-t border-indigo-200 pt-3 text-xs leading-5 text-indigo-900">Not: Bu ortak özellikler özellikle sözlü şiir geleneğini tanımlar; destan anlatılarının tamamını tek bir nazım kalıbına indirgeme.</p>
        </div>
      </section>

      <section id="turk-destanlari" className="scroll-mt-24 space-y-4">
        <SectionHeading number="04" title="Türk destanları: kronolojik ve karşılaştırmalı" description="Dönem–destan eşleştirmesini ezberlerken her destanın ayırt edici motifini de öğren. Aynı destan dairesinin farklı varyantları olabileceğini unutma." tone="violet"/>
        <MatrixTable headers={["Dönem / destan", "Konu ve ayırt edici ayrıntı", "Karıştırılmaması gereken nokta"]} rows={epicRows}/>
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 sm:p-5">
          <h3 className="font-extrabold text-indigo-950">Destanın oluşum aşamaları</h3>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            <div className="rounded-xl bg-white p-4">
              <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[10px] font-extrabold text-indigo-900">1. AŞAMA</span>
              <h4 className="mt-2 font-extrabold text-slate-950">Doğuş</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Toplumu etkileyen savaş, göç veya felaket yaşanır; kahramanlar ve olaylar hafızada yer eder.</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[10px] font-extrabold text-indigo-900">2. AŞAMA</span>
              <h4 className="mt-2 font-extrabold text-slate-950">Yayılış</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Anlatı kuşaktan kuşağa aktarılır; yeni kişi, motif ve olaylarla farklı varyantlar oluşabilir.</p>
            </div>
            <div className="rounded-xl bg-white p-4">
              <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-[10px] font-extrabold text-indigo-900">3. AŞAMA</span>
              <h4 className="mt-2 font-extrabold text-slate-950">Yazıya geçiriliş</h4>
              <p className="mt-1 text-sm leading-6 text-slate-700">Sözlü gelenekteki malzeme derlenir veya bir anlatıcı tarafından düzenlenerek yazılı hâle getirilir.</p>
            </div>
          </div>
          <p className="mt-3 border-t border-indigo-200 pt-3 text-xs leading-5 text-indigo-900">Destanların oluşumu uzun sürebilir; günümüze ulaşan yazılı biçim, ilk sözlü anlatımla bire bir aynı olmak zorunda değildir.</p>
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
          <h3 className="font-extrabold text-amber-950">Saka mı, İskit mi?</h3>
          <p className="mt-2 text-sm leading-6 text-amber-950">MEB’in destan tasnifinde başlık genellikle <strong>Saka Dönemi</strong> olarak verilir. “İskit” adı da tarihî literatürde kullanılır. Bu nedenle eşleştirmeyi “Saka (İskit) – Alp Er Tunga ve Şu” biçiminde hatırlayabilirsin; ancak farklı kaynaklardaki adlandırma tercihlerini tek bir kesin kabile adıymış gibi yorumlama.</p>
        </div>
      </section>

      <section id="orhun-yazitlari" className="scroll-mt-24 space-y-4">
        <SectionHeading number="05" title="Köktürk (Göktürk) Yazıtları" description="Türk edebiyatının ilk yazılı ürünleri başlığında öğretilen bu yazıtlar, yalnızca edebî değil; tarih, siyaset ve hitabet bakımından da temel kaynaklardır." tone="sky"/>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <FactCard icon={<ScrollText size={17}/>} label="Yazı" value="Köktürk (Göktürk) harfleri" tone="sky"/>
          <FactCard icon={<Landmark size={17}/>} label="Tür" value="Taş yazıt; güçlü söylev ve hitabet" tone="amber"/>
          <FactCard icon={<ShieldCheck size={17}/>} label="İçerik" value="Devlet, bağımsızlık, savaş ve halka öğüt" tone="emerald"/>
          <FactCard icon={<BookOpen size={17}/>} label="Dil" value="Eski Türkçe; gelişmiş yazı dili" tone="violet"/>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
          <h3 className="font-extrabold text-slate-950">Yenisey ve Orhun: tarih ile edebî kapsamı ayır</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Yenisey yazıtları</p>
              <h4 className="mt-1 font-bold text-slate-950">Kısa ve dağınık mezar kitabeleri</h4>
              <p className="mt-2 text-sm leading-6 text-slate-700">Yukarı Yenisey çevresinde bulunan yazıtların çoğu mezar taşlarına kazınmış kısa anma ve veda metinleridir. Kişinin kimliği, boyu, yaptıkları, kahramanlıkları ve yakınlarından ayrılışı anlatılabilir. Boyutları aynı değildir: en kısa örnek bir kelimeden ibarettir; en uzun örneklerden El-Bajı yazıtı 22 satırdır.</p>
              <p className="mt-2 text-xs leading-5 text-slate-600"><strong>Tarihlendirme:</strong> Bazı araştırmacılar en eski örnekleri V–VII. yüzyıllara yerleştirirken bazıları daha geç tarihler önerir. Bu yüzden “Orhun’dan kesinlikle daha eskidir” diye ezberleme.</p>
            </div>
            <div className="rounded-xl border border-sky-200 bg-white p-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">Köktürk (Göktürk) / Orhun yazıtları</p>
              <h4 className="mt-1 font-bold text-slate-950">Uzun, bütünlüklü tarih ve hitabet metinleri</h4>
              <p className="mt-2 text-sm leading-6 text-slate-700">Kül Tigin, Bilge Kağan ve Tonyukuk yazıtları; devletin kuruluşunu, savaşları, bağımsızlık mücadelesini ve halka verilen öğütleri geniş bir anlatımla aktarır. Gelişmiş yazı dili ve güçlü söylev üslubuyla öne çıkar.</p>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-extrabold text-amber-950">Peki neden AYT’de “ilk yazılı ürünler” Orhun Yazıtları olarak öğretilir?</p>
            <p className="mt-2 text-sm leading-6 text-amber-950">MEB’in 10. sınıf Türk Dili ve Edebiyatı materyali, Yazılı Edebiyat Dönemi’nin ilk ürünleri olarak VIII. yüzyıldaki Köktürk Yazıtları’nı gösterir. Sınav açısından önemli ayrım şudur: Orhun metinleri, kısa mezar kitabelerinden farklı olarak geniş, düzenli, tarihî ve edebî bütünlüğe sahip ilk büyük Türkçe metinlerdir.</p>
            <p className="mt-2 text-xs leading-5 text-amber-900"><strong>Hocanın benzetmesi:</strong> “Bir taşta kısa bir söz, başka bir taşta başka bir söz” anlatımı Yenisey yazıtlarının dağınık ve kısa karakterini akılda tutmaya yarar; her taşın yalnızca tek kelime taşıdığı veya taşların mutlaka 20 metre arayla dikildiği anlamına gelmez.</p>
          </div>
        </div>
        <MatrixTable headers={["Yazıt / tarih", "İçerik ve kimin ağzından anlatıldığı", "Yazıtın hazırlanışı"]} rows={inscriptionRows}/>
        <div className="grid gap-3 md:grid-cols-2">
          <article className="rounded-2xl border border-violet-200 bg-violet-50/70 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-violet-800">1893 · Çözülme</p>
            <h3 className="mt-2 text-lg font-extrabold text-slate-950">Vilhelm Thomsen</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">Köktürk (Göktürk) harfli yazıların Türkçe olduğunu çözerek 15 Aralık 1893’te bilim dünyasına duyurdu. Çözme başarısı Thomsen’e aittir.</p>
          </article>
          <article className="rounded-2xl border border-sky-200 bg-sky-50/70 p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">1894 · İlk yayınlar</p>
            <h3 className="mt-2 text-lg font-extrabold text-slate-950">Wilhelm Radloff</h3>
            <p className="mt-2 text-sm leading-6 text-slate-700">Yazıtlar üzerine ilk önemli yayınlarını 1894’te yayımladı. Sınavda “çözen” Thomsen, “ilk önemli yayını yapan” Radloff ayrımını koru.</p>
          </article>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:p-5">
          <h3 className="font-extrabold text-rose-950">Yazar mı, taşa kazıyan mı?</h3>
          <p className="mt-2 text-sm leading-6 text-rose-950">Kül Tigin ve Bilge Kağan yazıtlarını taşa kazıyan kişi Yolluğ Tigin’dir. Metinler Bilge Kağan’ın ağzından anlatıldığı için önce onun tarafından hazırlanıp Yolluğ Tigin’e kazıması için verilmiş olduğu düşünülür. Tonyukuk Yazıtı ise Tonyukuk’un kendi ağzından anlatılır. Bu ayrım, “Yolluğ Tigin yazdı” şeklindeki kısa ezberi daha doğru hâle getirir.</p>
        </div>
      </section>

      <section id="uygur-eserleri" className="scroll-mt-24 space-y-4">
        <SectionHeading number="06" title="Uygur dönemi: yazılı eserler" description="Yerleşik yaşam, farklı dinî çevrelerle ilişkiler ve tercüme faaliyetleri Uygur edebiyatına yeni türler ve anlatım biçimleri kazandırmıştır." tone="emerald"/>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
          <h3 className="font-extrabold text-emerald-950">Dönemin genel görünümü</h3>
          <p className="mt-2 text-sm leading-6 text-emerald-950">Uygurlarda Bögü Kağan döneminde Maniheizm resmî din olarak benimsenmiş; 840 sonrasında Koço–Turfan çevresinde Budizm daha da yayılmıştır. Günümüze ulaşan Eski Uygurca metinlerin önemli bölümü bu iki dinî çevreyle ilişkilidir ve çoğu başka dillerden tercüme edilmiştir.</p>
        </div>
        <MatrixTable headers={["Eser", "Tür / içerik", "AYT için ayırt edici bilgi"]} rows={uygurRows}/>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 sm:p-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-900">Uygur şiiri · Şair notu</p>
          <h3 className="mt-2 text-lg font-extrabold text-slate-950">Aprın Çor Tigin (Aprınçur Tigin)</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">Marmara Üniversitesi Türk Dili ve Edebiyatı Bölümünün Eski Uygur Türkçesi eserleri derlemesinde Türk edebiyatının bilinen en eski şairi olarak anılır. Günümüze ulaşan iki şiirinden biri Mani’ye övgü, diğeri ise erken Türk lirik şiir örneği olarak değerlendirilir.</p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
          <h3 className="font-extrabold text-emerald-950">MEB’in temel örneklerine ek: geniş Uygur külliyatı</h3>
          <p className="mt-2 text-sm leading-6 text-emerald-950">Aşağıdaki eser adları üniversite ve Türk dili araştırmalarındaki Eski Uygurca eser tasnifinden eklenmiştir. Bunlar MEB’in kısa çekirdek listesiyle aynı sınav önceliğinde değildir.</p>
        </div>
        <MatrixTable headers={["Ek eser", "İçerik / köken", "Dönem ve sınav notu"]} rows={extendedUygurRows}/>
        <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 sm:p-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-violet-900">Maniheist çevre</p>
          <h3 className="mt-2 text-lg font-extrabold text-slate-950">Huastuanift</h3>
          <p className="mt-2 text-sm leading-6 text-slate-700">On beş bölümden oluşan tövbe metnidir. Her bölümde önce dinî bilgi ve kurallar, ardından bu kuralların ihlaliyle işlenen günahlar ve arınma dilekleri yer alır. Maniheist Uygur edebiyatının ayırt edici örneklerindendir.</p>
        </div>
        <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-6 text-slate-600"><strong className="text-slate-800">Alfabe uyarısı:</strong> Uygur döneminde Uygur yazısı yaygın biçimde kullanılmıştır; ancak Irk Bitig, Köktürk harfleriyle yazılmış olmasıyla ayrılır. Bir eserin Uygur dönemine ait olması, mutlaka Uygur alfabesiyle yazıldığı anlamına gelmez.</p>
      </section>

      <section id="ayt-hap-bilgiler" className="scroll-mt-24 space-y-4">
        <SectionHeading number="07" title="AYT hap bilgiler ve çeldirici ayrıntılar" description="Paragraf sorularında bir kelime, tören, tarih veya görev adıyla dönemi tanımana yardımcı olacak hızlı tekrar tablosu." tone="rose"/>
        <MatrixTable headers={["Başlık", "Hatırlanacak bilgi"]} rows={examRows}/>
      </section>

      <section className="space-y-3 border-t border-slate-200 pt-6">
        <div className="flex items-center gap-2"><span className="rounded-lg bg-slate-100 p-2 text-slate-700"><BookOpen size={17}/></span><h3 className="text-lg font-extrabold text-slate-950">Kaynaklar ve ileri okuma</h3></div>
        <p className="text-sm leading-6 text-slate-600">Dönem tasnifi ve AYT’de öne çıkan çekirdek bilgiler MEB/OGM materyallerinden; Yenisey yazıtları ile ayrıntılı Uygur eserleri ise üniversite ve Türk dili araştırmalarından kontrol edilmiştir. MEB listesinde bulunmayan ileri eserler ayrıca belirtilmiştir.</p>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/turkdiliveedebiyati/10/unite1/files/basic-html/page10.html" target="_blank" rel="noreferrer">MEB · Yazılı dönemin ilk ürünleri ve Uygur eserleri</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/defterim/10/tde/files/basic-html/page13.html" target="_blank" rel="noreferrer">MEB · Dönem tasnifi, Gök Tanrı, Maniheizm ve Budizm</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/beceri_temelli/10/turkdiliveedebiyati/files/basic-html/page41.html" target="_blank" rel="noreferrer">MEB · Uygurlarda dinî etkiler ve Maniheizm</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/3adim/deneme/ayt/esit-agirlik/1/ayt-ea-adim-1.pdf" target="_blank" rel="noreferrer">MEB · 3 Adım AYT: Budist eser örnekleri</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://tees.yesevi.edu.tr/madde-detay/yenisey-yazitlari" target="_blank" rel="noreferrer">Türk Edebiyatı Eserler Sözlüğü · Yenisey Yazıtları</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://islamansiklopedisi.org.tr/orhon-yazitlari" target="_blank" rel="noreferrer">TDV · Orhon Yazıtları ve Yolluğ Tigin</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://islamansiklopedisi.org.tr/destan" target="_blank" rel="noreferrer">TDV · Destan</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://tdkbelleten.gov.tr/tam-metin-pdf/935/tur" target="_blank" rel="noreferrer">TDK Belleten · Kuanşi İm Pusar</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://dergipark.org.tr/tr/pub/iutded/article/425625" target="_blank" rel="noreferrer">İstanbul Üniversitesi · Uygurlarda Budizm ve Maniheizm</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://tees.yesevi.edu.tr/madde-detay/tengri-tengrisi-burhan-yarlikamis-yitikan-uze-oz-yas-uzun-kilmak-atlig-sudur-nom-bitig-fo-shuo-" target="_blank" rel="noreferrer">Türk Edebiyatı Eserler Sözlüğü · Yitiken Sudur</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://tdkbelleten.gov.tr/ozet/329/tur" target="_blank" rel="noreferrer">TDK Belleten · Maitrisimit Nom Bitig</a>
          <a className="font-semibold text-sky-800 underline underline-offset-4" href="https://tde-itbf.marmara.edu.tr/dosya/itbf/tde/t%C3%BCrkoloji%20d%C3%BCnyas%C4%B1/Eski%20Uygur%20Tu%CC%88rkc%CC%A7esi%20Do%CC%88nemi%20Eserleri.pdf" target="_blank" rel="noreferrer">Marmara Üniversitesi · Eski Uygur Türkçesi eserleri</a>
        </div>
      </section>
    </div>
  );
}
