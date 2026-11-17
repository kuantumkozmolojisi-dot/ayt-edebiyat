"use client";

import { BookOpen, Music2, ScrollText, Sparkles } from "lucide-react";

const products = [
  {
    name: "Koşuk",
    setting: "Sığır, şölen ve toy",
    subject: "Aşk, doğa, av, eğlence, yiğitlik ve kahramanlık",
    form: "Hece ölçüsü ve dörtlük yaygındır. Kopuz eşliğinde ezgiyle söylenir.",
    match: "Halk edebiyatındaki koşmaya karşılık gelir. Gazelle bazı konu ve söyleyiş benzerlikleri kurulsa da aynı nazım biçimi değildir.",
    source: "Dîvânu Lugâti’t-Türk’te koşuk örnekleri bulunur."
  },
  {
    name: "Sagu",
    setting: "Yuğ (yas / cenaze töreni)",
    subject: "Ölüm acısı; ölen kişinin yiğitliği, erdemi ve iyilikleri",
    form: "Koşuk gibi hece ölçüsü ve dörtlükle söylenir; kopuz ve ezgi geleneği vardır.",
    match: "Halk edebiyatındaki ağıt, Divan edebiyatındaki mersiye ile konu bakımından örtüşür.",
    source: "En bilinen örnek: Dîvânu Lugâti’t-Türk’teki Alp Er Tunga Sagusu."
  },
  {
    name: "Sav",
    setting: "Günlük yaşamda kullanılan özlü söz",
    subject: "Deneyim, öğüt, gözlem ve hayat bilgisi",
    form: "Bugünkü atasözlerinin eski biçimidir. Kısa ve kalıplaşmıştır; manzum olmak zorunda değildir, düzyazı biçiminde de olabilir.",
    match: "Günümüz atasözleriyle karşılaştırılır.",
    source: "Dîvânu Lugâti’t-Türk’te çok sayıda sav vardır; Orhun Yazıtları’nda da özlü söyleyişler görülür."
  },
  {
    name: "Destan",
    setting: "Toplumu derinden etkileyen tarihî / toplumsal olaylar",
    subject: "Savaş, göç, doğal afet, kıtlık, yaradılış ve kahramanlık",
    form: "Uzun anlatılardır; gelenekte manzum özellik taşır. Günümüze ulaşan Türk destanlarının önemli bölümü düzyazı biçiminde aktarılmıştır.",
    match: "Tek bir halk şiiri nazım biçimiyle eşleştirilmez.",
    source: "Oğuz Kağan, Ergenekon, Türeyiş ve Göç gibi destanlar önemlidir."
  }
];

const quickFacts = [
  ["Nazım birimi", "Sözlü dönem şiirlerinde temel birim dörtlüktür."],
  ["Ölçü", "Hece ölçüsü kullanılır. 7'li ölçü yaygın örneklerdendir; farklı hece sayıları da görülür. 7, 8, 11 veya 12'liyi bütün şiirlere ait sabit kalıp gibi ezberleme."],
  ["Kafiye", "Yarım uyak ve dörtlük sonlarında tekrar eden uyak düzenleri sık görülür. Aaab / cccb kalıbı ders kitaplarında verilen yaygın örneklerdendir; değişmez kural değildir."],
  ["Dil ve aktarım", "Sade, doğal ve sözlü kültüre dayalı söyleyiş öne çıkar; ürünler kuşaktan kuşağa aktarılmıştır."],
  ["Konular", "Doğa, at, av, aşk, ayrılık, yiğitlik, savaş, ölüm, eğlence ve inanç."],
  ["Söyleyiciler", "Ozan, kam, baksı ve şaman adları kullanılır. Bunlar dönemin sözlü şiir ve tören geleneğinde görev alan kişilerdir."]
];

const glossary = [
  ["Sığır", "Eski Türklerde toplu av töreni."],
  ["Şölen", "Ziyafet, kutlama ve eğlence töreni."],
  ["Toy", "Şölen, toplantı veya büyük toplumsal buluşma; bağlama göre kurultay anlamında da kullanılır."],
  ["Yuğ", "Ölünün ardından düzenlenen yas / cenaze töreni."],
  ["Ozan", "Şiir söyleyen, kopuz eşliğinde ezgiyle anlatım yapan geleneksel sanatçı."],
  ["Kam / şaman", "Eski Türk inanç ve tören hayatında dinî-ritüel görevler üstlenen kişi; bazı kaynaklarda şiir söyleyicisi olarak da anılır."],
  ["Baksı", "Özellikle Orta Asya Türk topluluklarında kam / şaman ve geleneksel icracı için kullanılan adlardan biri."],
  ["Kopuz", "Sözlü şiirlerin ezgi eşliğinde söylenmesinde kullanılan telli çalgı."],
  ["Kurgan", "Eski Türk ve bozkır kültürlerinde mezar yapısı veya mezar tümseği."],
  ["Balbal", "Türk bozkır kültüründe mezar çevresine dikilen taş heykel / taş; çoğunlukla ölen kişinin öldürdüğü düşmanları veya anı geleneğini temsil ettiği düşünülür."],
  ["Uçmağ (uçmak)", "Eski Türkçede cennet, kutlu öte dünya."],
  ["Tamu", "Cehennem, kötülerin gittiğine inanılan öte dünya."],
  ["Kımız", "Kısrak sütünün mayalanmasıyla elde edilen geleneksel içecek."],
  ["Kut", "Hükümdara ve yönetime Tanrı tarafından verildiğine inanılan meşruiyet / yönetme gücü."],
  ["Töre", "Toplum düzenini belirleyen geleneksel hukuk ve kurallar bütünü."]
];

export function PreIslamicStudy() {
  return (
    <section className="space-y-6">
      <div className="rounded-2xl border bg-gradient-to-br from-amber-50 via-white to-orange-50 p-5 sm:p-7">
        <div className="flex items-center gap-2 text-sm font-semibold text-amber-900"><Sparkles size={17} /> AYT HAP BİLGİLER</div>
        <h2 className="mt-2 text-2xl font-bold text-slate-950">İslamiyet Öncesi Türk Edebiyatı</h2>
        <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">İslamiyet’in kabulünden önceki Türk edebiyatı sözlü ve yazılı ürünlerden oluşur. Sözlü şiir geleneği, törenler ve kopuz eşliğinde gelişmiş; yazılı dönemde Köktürk Yazıtları ve Uygur metinleri öne çıkmıştır.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {quickFacts.map(([title, body]) => <div key={title} className="rounded-xl border border-amber-100 bg-white/90 p-3"><p className="text-xs font-bold uppercase tracking-wide text-amber-800">{title}</p><p className="mt-1 text-sm leading-6 text-slate-700">{body}</p></div>)}
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2"><BookOpen className="text-primary" size={20} /><h2 className="text-xl font-bold">Sözlü edebiyatın dört temel ürünü</h2></div>
        <div className="grid gap-3 md:grid-cols-2">
          {products.map((item) => <article key={item.name} className="rounded-2xl border bg-card p-5">
            <div className="flex items-start justify-between gap-3"><h3 className="text-lg font-bold">{item.name}</h3><span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium">{item.setting}</span></div>
            <p className="mt-3 text-sm leading-6"><strong>Konu:</strong> {item.subject}</p>
            <p className="mt-2 text-sm leading-6"><strong>Biçim / özellik:</strong> {item.form}</p>
            <p className="mt-2 text-sm leading-6"><strong>Karşılaştırma:</strong> {item.match}</p>
            <p className="mt-2 rounded-lg bg-muted/70 p-3 text-sm leading-6"><strong>Kaynak / örnek:</strong> {item.source}</p>
          </article>)}
        </div>
      </div>

      <div className="rounded-2xl border p-5 sm:p-6">
        <div className="flex items-center gap-2"><Music2 size={20} className="text-primary" /><h2 className="text-xl font-bold">Törenleri karıştırma</h2></div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl bg-muted/70 p-4"><p className="font-bold">Sığır</p><p className="mt-1 text-sm text-muted-foreground">Av töreni → koşuk</p></div>
          <div className="rounded-xl bg-muted/70 p-4"><p className="font-bold">Şölen / toy</p><p className="mt-1 text-sm text-muted-foreground">Ziyafet ve kutlama → koşuk</p></div>
          <div className="rounded-xl bg-muted/70 p-4"><p className="font-bold">Yuğ</p><p className="mt-1 text-sm text-muted-foreground">Yas / cenaze töreni → sagu</p></div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2"><ScrollText size={20} className="text-primary" /><h2 className="text-xl font-bold">Yazılı edebiyat ve önemli kaynaklar</h2></div>
        <div className="grid gap-3 md:grid-cols-2">
          <article className="rounded-2xl border p-5"><h3 className="font-bold">Köktürk (Orhun) Yazıtları</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">VIII. yüzyılın önemli yazılı belgeleridir. Kül Tigin (732), Bilge Kağan (735) ve Tonyukuk yazıtları öne çıkar. Göktürk alfabesiyle yazılmış, düzyazı niteliğindeki metinlerde devlet, millet, töre ve tarih bilinci anlatılır.</p></article>
          <article className="rounded-2xl border p-5"><h3 className="font-bold">Dîvânu Lugâti’t-Türk</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Kaşgarlı Mahmud’un XI. yüzyılda yazdığı sözlük; Türkçenin söz varlığını tanıtırken sav, koşuk ve sagu örneklerini de korur. Alp Er Tunga Sagusu ve bahar konulu koşuk önemli örneklerdir.</p></article>
          <article className="rounded-2xl border p-5"><h3 className="font-bold">Uygur metinleri</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Uygur alfabesiyle yazılmış metinlerdir. Manihaizm ve Budizm etkisiyle dinî içerikli çeviri ve telif eserler gelişmiştir.</p></article>
          <article className="rounded-2xl border p-5"><h3 className="font-bold">Çin kaynakları ve arkeolojik buluntular</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">İslamiyet öncesi Türk tarihi ve yaşamı araştırılırken Çin yıllıkları önemli dış kaynaklardandır. Kurganlar, balballar ve diğer arkeolojik buluntular da kültür ve yaşayış hakkında bilgi verir. Bunlar edebî eser değil, tarihî ve kültürel bilgi kaynaklarıdır.</p></article>
          <article className="rounded-2xl border p-5"><h3 className="font-bold">Destanlar ve Dede Korkut</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Destanlar toplumun hafızasını yansıtır. Dede Korkut anlatıları eski Türk yaşamından izler taşır; ancak yazıya geçirilmiş biçimleri İslamiyet etkisindeki döneme aittir. Bu nedenle doğrudan İslamiyet öncesi yazılı eser diye sınıflandırılmaz.</p></article>
        </div>
      </div>

      <div className="rounded-2xl border p-5">
        <h2 className="font-bold">Kontrol edilebilir kaynaklar</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">
          <li><a className="text-primary underline" href="https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/kavram_calismalari/10/edebiyat/tek/files/basic-html/page10.html" target="_blank" rel="noreferrer">MEB OGM · Türk Dili ve Edebiyatı 10, Kavram Öğretimi</a></li>
          <li><a className="text-primary underline" href="https://meslek.meb.gov.tr/upload/dersmateryali/pdf/MEM2024TDE105.pdf" target="_blank" rel="noreferrer">MEB · Türk Dili ve Edebiyatı 10 Ders Materyali</a></li>
        </ul>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
        <h2 className="font-bold text-amber-950">Sınavda yanıltabilecek noktalar</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-950">
          <li>Oğuz Kağan bir şaman adı değil, Oğuz Kağan Destanı’nın merkezindeki kahramandır.</li>
          <li>Şaman, kam, baksı ve ozan adları söyleyici / icracı geleneğiyle ilgilidir; “ilk şairler kesinlikle yalnızca şamanlardır” demek doğru değildir.</li>
          <li>Savların dörtlük olması gerekmez; manzum veya düzyazı biçiminde olabilir.</li>
          <li>Orhun Yazıtları destan değil, yazılı tarihî hitabe ve anıt metinleridir.</li>
          <li>Koşuk halk şiirindeki koşmayla; sagu ağıt ve mersiyeyle karşılaştırılır. Koşuğun gazelle ilişkisi yalnızca bazı biçim / tema benzerlikleri düzeyindedir; doğrudan karşılığı değildir.</li>
          <li>7'li hece ve aaab / cccb uyak düzeni yaygın örneklerdir; bütün ürünler için değişmez kural gibi ezberlenmemelidir.</li>
        </ul>
      </div>
    </section>
  );
}
