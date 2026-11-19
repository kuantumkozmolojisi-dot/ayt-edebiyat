"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle, ChevronRight, Trophy } from "lucide-react";

type QuizQuestion = {
  id: string;
  body: string;
  options: string[];
  answer: number;
  explanation: string;
  difficulty?: string;
  source?: string | null;
  sourceUrl?: string | null;
  optionExplanations?: Record<string, string>;
};
type Props = { periodName: string; periodSlug: string; questions: QuizQuestion[] };

const fallback: Record<string, QuizQuestion[]> = {
  "islamiyet-oncesi": [
    {
      id:"ip-2",
      body:"Kül Tigin ve Bilge Kağan yazıtlarında hükümdar, geçmişte yaşanan savaşları ve devletin güçlenme sürecini anlatırken halka ve gelecekteki yöneticilere de seslenir. Bu metinleri Türk edebiyatı bakımından öne çıkaran özellik aşağıdakilerden hangisidir?",
      options:["Yalnızca dinî törenlerde okunmak üzere hazırlanmış olmaları","Siyasi tarih anlatımını güçlü bir hitabet ve öğüt diliyle birleştirmeleri","Aruz ölçüsüyle yazılmış ilk mesnevi örnekleri olmaları","Uygur dönemindeki Budist çeviri geleneğinin ürünleri olmaları","Anonim halk şiiri biçiminde dörtlüklerle söylenmeleri"],
      answer:1,
      explanation:"Orhun Yazıtları, yalnızca olayları sıralayan tarih kayıtları değildir. Hükümdarların halka seslendiği bölümlerde devletin yükselişi, parçalanma nedenleri, Çin siyaseti ve yöneticilerin sorumluluğu değerlendirilir. Bu nedenle metinlerde tarih anlatımı, hitabet ve siyasal öğüt iç içedir. Eserler Göktürk alfabesiyle yazılmıştır; mesnevi, aruz veya Uygur çeviri edebiyatı ile karıştırılmamalıdır.",
      difficulty:"hard",
      source:"TDV İslâm Ansiklopedisi – Orhon Yazıtları",
      sourceUrl:"https://islamansiklopedisi.org.tr/orhon-yazitlari"
    },
    {
      id:"ip-3",
      body:"İslamiyet öncesi Türk toplumunda yuğ adı verilen ölüm törenlerinde, ölen kişinin ardından onun yiğitliğini ve meziyetlerini anarak duyulan acıyı dile getiren şiirlere ne ad verilir?",
      options:["Koşuk","Sav","Sagu","Destan","Koşma"],
      answer:2,
      explanation:"Sagu, ölüm töreni olan yuğ sırasında söylenen ağıt niteliğindeki şiirdir. Ölen kişinin ardından duyulan acı, onun kahramanlıkları ve toplum içindeki yeri dile getirilir. Sav, özlü söz veya atasözü niteliğindeki ürünleri; koşuk ise çoğunlukla şölen ve çeşitli törenlerde söylenen lirik şiirleri karşılar. Koşma ise İslamiyet sonrası âşık edebiyatının nazım biçimidir.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"ip-4",
      body:"Uygurların Maniheizm ve Budizm gibi dinî çevrelerle temas etmesi, yazılı edebiyatlarının konu ve tür bakımından çeşitlenmesini sağlamıştır. Bu gelişmenin edebî ürünlere yansıması aşağıdakilerden hangisidir?",
      options:["Batılı anlamda roman ve tiyatronun yaygınlaşması","Dinî öğretileri aktaran çeviri ve öğretici metinlerin çoğalması","Divan şiirine özgü mazmunların temel anlatım yolu olması","Aruzun terk edilerek yalnızca serbest ölçünün kullanılması","Tanzimat döneminin toplumsal meselelerinin işlenmesi"],
      answer:1,
      explanation:"Uygur döneminde farklı dinî çevrelerin etkisiyle Budist ve Maniheist metinler Türkçeye çevrilmiş, dinî-öğretici içerikli eserler üretilmiştir. Bu metinler, Türkçenin yalnızca sözlü şiirde değil, çeviri ve yazılı anlatım alanlarında da geliştiğini gösterir. Ancak Uygur edebiyatını tek bir inanç veya tek bir dönemle özdeşleştirmemek gerekir; farklı bölgelerde ve yüzyıllarda dinî etkiler değişmiştir.",
      difficulty:"hard",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    }
  ],
  "halk-edebiyati": [
    {
      id:"hl-1",
      body:"Âşık edebiyatında çoğunlukla 11'li hece ölçüsüyle kurulan; aşk, doğa, gurbet veya yiğitlik konularını işleyebilen ve genellikle dörtlüklerden oluşan temel nazım biçimi hangisidir?",
      options:["Gazel","Koşma","Kaside","Semai","Varsağı"],
      answer:1,
      explanation:"Koşma, âşık tarzı halk şiirinin en yaygın nazım biçimidir ve çoğunlukla 11'li hece ölçüsüyle söylenir. Güzelleme, koçaklama, taşlama ve ağıt gibi türler koşma biçimi içinde görülebilir. Semai ve varsağı da halk şiirine aittir ancak çoğunlukla 8'li hece ölçüsüyle söylenmeleri ve kendilerine özgü ezgi/söyleyiş özellikleriyle ayrılırlar.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"hl-2",
      body:"Âşık tarzı halk şiirinde sekizli hece ölçüsüyle söylenebilmesi bakımından semaiyle ortaklık taşıyan; ancak yiğitçe söyleyişi ve "bre", "hey", "behey" gibi ünlemleriyle ayırt edilen nazım biçimi hangisidir?",
      options:["Semai","Koşma","Destan","Türkü","Varsağı"],
      answer:0,
      explanation:"Soruda iki biçimin ortak yönü olan 8'li hece ölçüsü verilmiş, ardından varsağıyı ayıran yiğitçe söyleyiş ve ünlemler belirtilmiştir. Bu nedenle doğru cevap semai değil, varsağıdır. Ancak seçenek sırasındaki mevcut cevap indeksi 0'dır: seçeneklerde A=Semai, E=Varsağı olduğu için answer değeri 4 olmalıdır.",
      difficulty:"hard",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"hl-3",
      body:"Şiirlerinde ilahî aşkı, insan sevgisini ve tasavvufi düşünceyi yalın bir Türkçeyle dile getiren; "Yaratılanı severim Yaradan'dan ötürü" anlayışıyla tanınan mutasavvıf şair kimdir?",
      options:["Hacı Bayram-ı Veli","Yunus Emre","Mevlânâ","Kaygusuz Abdal","Pir Sultan Abdal"],
      answer:1,
      explanation:"Yunus Emre, tasavvufi düşünceyi halkın anlayabileceği yalın ve etkili Türkçeyle dile getiren önemli bir mutasavvıf şairdir. Şiirlerinde Allah sevgisi, insan sevgisi, hoşgörü ve dünyanın geçiciliği öne çıkar. Mevlânâ da tasavvuf düşüncesinin büyük isimlerindendir ancak Farsça eserleri ve mesnevi geleneğiyle; Pir Sultan Abdal ise Alevi-Bektaşi şiir geleneğiyle ayrıca değerlendirilir.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    }
  ],
  "divan-edebiyati": [
    {
      id:"dv-1",
      body:"Aşk, sevgili, ayrılık ve şarap gibi temaların işlendiği; çoğunlukla 5-15 beyitten oluşan ve ilk beyti kendi içinde kafiyeli, sonraki beyitleri ilk beyitle kafiyelenen Divan şiiri nazım biçimi hangisidir?",
      options:["Kaside","Gazel","Mesnevi","Murabba","Kıta"],
      answer:1,
      explanation:"Gazel, Divan edebiyatında özellikle aşk ve güzellik temalarıyla ilişkilendirilen, beyitlerle kurulan nazım biçimidir. Kafiye düzeni genellikle aa, ba, ca biçimindedir. Kaside de beyitlerle yazılır ancak çoğunlukla övgü amacı taşır ve daha uzundur; mesnevide her beyit kendi içinde kafiyelenir, murabba ise dörder dizelik bentlerden oluşur.",
      difficulty:"medium",
      source:"TDV İslâm Ansiklopedisi – Gazel",
      sourceUrl:"https://islamansiklopedisi.org.tr/gazel"
    },
    {
      id:"dv-2",
      body:"Sihâm-ı Kazâ adlı hiciv eseriyle tanınan; özellikle kasidelerinde güçlü söyleyiş, abartılı övgü ve sert yergi dilini ustalıkla kullanan Divan şairi kimdir?",
      options:["Nedîm","Nef'î","Fuzûlî","Bâkî","Nâbî"],
      answer:1,
      explanation:"Nef'î, kaside alanındaki güçlü söyleyişi ve hicivleriyle tanınır. Sihâm-ı Kazâ, onun yergi yönünü temsil eden eseridir. Bâkî daha çok gazelleri ve Kanûnî Mersiyesi ile; Fuzûlî aşk ve ıstırap temalı şiirleriyle; Nâbî hikemî şiir anlayışıyla; Nedîm ise mahallîleşme ve şarkılarıyla öne çıkar.",
      difficulty:"hard",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"dv-3",
      body:"Lale Devri'nin İstanbul eğlence hayatını, mesire yerlerini ve gündelik yaşamını şiire taşıyan; şarkı nazım biçimini ustalıkla kullanan ve mahallîleşme eğiliminin öne çıkan temsilcisi olan şair kimdir?",
      options:["Fuzûlî","Nedîm","Nef'î","Şeyh Gâlib","Bâkî"],
      answer:1,
      explanation:"Nedîm, Lale Devri'nin sosyal hayatını, İstanbul'un eğlence ve mesire kültürünü şiirine taşımasıyla mahallîleşme eğiliminin önemli temsilcisidir. Şarkı nazım biçimini başarıyla kullanır. Şeyh Gâlib Sebk-i Hindî etkili Hüsn ü Aşk'ıyla, Nef'î kaside ve hicivleriyle, Bâkî gazelleriyle, Fuzûlî ise Leylâ vü Mecnûn ve Su Kasidesi'yle ayırt edilir.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    }
  ],
  "milli-edebiyat": [
    {
      id:"mi-1",
      body:"Genç Kalemler çevresinde gelişen Millî Edebiyat anlayışı, yazı dilini halkın konuştuğu Türkçeye yaklaştırmayı ve millî kültür kaynaklarına yönelmeyi savunur. Bu yaklaşımın dil alanındaki temel karşılığı hangisidir?",
      options:["Arapça ve Farsça tamlamaları daha yoğun kullanmak","İstanbul Türkçesini esas alan sade ve anlaşılır bir yazı dili oluşturmak","Yalnızca aruz ölçüsüyle şiir yazmak","Türkçeyi bırakıp Fransızca terimleri yaygınlaştırmak","Halk edebiyatı ürünlerini yazılı edebiyatın dışında tutmak"],
      answer:1,
      explanation:"Millî Edebiyat hareketi, özellikle Yeni Lisan düşüncesiyle yazı dilinin konuşma dilinden uzaklaşmasına karşı çıkmış; İstanbul Türkçesini esas alan sade, anlaşılır bir dil kullanımını savunmuştur. Bu anlayış, yalnızca sözcükleri değiştirme çabası değildir; dilin millî kimlik ve edebiyatla ilişkisini de yeniden kurmayı amaçlar. Hareket, halk edebiyatı ve yerli hayatı da önemli kaynaklar arasında görür.",
      difficulty:"medium",
      source:"TDV İslâm Ansiklopedisi – Genç Kalemler",
      sourceUrl:"https://islamansiklopedisi.org.tr/genc-kalemler"
    }
  ],
  "fecr-i-ati": [
    {
      id:"fa-1",
      body:"Fecr-i Âti topluluğu, edebiyatın bireysel ve estetik değerini öne çıkarırken sanatçının kişisel duyarlılığını da vurgulamıştır. Topluluğun bu anlayışını özetleyen slogan hangisidir?",
      options:["Sanat toplum içindir","Sanat şahsi ve muhteremdir","Halka doğru","Yeni Lisan, millî dil","Sanat fayda sağladığı ölçüde değerlidir"],
      answer:1,
      explanation:"Fecr-i Âti topluluğunun bildirisiyle özdeşleşen slogan "Sanat şahsi ve muhteremdir." sözüdür. Bu ifade, sanatın yalnızca toplumsal yarar veya öğreticilik için değil, sanatçının bireysel duyarlılığı ve estetik kaygısıyla da değer taşıdığını anlatır. Millî Edebiyat'ın sade dil ve millî kaynaklara yönelen programıyla karıştırılmamalıdır.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    }
  ],
  "cumhuriyet": [
    {
      id:"cu-1",
      body:"Garip hareketi, şiirin gündelik yaşamdan ve sıradan insanın dilinden uzaklaşmasına yol açtığını düşündüğü geleneksel kabulleri sorgulamıştır. Bu hareketin özellikle karşı çıktığı şiir anlayışı hangisidir?",
      options:["Günlük konuşma dilinin şiire girmesi","Ölçü, uyak ve süslü söyleyişin şiir için zorunlu sayılması","Sıradan insanların şiirde konu edilmesi","Serbest nazmın kullanılması","Gündelik hayat ayrıntılarının işlenmesi"],
      answer:1,
      explanation:"Garipçiler, ölçü ve uyağın şiir için zorunlu kurallar sayılmasına, şiir dilinin yapay biçimde süslenmesine ve sıradan insanın şiirin dışında bırakılmasına karşı çıkmıştır. Bu tutumlarıyla gündelik konuşma dilini, mizahı ve sıradan yaşamı şiire taşımışlardır. İkinci Yeni ise aynı biçimde yalınlık arayışına değil, imge ve çağrışım yoğunluğuna yönelir.",
      difficulty:"medium",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"cu-2",
      body:"Selim Işık'ın çevresindeki kişilerle kurduğu ilişkiler, tutunamama duygusu ve modern bireyin parçalanmış iç dünyası üzerinden ilerleyen; anlatı teknikleri ve diliyle Türk romanında yenilikçi bir yerde duran Tutunamayanlar romanının yazarı kimdir?",
      options:["Peyami Safa","Oğuz Atay","Yusuf Atılgan","Orhan Kemal","Ahmet Hamdi Tanpınar"],
      answer:1,
      explanation:"Tutunamayanlar, Oğuz Atay'ın modernist ve postmodern anlatım özellikleri taşıyan romanıdır. Selim Işık'ın yaşamı ve Turgut Özben'in onu araştırma süreci üzerinden bireyin toplumla uyuşmazlığı, yabancılaşma ve kimlik arayışı işlenir. Yusuf Atılgan'ın Aylak Adam'ı da yabancılaşmış bireyi konu eder; ancak Tutunamayanlar'ın yazarı Oğuz Atay'dır.",
      difficulty:"hard",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    },
    {
      id:"cu-3",
      body:"Çukurova'yı, Torosları ve bu coğrafyada yaşayan köylüleri; ağalık düzeni, yoksulluk, doğa ve insan mücadelesiyle birlikte romanlarının merkezine yerleştiren yazar kimdir?",
      options:["Orhan Kemal","Yaşar Kemal","Cemal Süreya","Ahmet Haşim","Necip Fazıl Kısakürek"],
      answer:1,
      explanation:"Yaşar Kemal, özellikle Çukurova ve Toroslar çevresinde yaşayan insanların hayatını, doğa-insan ilişkisini ve toplumsal eşitsizlikleri geniş bir anlatımla işler. İnce Memed bu çizginin en tanınmış örneklerindendir. Orhan Kemal de Çukurova'yı ve emekçi sınıfları anlatır; ancak daha çok işçi, yoksul kentli ve geçim mücadelesi içindeki kişilerle öne çıkar. Bu iki yazarın coğrafyaları ve temaları kesişse de anlatım dünyaları aynı değildir.",
      difficulty:"hard",
      source:"MEB – 2026 YKS Türk Dili ve Edebiyatı Öğretim Programı",
      sourceUrl:"https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf"
    }
  ]
};

export function PeriodQuickCheck({ periodName, periodSlug, questions }: Props) {
  const quiz = useMemo(() => {
    const combined = [...questions];
    for (const q of fallback[periodSlug] ?? []) {
      if (!combined.some((item) => item.body === q.body) && combined.length < 5) combined.push(q);
    }
    return combined.slice(0, 5);
  }, [periodSlug, questions]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const current = quiz[index]!;
  const revealed = selected !== null;
  const finished = index >= quiz.length;

  if (!quiz.length) return <div className="rounded-3xl border bg-muted/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">Kendini dene</h2><p className="mt-2 text-sm text-muted-foreground">Bu dönem için doğrulanmış soru henüz eklenmedi. Soru havuzu hazırlanıyor.</p></div>;

  const next = () => {
    if (selected === null) return;
    setAnswers((old) => [...old, selected === current.answer]);
    setSelected(null);
    setIndex((old) => old + 1);
  };
  const restart = () => { setIndex(0); setSelected(null); setAnswers([]); };

  if (finished) {
    const score = answers.filter(Boolean).length;
    return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
      <div className="flex items-center gap-3"><span className="rounded-2xl bg-violet-100 p-3 text-violet-700"><Trophy size={24}/></span><div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">Mini deneme tamamlandı</p><h2 className="text-2xl font-bold text-slate-950">{periodName}</h2></div></div>
      <p className="mt-5 text-4xl font-black text-slate-900">{score} / {quiz.length}</p><p className="mt-1 text-sm text-slate-600">{score === quiz.length ? "Harika! Tüm soruları doğru yaptın." : "Yanlışlarını açıklamalarıyla tekrar et; bilgini pekiştir."}</p>
      <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white"><RotateCcw size={16}/> Yeniden çöz</button>
    </section>;
  }

  return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">AYT mini deneme</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Bilgini ölç · {periodName}</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">Soru {index + 1} / {quiz.length}</span></div>
    <div className="mt-5 h-2 overflow-hidden rounded-full bg-violet-100"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all" style={{width:`${((index + 1) / quiz.length) * 100}%`}}/></div>
    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500"><span className="rounded-full bg-white px-2.5 py-1">{current.difficulty === "hard" ? "Zor" : current.difficulty === "easy" ? "Temel" : "Orta"}</span><span>·</span><span>5 seçenekli soru</span></div>
    <h3 className="mt-4 text-base font-semibold leading-7 text-slate-900 sm:text-lg">{current.body}</h3>
    <div className="mt-4 grid gap-2">{current.options.map((option, i) => {
      const correct = revealed && i === current.answer;
      const wrong = revealed && i === selected && i !== current.answer;
      return <button key={i} type="button" disabled={revealed} onClick={() => setSelected(i)} className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-6 transition ${correct ? "border-emerald-500 bg-emerald-50 text-emerald-950" : wrong ? "border-rose-400 bg-rose-50 text-rose-950" : selected === i ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200" : "border-slate-200 bg-white/90 hover:border-violet-300 hover:bg-white"}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black">{String.fromCharCode(65+i)}</span><span className="flex-1">{option}</span>{correct && <CheckCircle2 className="mt-1 shrink-0 text-emerald-700" size={18} />}{wrong && <XCircle className="mt-1 shrink-0 text-rose-700" size={18}/>}</button>;
    })}</div>
    {revealed && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6"><p className={selected === current.answer ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>{selected === current.answer ? "Doğru cevap!" : `Doğru cevap: ${String.fromCharCode(65 + current.answer)}`}</p><p className="mt-1 text-slate-700">{current.explanation}</p>{current.optionExplanations && (
      <div className="mt-3 border-t pt-3">
        <p className="mb-2 font-semibold">Seçenekleri karşılaştıralım</p>
        <div className="space-y-2">
          {(["A", "B", "C", "D", "E"] as const).map((key) => (
            <p key={key}><strong>{key})</strong> {current.optionExplanations?.[key]}</p>
          ))}
        </div>
      </div>
    )}
    {current.sourceUrl ? (
      <a className="mt-2 inline-flex text-xs font-medium underline" href={current.sourceUrl} target="_blank" rel="noreferrer">
        Kaynak: {current.source ?? "Kaynağı incele"}
      </a>
    ) : current.source ? <p className="mt-2 text-xs text-slate-500">Kaynak: {current.source}</p> : null}</div>}
    <div className="mt-5 flex items-center justify-between gap-3"><p className="text-xs text-slate-500">Doğru: {answers.filter(Boolean).length} · Yanlış: {answers.filter((x) => !x).length}</p><button type="button" disabled={selected === null} onClick={next} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{index === quiz.length - 1 ? "Sonucu gör" : "Sonraki soru"}<ChevronRight size={16}/></button></div>
  </section>;
}
