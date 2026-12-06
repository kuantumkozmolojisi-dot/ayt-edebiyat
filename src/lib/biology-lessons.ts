export type BiologyLesson = {
  summary: string;
  detail: string;
  exam_note: string;
  objectives: string[];
};

export const biologyLessons: Record<string, BiologyLesson> = {
  "biyoloji-ve-canlilarin-ortak-ozellikleri": {
    summary: "Biyoloji, canlıları ve yaşam olaylarını inceleyen bilim dalıdır. Canlılar hücresel yapı, metabolizma, enerji kullanımı, homeostazi, uyarılara tepki, büyüme-gelişme ve üreme gibi ortak özellikler gösterir. Bu özelliklerin tek tek değil, birlikte değerlendirilmesi canlılığı anlamayı sağlar.",
    objectives: [
      "Canlıların ortak özelliklerini örneklerle açıklamak.",
      "Ototrof ve heterotrof beslenmeyi ayırt etmek.",
      "Metabolizma, homeostazi, adaptasyon ve organizasyon kavramlarını ilişkilendirmek.",
      "Büyüme, gelişme ve üreme kavramlarını birbirine karıştırmamak."
    ],
    detail: `## 1. Biyoloji ve canlılık kavramı
- **Biyoloji**, canlıları; yapılarını, işleyişlerini, çeşitliliklerini ve çevreleriyle etkileşimlerini bilimsel yöntemlerle inceleyen yaşam bilimidir.
- Bir varlığı yalnızca hareket etmesine veya büyüklüğüne bakarak canlı kabul edemeyiz. Canlılık, birden fazla özelliğin birlikte değerlendirilmesiyle anlaşılır.
- Canlıların ortak özellikleri aynı biçimde ortaya çıkmak zorunda değildir. Örneğin bitkiler yer değiştirme hareketi yapmaz; ancak organları büyüme yönünü değiştirebilir ve hücre düzeyinde hareket gerçekleşir.

## 2. Hücresel yapı ve organizasyon
- Hücre, canlıların yapısal ve işlevsel temel birimidir. Bilinen bütün canlılar en az bir hücreden oluşur.
- **Prokaryot hücrelerde** zarla çevrili çekirdek ve zarlı organeller bulunmaz. Bakteriler ve arkeler prokaryottur.
- **Ökaryot hücrelerde** zarla çevrili çekirdek ve zarlı organeller bulunur. Protistler, mantarlar, bitkiler ve hayvanlar ökaryottur.
- Tek hücreli canlılarda yaşamsal olayların tamamı tek hücrede gerçekleşir. Çok hücreli canlılarda hücreler farklılaşarak doku, organ ve sistemleri oluşturabilir.
- **Organizasyon**, canlı yapısının belirli bir düzen içinde örgütlenmesidir. Çok hücrelilerde genel sıra hücre → doku → organ → sistem → organizmadır.

## 3. Beslenme
- Canlılar yapım, onarım ve enerji gereksinimlerini karşılamak için madde alır veya üretir.
- **Ototrof canlılar**, inorganik maddelerden organik besin sentezler. Fotosentez yapan bitkiler ve bazı mikroorganizmalar buna örnektir. Bazı ototroflar kimyasal enerji kullanır.
- **Heterotrof canlılar**, organik besinlerini başka canlılardan veya organik maddelerden hazır alır. Hayvanlar, mantarlar ve birçok mikroorganizma heterotroftur.
- Beslenme biçimi ile hücresel solunum biçimi aynı şey değildir. Ototrof bir canlı da hücresel solunum yaparak ATP üretebilir.

## 4. Hücresel solunum ve enerji kullanımı
- Hücresel solunum, organik moleküllerdeki kimyasal enerjinin hücrenin kullanabileceği ATP'ye aktarılması sürecidir.
- Oksijenli solunumda oksijen kullanılır; oksijensiz solunumda son elektron alıcısı oksijen değildir. Fermantasyon ise farklı bir enerji elde etme yoludur.
- **Solunum**, yalnızca akciğerlerle gaz alışverişi anlamına gelmez. Biyolojide hücresel solunum, hücrede gerçekleşen enerji dönüşümünü ifade eder.
- Canlılar hareket, aktif taşıma, sentez, hücre bölünmesi ve benzeri olaylarda enerji kullanır.

## 5. Metabolizma: anabolizma ve katabolizma
- **Metabolizma**, hücrede gerçekleşen bütün yapım ve yıkım tepkimelerinin toplamıdır.
- **Anabolizma (özümleme)**, küçük moleküllerden daha büyük ve karmaşık moleküllerin sentezlenmesidir. Protein sentezi ve fotosentez örnek verilebilir; genellikle enerji gerektirir.
- **Katabolizma (yadımlama)**, büyük moleküllerin daha küçük moleküllere parçalanmasıdır. Sindirim ve hücresel solunum bu kapsamdadır; enerji açığa çıkabilir.
- Anabolizma ve katabolizma birbirine zıt yönlü olsa da canlıda aynı anda yürüyebilir.

## 6. Boşaltım
- **Boşaltım**, metabolizma sonucu oluşan atıkların ve fazla maddelerin canlıdan uzaklaştırılmasıdır.
- Karbondioksit, amonyak, üre, ürik asit, fazla su ve tuzlar boşaltım maddelerine örnektir.
- Dışkılama ile boşaltımı karıştırma: dışkı, sindirim kanalında emilmeyen besin artıklarının atılmasıdır; metabolik atıkların uzaklaştırılması ise boşaltımdır.
- Bitkilerde terleme, yaprak dökümü ve bazı atıkların farklı dokularda biriktirilmesi boşaltıma katkı sağlayabilir.

## 7. Hareket ve uyarılara tepki
- Canlılar iç ve dış çevreden gelen değişimleri algılayıp tepki oluşturur. Işığa yönelen bitki sürgünü, dokununca yapraklarını kapatan küstüm otu ve tehlikeden kaçan hayvan buna örnektir.
- Hareket, yalnızca organizmanın bir yerden başka bir yere gitmesi değildir. Hücre içi hareketler, organ hareketleri ve bitkilerde yönelim hareketleri de bu kapsamdadır.
- Uyarılara tepki, canlının çevre koşullarına uygun yanıt oluşturmasına yardımcı olur.

## 8. Büyüme, gelişme ve üreme
- **Büyüme**, canlı kütlesinin veya hacminin artmasıdır. Tek hücrelilerde hücre hacminin artması; çok hücrelilerde hücre sayısı ve/veya hücre hacminin artmasıyla gerçekleşebilir.
- **Gelişme**, yapı ve işlev bakımından olgunlaşma ve farklılaşmadır. Büyüme ile ilişkili olsa da aynı kavram değildir.
- **Üreme**, türün devamını sağlar. Eşeyli veya eşeysiz gerçekleşebilir; ancak her bireyin yaşamını sürdürmesi için üreme zorunlu değildir.
- Kısır bir birey de canlıdır. Bu nedenle üreme, birey için değil türün devamlılığı için gerekli bir özelliktir.

## 9. Homeostazi ve adaptasyon
- **Homeostazi**, iç ortamın belirli sınırlar içinde dengede tutulmasıdır. Vücut sıcaklığının, kan şekeri düzeyinin, su ve iyon dengesinin düzenlenmesi örnektir.
- **Adaptasyon**, bir popülasyonda nesiller boyunca doğal seçilimle yaygınlaşan, kalıtsal ve yaşama/üreme başarısını artırabilen özelliklerdir.
- Bir bireyin soğukta titremesi kısa süreli fizyolojik tepkidir; kalıtsal adaptasyon değildir. Kalın kürk gibi kalıtsal özellikler uygun çevrede seçilim avantajı sağlayabilir.
- Adaptasyon ile aklimasyon (bireyin yaşamı sırasında çevreye fizyolojik uyum sağlaması) aynı şey değildir.

## 10. Virüslerle ilgili dikkat
- Virüsler hücresel yapıda değildir; kendi metabolizmalarını yürütmez ve konak hücre olmadan çoğalamaz.
- Genetik materyal olarak DNA veya RNA taşırlar ve protein kılıfa sahiptirler; bazı virüslerde ek zarf bulunur.
- Bu özellikler nedeniyle virüsler canlı ve cansız arasında değerlendirilen, hücre dışında etkinlik göstermeyen biyolojik yapılardır. TYT sorularında virüslerin konak hücreye bağımlılığı özellikle sorgulanabilir.

## Kaynak ve kapsam notu
- MEB OGM, Ortaöğretim Biyoloji 9 Ders Kitabı, 1. ünite: https://ogmmateryal.eba.gov.tr/panel/upload/pdf/w40rb2rvrq0.pdf
- MEB, Biyoloji Dersi Öğretim Programı: https://mufredat.meb.gov.tr/Dosyalar/20182215535566-Biyoloji%20d%C3%B6p.pdf`,
    exam_note: `- Hücre = yapısal ve işlevsel temel birim.
- Prokaryot: zarlı çekirdek yok. Ökaryot: zarlı çekirdek var.
- Ototrof kendi organik besinini üretir; heterotrof hazır alır.
- Solunum yalnızca akciğer faaliyeti değildir; hücresel solunum ATP üretimiyle ilgilidir.
- Metabolizma = anabolizma + katabolizma.
- Anabolizma yapım, katabolizma yıkımdır.
- Boşaltım metabolik atıkları uzaklaştırır; dışkılama ile aynı değildir.
- Büyüme miktar artışı, gelişme olgunlaşma/farklılaşmadır.
- Üreme bireyin yaşaması için değil, türün devamı için gereklidir.
- Homeostazi iç denge; adaptasyon nesiller boyunca seçilimle yaygınlaşan kalıtsal özelliktir.
- Virüsler hücresel değildir ve yalnızca konak hücre içinde çoğalabilir.`
  },

  "inorganik-bilesikler": {
    summary: "İnorganik bileşikler; su, asit, baz, tuz ve mineraller gibi canlılığın sürmesi için gerekli maddelerdir. Enerji kaynağı olarak kullanılmazlar; çözücü, düzenleyici ve yapıya katılan görevler üstlenirler.",
    objectives: [
      "Suyun polar yapısını ve canlılar için önemini açıklamak.",
      "Asit, baz, pH ve tampon çözelti kavramlarını yorumlamak.",
      "Minerallerin görevlerini ve eksiklik sonuçlarını eşleştirmek.",
      "İnorganik bileşiklerin genel özelliklerini organik bileşiklerle karşılaştırmak."
    ],
    detail: `## 1. İnorganik bileşiklerin genel özellikleri
- İnorganik bileşikler canlıların yapısında ve yaşamsal tepkimelerinde görev alır. Su, mineraller, asitler, bazlar ve tuzlar temel örneklerdir.
- Genellikle küçük ve basit yapılıdır; çoğu sindirime uğramadan hücre zarından geçebilir.
- Enerji verici olarak kullanılmazlar. Buna karşılık çözücü, düzenleyici ve yapıya katılan görevleri vardır.
- "Karbon içeren her madde organiktir" genellemesi doğru değildir. Karbondioksit, karbonmonoksit ve karbonat gibi bazı karbonlu bileşikler inorganik kabul edilir.

## 2. Su molekülünün özellikleri
- Su molekülü iki hidrojen ve bir oksijen atomundan oluşur. Molekülün yük dağılımı simetrik olmadığından **polar (kutuplu)** yapıdadır.
- Su molekülleri arasında hidrojen bağları kurulur. Bu etkileşim suyun yüksek özgül ısıya, yüksek buharlaşma ısısına ve yüzey gerilimine sahip olmasına katkı sağlar.
- Polar yapısı sayesinde iyonik ve polar maddeler için iyi bir çözücüdür. Hücre içi tepkimelerin gerçekleştiği sulu ortamı oluşturur.
- Maddelerin hücre içinde ve organizma boyunca taşınmasına yardımcı olur.

## 3. Suyun canlılar için görevleri
- Birçok biyokimyasal tepkime su bulunan ortamda gerçekleşir; su bazı tepkimelerde doğrudan kullanılır veya ürün olarak açığa çıkar.
- Özgül ısısının yüksek olması, çevre ve vücut sıcaklığındaki ani değişimleri sınırlar.
- Buharlaşma sırasında çevreden ısı alır. Terleme ve bitkilerde terleme (transpirasyon) yoluyla soğumaya katkı verir.
- Kohezyon, su moleküllerinin birbirini çekmesidir; adezyon, suyun başka yüzeylere tutunmasıdır. Birlikte kılcallık olayına katkıda bulunurlar.
- Donan suyun yoğunluğu sıvı sudan daha düşüktür; bu nedenle buz su yüzeyinde kalır. Bu durum sucul yaşamın kışın sürmesine yardımcı olur.

## 4. Asit, baz ve pH
- Sulu çözeltide H⁺ iyonu derişimini artıran maddeler asit; OH⁻ iyonu derişimini artıran maddeler baz olarak tanımlanır.
- pH, çözeltinin asitlik-bazlık durumunu gösterir. 25 °C'de pH 7 nötr, 7'nin altı asidik, 7'nin üstü baziktir.
- pH ölçeği logaritmiktir. pH bir birim değiştiğinde H⁺ derişimi 10 kat değişir.
- Canlılardaki enzimler ve hücresel olaylar belirli pH aralıklarında verimli çalışır. Bu nedenle iç ortam pH'sının korunması önemlidir.
- Asit ve bazların tepkimesi nötrleşme olarak adlandırılır; uygun koşullarda tuz ve su oluşabilir.

## 5. Tampon çözeltiler
- Tampon çözeltiler, ortama az miktarda asit veya baz eklendiğinde pH değişimine direnç gösteren sistemlerdir.
- Kan gibi biyolojik sıvılarda pH'nın dar sınırlar içinde tutulmasına katkı sağlarlar.
- Tampon sistemler pH'yı hiç değiştirmeyen sistemler değildir; değişimi sınırlar.

## 6. Tuzlar ve mineraller
- Tuzlar, asit ve baz tepkimeleriyle oluşabilen iyonik bileşiklerdir. Vücut sıvılarında çözünmüş iyonlar hâlinde bulunabilirler.
- Mineraller canlıların sentezleyemediği, çevreden hazır aldığı inorganik maddelerdir. Enerji vermez; yapıya katılır veya düzenleyici görev yapar.
- **Kalsiyum (Ca):** Kemik ve dişlerin yapısı, kas kasılması ve kanın pıhtılaşması.
- **Fosfor (P):** ATP, DNA, RNA ve fosfolipitlerin yapısı; kemik ve dişler.
- **Demir (Fe):** Hemoglobinin yapısı ve oksijen taşınması.
- **İyot (I):** Tiroit hormonlarının yapısı.
- **Sodyum (Na) ve potasyum (K):** Sinirsel iletim, hücrelerin su ve iyon dengesi.
- **Magnezyum (Mg):** Klorofilin yapısı ve birçok enzimin çalışması.
- **Klor (Cl):** Vücut sıvılarında iyon dengesi; mide asidinin yapısında klorür.
- **Çinko (Zn):** Çok sayıda enzimin çalışması ve düzenleyici süreçler.
- **Flor (F):** Diş minesinin dayanıklılığıyla ilişkilidir.
- Mineral eksikliği kadar aşırı alımı da işlev bozukluklarına yol açabilir.

## 7. Sınavda yorumlama mantığı
- Bir mineralin eksikliğinde ortaya çıkan belirti, o mineralin normal görevinden hareketle yorumlanabilir.
- Mineralin enzim yapısına yardımcı grup olarak katılması, enzimin protein kısmı olduğu gerçeğini değiştirmez.
- Su enerji vermez; fakat hücresel tepkimelerin gerçekleşmesi, taşınma ve sıcaklık dengesi için vazgeçilmezdir.
- Aynı mineral birden fazla süreçte görev alabilir; tek bir görevle sınırlandırma.

## Kaynak ve kapsam notu
- MEB OGM, Ortaöğretim Biyoloji 9 Ders Kitabı, 1. ünite: https://ogmmateryal.eba.gov.tr/panel/upload/pdf/w40rb2rvrq0.pdf
- MEB, Biyoloji Dersi Öğretim Programı: https://mufredat.meb.gov.tr/Dosyalar/20182215535566-Biyoloji%20d%C3%B6p.pdf`,
    exam_note: `- Su polardır; iyi çözücüdür, sıcaklık değişimini sınırlar.
- Kohezyon = su-su çekimi; adezyon = su-yüzey çekimi; kılcallık ikisinin etkisiyle oluşur.
- Buzun yoğunluğu sıvı sudan küçüktür.
- 25 °C'de pH 7 nötr, 7 altı asit, 7 üstü bazdır.
- Tampon çözelti pH değişimini azaltır; tamamen engellemez.
- Mineraller enerji vermez ve sindirilmez.
- Ca: kemik/diş, kas ve pıhtılaşma. Fe: hemoglobin. I: tiroit hormonu.
- Na-K: sinirsel iletim ve ozmotik denge. Mg: klorofil/enzim. P: ATP ve nükleik asit.
- Karbon içeren her bileşik organik değildir; CO₂ ve karbonatlar inorganiktir.`
  },

  "organik-bilesikler": {
    summary: "Karbonhidratlar, lipitler ve proteinler; enerji aktarımı, depo, hücre yapısı, büyüme ve onarım gibi görevleri üstlenen temel organik bileşiklerdir. Yapı taşları, bağ türleri ve canlılardaki işlevleri birbirinden farklıdır.",
    objectives: [
      "Monosakkarit, disakkarit ve polisakkaritleri örneklerle sınıflandırmak.",
      "Trigliserit, fosfolipit ve steroidlerin görevlerini ayırt etmek.",
      "Proteinlerin amino asitlerden oluştuğunu ve görev çeşitliliğini açıklamak.",
      "Dehidrasyon ve hidroliz olaylarını karşılaştırmak.",
      "Karbonhidrat, lipit ve proteinlerin enerji ve yapı görevlerini kıyaslamak."
    ],
    detail: `## 1. Organik bileşiklere genel bakış
- Karbonhidrat, lipit, protein ve nükleik asitler canlıların temel organik bileşikleridir. Enzimler, vitaminler, bazı hormonlar ve ATP de organik bileşikler arasında incelenir.
- Organik bileşikler enerji verici, yapıcı-onarıcı veya düzenleyici görev üstlenebilir. Bir molekül birden fazla göreve katkı sağlayabilir.
- Büyük organik moleküllerin bir bölümü monomer adı verilen küçük birimlerden oluşur. Ancak bütün organik moleküller polimer değildir; lipitler klasik anlamda polimer sayılmaz.

## 2. Monomer, polimer, dehidrasyon ve hidroliz
- **Monomer**, daha büyük moleküllerin oluşumunda kullanılan küçük yapı birimidir. Glikoz ve amino asit örnektir.
- **Polimer**, çok sayıda monomerin bağlanmasıyla oluşan büyük moleküldür. Nişasta, protein ve nükleik asitler polimerdir.
- **Dehidrasyon sentezi**, moleküller arasında bağ kurulurken su açığa çıkmasıdır.
- **Hidroliz**, su kullanılarak kimyasal bağın koparılması ve büyük molekülün daha küçük birimlere ayrılmasıdır.
- Dehidrasyon ve hidroliz zıt yönlü süreçlerdir. Her biyolojik sentez veya yıkımın tek basamakta gerçekleştiği düşünülmemelidir.

## 3. Karbonhidratlar
- Karbonhidratlar hücrelerin öncelikli enerji kaynaklarıdır. Hücre zarında, hücre çeperinde, nükleik asitlerde ve ATP'de de karbonhidrat türevleri bulunur.
- **Monosakkaritler** en küçük karbonhidrat birimleridir; sindirimle daha küçük karbonhidratlara ayrılmazlar. Glikoz, fruktoz ve galaktoz altı karbonlu; riboz ve deoksiriboz beş karbonlu monosakkaritlerdir.
- **Disakkaritler** iki monosakkaritin dehidrasyonla birleşmesiyle oluşur: maltoz = glikoz + glikoz; sakkaroz = glikoz + fruktoz; laktoz = glikoz + galaktoz.
- **Polisakkaritler** çok sayıda monosakkaritin birleşmesiyle oluşur. Nişasta bitkilerde, glikojen hayvanlarda ve mantarlarda depo karbonhidrattır.
- Selüloz bitki hücre çeperinin; kitin eklembacaklıların dış iskeletinin ve mantar hücre çeperinin yapısına katılır.
- İnsanlar nişastayı sindirebilir; selülozu parçalayan selülaz enzimi insanlarda bulunmadığı için selüloz besin lifi olarak bağırsak hareketlerine katkı sağlar.

## 4. Lipitler (yağlar)
- Lipitler suda çözünmeyen veya çok az çözünen, çoğunlukla hidrofobik organik bileşiklerdir.
- **Trigliserit (nötral yağ)** bir gliserol ile üç yağ asidinin ester bağlarıyla birleşmesiyle oluşur. Dehidrasyonla sentezlenir; hidrolizle yapı birimlerine ayrılır.
- Doymuş yağ asitlerinde karbonlar arasında çift bağ bulunmaz; doymamış yağ asitlerinde en az bir çift bağ vardır. Bu fark yağların fiziksel özelliklerini etkiler.
- Lipitler uzun süreli enerji deposudur ve gram başına yaklaşık 9 kcal enerji sağlar. Isı yalıtımı, organların korunması ve bazı hormonların yapısına katılma gibi görevleri vardır.
- **Fosfolipitler**, hücre zarının temel bileşenlerindendir. Hidrofilik baş ve hidrofobik kuyruk taşırlar; bu çift özellik zarın çift tabakalı düzenini oluşturur.
- **Steroitler**, dört halkalı karbon iskeletine sahip lipitlerdir. Kolesterol hücre zarında bulunur ve bazı hormonların öncülüdür.
- Lipitler polimer değildir; trigliserit oluşumunda gliserol ve yağ asitleri bir araya gelir ancak tekrarlayan tek tip monomer zinciri oluşturmaz.

## 5. Proteinler
- Proteinlerin yapı taşları amino asitlerdir. Amino asitler arasında **peptit bağı** kurularak polipeptit zincirleri oluşur.
- Proteinlerin yapısında karbon, hidrojen, oksijen ve azot bulunur; bazı proteinlerde kükürt de yer alır.
- Amino asitlerin sayısı, çeşidi ve dizilişi proteinin üç boyutlu yapısını ve görevini belirler.
- Proteinler yapısal destek (kolajen, keratin), taşıma (hemoglobin), savunma (antikor), hareket (aktin-miyozin), düzenleme (bazı hormonlar) ve kataliz (enzimler) gibi görevler üstlenir.
- Bazı amino asitler insan vücudunda sentezlenemez veya yeterli miktarda üretilemez; bunların besinlerle alınması gerekir.
- Yüksek sıcaklık ve aşırı pH gibi koşullar proteinin üç boyutlu yapısını bozabilir. Buna **denatürasyon** denir. Denatürasyonda çoğunlukla peptit bağları kopmaz; proteinin doğal şekli ve işlevi bozulur.
- Proteinlerin hidrolizi ise peptit bağlarının su kullanılarak koparılmasıdır. Denatürasyon ile hidroliz aynı olay değildir.

## 6. Enerji ve görev karşılaştırması
- Hücre enerji ihtiyacını karşılarken genel olarak karbonhidratlardan önce yararlanır; yağlar uzun süreli depo olarak önemlidir. Proteinler öncelikle yapım-onarım ve işlevlerde kullanılır.
- 1 gram karbonhidrat yaklaşık 4 kcal, 1 gram protein yaklaşık 4 kcal, 1 gram lipit yaklaşık 9 kcal enerji verir.
- Enerji verme sıralaması ile vücudun enerji ihtiyacını karşılarken kullanma önceliğini karıştırma. Proteinlerin enerji verebilmesi, temel görevlerinin enerji sağlamak olduğu anlamına gelmez.

## 7. Besinlerde organik madde tespiti
- Nişasta varlığı iyot (Lugol) çözeltisiyle mavi-mor/koyu renk oluşumundan anlaşılabilir.
- İndirgen şekerler (örneğin glikoz) Benedict çözeltisiyle uygun ısıtma koşullarında renk değişimi verebilir.
- Protein varlığı Biüret çözeltisiyle mor/pembe-mor renk oluşumuyla gösterilebilir.
- Bu deneylerde kontrol tüpü, eşit örnek miktarı ve aynı deney koşulları önemlidir. Kimyasal reaktifler öğretmen gözetiminde kullanılmalı; deney örnekleri tüketilmemelidir.

## 8. Sağlıklı beslenme ile bağlantı
- Dengeli beslenme, tek bir besin grubuna yüklenmek yerine enerji ve yapı gereksinimlerinin farklı besin gruplarından karşılanmasını hedefler.
- Karbonhidratlar ve lipitler enerji sağlar; proteinler büyüme, doku yenilenmesi ve enzim gibi işlevsel moleküllerin yapımı için gereklidir.
- Gereğinden fazla enerji alımı uzun vadede vücut yağ kütlesinin artmasına katkıda bulunabilir. Yetersiz ve dengesiz beslenme ise büyüme, onarım ve metabolik süreçleri etkileyebilir.

## Kaynak ve kapsam notu
- MEB OGM, Ortaöğretim Biyoloji 9 Ders Kitabı, 1. ünite: https://ogmmateryal.eba.gov.tr/panel/upload/pdf/w40rb2rvrq0.pdf
- MEB, Biyoloji Dersi Öğretim Programı: https://mufredat.meb.gov.tr/Dosyalar/20182215535566-Biyoloji%20d%C3%B6p.pdf`,
    exam_note: `- Monosakkarit sindirilmez; disakkarit iki, polisakkarit çok sayıda şeker biriminden oluşur.
- Maltoz = glikoz + glikoz; sakkaroz = glikoz + fruktoz; laktoz = glikoz + galaktoz.
- Nişasta: bitkide depo; glikojen: hayvan ve mantarda depo; selüloz: bitki çeperi; kitin: mantar çeperi ve eklembacaklı dış iskeleti.
- Trigliserit = 1 gliserol + 3 yağ asidi; fosfolipit zarın temel bileşenidir; steroidler halkalı lipitlerdir.
- Lipitler gram başına yaklaşık 9 kcal; karbonhidrat ve protein yaklaşık 4 kcal verir.
- Lipitler polimer değildir.
- Proteinlerin monomeri amino asit, bağ türü peptit bağıdır.
- Denatürasyon proteinin üç boyutlu yapısını bozar; hidroliz peptit bağlarını su kullanarak koparır.
- Lugol nişastayı, Benedict indirgen şekeri, Biüret proteini belirlemede kullanılır.
- Enerji kullanımı önceliği ile gram başına enerji miktarı aynı sıralama değildir.`
  },

  "enzimler-vitaminler-hormonlar": {
    summary: "Enzimler tepkimelerin aktivasyon enerjisini düşürerek hızını artıran biyolojik katalizörlerdir. Vitaminler düzenleyici ve çoğu zaman enzim yardımcıları olarak görev yapar; hormonlar ise hedef hücrelerde düzenleyici etki oluşturan sinyal molekülleridir.",
    objectives: [
      "Enzim, substrat, aktif merkez, apoenzim ve kofaktör kavramlarını açıklamak.",
      "Sıcaklık, pH, enzim ve substrat miktarının enzim etkinliğine etkisini yorumlamak.",
      "Yağda ve suda çözünen vitaminleri ayırt etmek.",
      "Hormonların hedef hücreye özgü düzenleyici etkisini açıklamak."
    ],
    detail: `## 1. Enzimlerin temel özellikleri
- Enzimler canlılarda gerçekleşen kimyasal tepkimeleri hızlandıran biyolojik katalizörlerdir. Tepkimenin başlaması için gereken **aktivasyon enerjisini düşürürler**.
- Enzimler tepkime sonunda harcanmaz; uygun koşullarda tekrar kullanılabilir. Tepkimenin denge konumunu veya toplam enerji değişimini değiştirmez, tepkimenin daha hızlı gerçekleşmesini sağlar.
- Enzimlerin büyük çoğunluğu protein yapılıdır. Bazı RNA molekülleri de katalitik etkinlik gösterebilir; bunlara ribozim denir.
- Enzimler substratlarına özgüdür. Enzimin etki ettiği madde substrat, tepkime sonunda oluşan madde ürün olarak adlandırılır.
- Substrat, enzimin aktif merkezine bağlanarak enzim-substrat kompleksi oluşturur. Tepkime sonunda ürün ayrılır ve enzim yeniden kullanılabilir.

## 2. Basit ve bileşik enzimler
- **Basit enzimler** yalnızca protein kısmından oluşur.
- **Bileşik enzimlerde** protein kısmına apoenzim, yardımcı kısma yardımcı grup denir.
- Yardımcı grup inorganik bir iyon ise kofaktör; organik bir molekül ise koenzim olarak adlandırılabilir.
- Apoenzim ile yardımcı grup birleşip etkin hâle geldiğinde holoenzim oluşur.
- Mg²⁺, Zn²⁺, Fe²⁺ gibi iyonlar kofaktör; bazı B grubu vitamin türevleri koenzim olarak görev yapabilir.

## 3. Enzim etkinliğini etkileyen faktörler
- **Sıcaklık:** Sıcaklık optimum değere kadar arttıkça tepkime hızı genellikle artar. Optimum sıcaklığın üzerinde proteinin üç boyutlu yapısı bozulabilir (denatürasyon) ve etkinlik düşer. Düşük sıcaklık çoğunlukla etkinliği yavaşlatır; her zaman yapıyı bozmaz.
- **pH:** Her enzimin en iyi çalıştığı bir pH aralığı vardır. Pepsin gibi mide enzimleri asidik, bazı bağırsak enzimleri bazik ortama uyumludur.
- **Substrat miktarı:** Enzim miktarı sabitken substrat arttıkça hız, aktif merkezler dolana kadar artabilir; tüm aktif merkezler dolduğunda enzim doygunluğuna ulaşılır.
- **Enzim miktarı:** Yeterli substrat bulunduğunda enzim miktarının artması tepkime hızını artırabilir.
- **Su ve yardımcı maddeler:** Enzimlerin çalıştığı ortam ve gerekli kofaktör/koenzimlerin bulunması etkinliği etkiler.
- **İnhibitörler:** Bazı maddeler enzimin aktif merkezine veya başka bir bölgesine bağlanarak etkinliği azaltabilir.

## 4. Enzimlerle ilgili deney ve grafik yorumlama
- Sıcaklık deneyinde diğer koşullar sabit tutulmalı; yalnızca sıcaklık değiştirilmelidir. Böylece gözlenen farkın nedeni belirlenebilir.
- Tepkime hızı grafiğinde optimum nokta en yüksek etkinliğin görüldüğü koşulu gösterir. Bu noktanın sağında sıcaklık artışı denatürasyon nedeniyle hızı düşürebilir.
- Substrat miktarı grafiğinde başlangıçta hız artar; aktif merkezlerin tamamı dolduğunda artış yavaşlar ve plato oluşur.
- Enzim miktarı karşılaştırılırken substratın yeterli olması gerekir; aksi durumda enzim artışı beklenen hız artışını oluşturmayabilir.

## 5. Vitaminler
- Vitaminler enerji vermez; metabolik tepkimelerin düzenlenmesine katkı sağlar. Bazıları koenzimlerin yapısına katılır.
- İnsan vücudu birçok vitamini yeterli miktarda üretemediğinden besinlerle alınmaları gerekir. Vitaminlerin her biri farklı görev üstlendiği için birinin eksikliği diğeriyle doğrudan giderilemez.
- **Yağda çözünen vitaminler:** A, D, E ve K. Vücutta depolanabilir; aşırı alımda birikme ve toksisite riski daha yüksektir.
- **Suda çözünen vitaminler:** B grubu ve C. Fazlası çoğunlukla idrarla atılır; düzenli alımları önemlidir.
- **A vitamini:** Görme, özellikle loş ışıkta görme, epitel dokular ve bağışıklıkta görev alır. Eksikliğinde gece körlüğü görülebilir.
- **D vitamini:** Kalsiyum ve fosfor dengesine, kemik mineralizasyonuna katkı sağlar. Eksikliğinde çocuklarda raşitizm görülebilir.
- **E vitamini:** Antioksidan etki gösterir; hücre zarındaki lipitlerin oksidatif hasara karşı korunmasına katkı verir.
- **K vitamini:** Kanın pıhtılaşmasında görevli bazı proteinlerin etkinleşmesi için gereklidir.
- **B grubu vitaminler:** Enerji metabolizması dâhil çok sayıda tepkimede koenzim olarak görev yapar.
- **C vitamini:** Kollajen sentezi ve bağ dokusunun korunması için gereklidir; eksikliğinde skorbüt görülebilir.

## 6. Hormonlar
- Hormonlar belirli hücre veya bezlerden salgılanan, hedef hücrelerde düzenleyici etki oluşturan kimyasal habercilerdir.
- Hormonların etkili olabilmesi için hedef hücrede uygun reseptör bulunmalıdır. Her hormon her hücreyi aynı biçimde etkilemez.
- Hormonlar amino asit, protein/peptit veya steroit yapılı olabilir. Yapıları farklı olsa da temel görevleri düzenleyici sinyal iletmektir.
- Hayvanlarda hormonlar kan veya doku sıvılarıyla hedef bölgelere taşınabilir. Bitki hormonları büyüme, yönelme, çiçeklenme, meyve oluşumu ve yaprak dökümü gibi süreçleri düzenler.
- İnsülin kan glikoz düzeyinin düşürülmesine; glukagon yükseltilmesine katkıda bulunur. Bu örnekler hormonların homeostazideki rolünü gösterir.

## 7. Enzim, vitamin ve hormon farkı
- Enzim, kimyasal tepkimeyi katalizler; vitamin, çoğunlukla düzenleyici/yardımcı molekül olarak görev yapar; hormon, hedef hücreye sinyal gönderir.
- Bazı hormonlar protein yapılı olabilir; ancak her protein enzim veya hormon değildir.
- Her enzim protein yapılı olmak zorunda değildir (ribozimler istisnadır); her vitamin de koenzim değildir.

## Kaynak ve kapsam notu
- MEB OGM, Ortaöğretim Biyoloji 9 Ders Kitabı, 1. ünite: https://ogmmateryal.eba.gov.tr/panel/upload/pdf/w40rb2rvrq0.pdf
- MEB, Biyoloji Dersi Öğretim Programı: https://mufredat.meb.gov.tr/Dosyalar/20182215535566-Biyoloji%20d%C3%B6p.pdf`,
    exam_note: `- Enzim aktivasyon enerjisini düşürür; tepkime sonunda harcanmaz.
- Enzim substratına özgüdür; substrat aktif merkeze bağlanır.
- Apoenzim = protein kısım; kofaktör = inorganik yardımcı; koenzim = organik yardımcı; holoenzim = etkin bütün.
- Optimum sıcaklık ve pH enzime özgüdür. Aşırı sıcaklık denatürasyona yol açabilir.
- Substrat artışı, aktif merkezler dolana kadar hızı artırır.
- A-D-E-K yağda; B ve C suda çözünür.
- A: görme; D: Ca/P ve kemik; E: antioksidan; K: pıhtılaşma; B: koenzim; C: kollajen/skorbüt.
- Hormonlar reseptörü bulunan hedef hücrelerde etkilidir.
- Enzim katalizler, vitamin düzenleyici/yardımcıdır, hormon kimyasal sinyal taşır.`
  },

  "nukleik-asitler-atp": {
    summary: "DNA ve RNA, nükleotitlerden oluşan nükleik asitlerdir ve genetik bilginin saklanması, aktarılması ve kullanılmasında görev alırlar. ATP ise hücrede enerji aktarımını sağlayan, anlık üretilip tüketilen temel moleküldür.",
    objectives: [
      "Nükleotidin üç yapı taşını ve nükleozitten farkını açıklamak.",
      "DNA ve RNA'yı şeker, baz, iplik ve görev bakımından karşılaştırmak.",
      "DNA'daki tamamlayıcı baz eşleşmelerini kullanmak.",
      "ATP'nin yapım-yıkım döngüsünü ve hücredeki rolünü açıklamak."
    ],
    detail: `## 1. Nükleik asitlerin genel görevi
- Nükleik asitler kalıtsal bilginin saklanması, aktarılması ve kullanılmasında görev alır. İki temel çeşidi DNA ve RNA'dır.
- DNA genetik bilgiyi taşır. RNA çeşitleri bu bilginin protein sentezinde kullanılmasına katılır.
- Nükleik asitler çok sayıda nükleotidin belirli bir sırayla bağlanmasıyla oluşan polimerlerdir.

## 2. Nükleotidin yapısı
- Bir nükleotit üç parçadan oluşur: **azotlu organik baz + beş karbonlu şeker + fosfat grubu**.
- Baz ile şeker birleştiğinde nükleozit oluşur. Nükleozite fosfat eklenmesiyle nükleotit meydana gelir.
- Azotlu bazlar pürin ve pirimidin olarak iki gruptur. Pürinler adenin (A) ve guanin (G); pirimidinler sitozin (C), timin (T) ve urasil (U) bazlarıdır.
- Nükleotitler nükleik asit zincirinde şeker-fosfat omurgasını oluşturur; baz dizisi genetik bilginin taşınmasında önemlidir.

## 3. DNA'nın özellikleri
- DNA'nın şekeri **deoksiriboz**, bazları A, T, G ve C'dir.
- DNA çoğunlukla çift zincirli sarmal yapıdadır. Karşılıklı zincirlerde A-T, G-C eşleşmesi bulunur.
- Adenin ile timin arasında iki; guanin ile sitozin arasında üç hidrojen bağı kurulur.
- DNA ökaryot hücrelerde çekirdekte, mitokondride ve kloroplastta; prokaryotlarda sitoplazmadaki nükleoit bölgede bulunur.
- DNA'nın nükleotit çeşitleri tüm canlılarda aynıdır; ancak nükleotitlerin sayısı ve dizilişi farklı olabilir. Genetik farklılığın temelinde bu dizi farklılıkları yer alır.
- DNA kendini eşleyerek kalıtsal bilginin hücre bölünmesi sırasında aktarılmasını sağlar.

## 4. RNA'nın özellikleri ve çeşitleri
- RNA'nın şekeri **riboz**, bazları A, U, G ve C'dir. Timin yerine urasil bulunur.
- RNA çoğunlukla tek zincirlidir; bazı bölgelerinde kendi üzerine katlanmalar görülebilir.
- **mRNA (mesajcı RNA):** DNA'daki genetik bilginin protein sentezinde kullanılacak kodunu ribozoma taşır.
- **tRNA (taşıyıcı RNA):** Protein sentezi sırasında uygun amino asitleri ribozoma getirir.
- **rRNA (ribozomal RNA):** Ribozomun yapısına katılır ve protein sentezinin gerçekleşmesine katkı sağlar.
- RNA, protein sentezinin gerçekleştiği süreçte görev alır; hücredeki bütün RNA'ların tek bir görevi olduğu düşünülmemelidir.

## 5. DNA ve RNA karşılaştırması
- DNA: deoksiriboz, timin, çoğunlukla çift zincir, kalıtsal bilgiyi saklama.
- RNA: riboz, urasil, çoğunlukla tek zincir, protein sentezinde görev.
- Her ikisinde de adenin, guanin, sitozin, fosfat ve pentoz şeker bulunur; şeker türleri farklıdır.
- DNA'da T bulunur, U bulunmaz; RNA'da U bulunur, T bulunmaz.

## 6. ATP'nin yapısı
- ATP, **adenin + riboz + üç fosfat** grubundan oluşur. Adenin ve riboz birlikte adenozin olarak adlandırılır.
- ATP, nükleotit benzeri yapıda organik bir moleküldür; ancak DNA veya RNA'nın uzun zincirli bir yapı taşı olarak düşünülmemelidir.
- ATP'nin hidrolizinde su kullanılır; ATP, ADP ve inorganik fosfata dönüşürken hücrenin kullanabileceği serbest enerji açığa çıkar.
- ADP'ye inorganik fosfat bağlanarak ATP sentezlenmesine fosforilasyon denir. ATP'nin fosfat kaybederek ADP'ye dönüşmesi defosforilasyon olarak adlandırılır.

## 7. ATP neden önemlidir?
- ATP, hücrede enerji gerektiren olaylarla enerji sağlayan süreçler arasında ara taşıyıcı görevi görür.
- Aktif taşıma, kas kasılması, biyosentez, hücre bölünmesi ve sinirsel iletim gibi olaylarda kullanılır.
- ATP uzun süreli enerji deposu değildir. Hücre içinde ihtiyaç oldukça üretilir ve tüketilir; bir hücre ATP'sini başka bir hücreye doğrudan göndermez.
- Hücreler ATP'yi hücresel solunumla; fotosentetik canlılar ışık enerjisini kullanan fotosentez tepkimelerinde de üretebilir.
- ATP'nin yapısında riboz bulunması nedeniyle RNA sentezinde de yapı taşı olarak kullanılabilir.

## 8. Sık karıştırılan ayrımlar
- Nükleozit = baz + şeker; nükleotit = baz + şeker + fosfat.
- DNA ve RNA'nın ikisinde de A, G ve C bulunur; DNA'da T, RNA'da U bulunur.
- ATP'de riboz vardır; deoksiriboz yoktur.
- ATP'nin hücrede anlık enerji aktarımı yapması, uzun süreli depo molekülü olduğu anlamına gelmez.
- DNA'daki baz eşleşmesi zincirler arasındadır; aynı zincirdeki ardışık nükleotitleri birbirine bağlayan omurga şeker-fosfat bağlantılarıdır.

## Kaynak ve kapsam notu
- MEB OGM, Ortaöğretim Biyoloji 9 Ders Kitabı, 1. ünite: https://ogmmateryal.eba.gov.tr/panel/upload/pdf/w40rb2rvrq0.pdf
- MEB, Biyoloji Dersi Öğretim Programı: https://mufredat.meb.gov.tr/Dosyalar/20182215535566-Biyoloji%20d%C3%B6p.pdf`,
    exam_note: `- Nükleotit = azotlu baz + pentoz şeker + fosfat; nükleozit = baz + şeker.
- DNA: deoksiriboz ve A-T-G-C; RNA: riboz ve A-U-G-C.
- Pürin bazları A-G; pirimidin bazları C-T-U.
- DNA'da A-T arasında 2, G-C arasında 3 hidrojen bağı vardır.
- mRNA bilgiyi taşır, tRNA amino asit getirir, rRNA ribozomun yapısına katılır.
- ATP = adenin + riboz + 3 fosfat.
- ATP hidrolizi ADP + Pi oluşturur ve kullanılabilir enerji sağlar.
- ATP uzun süreli depolanmaz; hücre içinde üretilip tüketilir.
- ATP'deki riboz, RNA'da da bulunan şekerdir.`
  }
};

export function getBiologyLesson(topicSlug: string) {
  return biologyLessons[topicSlug] ?? null;
}
