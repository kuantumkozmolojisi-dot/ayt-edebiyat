export type ChemistryTopic = {
  slug: string;
  title: string;
  summary: string;
  detail: string;
  examNote: string[];
};

export type ChemistryUnit = {
  slug: string;
  title: string;
  sourceUrl: string;
  topics: ChemistryTopic[];
};

export type ChemistryGrade = {
  id: "yks-2027-tyt" | "yks-2027-ayt";
  title: string;
  levelLabel: string;
  exam: "TYT" | "AYT";
  description: string;
  sourceUrl: string;
  units: ChemistryUnit[];
};

const mebYks = "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf";
const mebProgram = "https://tymm.meb.gov.tr/ogretim-programlari/ders/kimya-dersi";

const topic = (slug: string, title: string, summary: string, detail: string, examNote: string[]): ChemistryTopic =>
  ({ slug, title, summary, detail, examNote });

export const chemistryGrades: ChemistryGrade[] = [
  {
    id: "yks-2027-tyt",
    title: "2027 YKS · TYT Kimya",
    levelLabel: "TYT · TEMEL KİMYA",
    exam: "TYT",
    description: "Kimyanın temel kavramlarını, maddeyi, atomu, etkileşimleri ve günlük yaşam kimyasını neden-sonuç ilişkileriyle öğren.",
    sourceUrl: mebYks,
    units: [
      {
        slug: "kimya-bilimi",
        title: "1. Ünite · Kimya Bilimi ve Yaşam",
        sourceUrl: mebYks,
        topics: [
          topic("kimya-bilimi", "Kimya Bilimi", "Kimya; maddenin yapısını, bileşimini, özelliklerini ve geçirdiği değişimleri inceleyen bilim dalıdır. Gözlem, deney ve ölçümle elde edilen kanıtları kullanır.", 
            "Kimya yalnızca laboratuvarda yapılan deneylerden ibaret değildir. Yemek pişerken proteinlerin yapısının değişmesi, demirin paslanması, sabunun yağı uzaklaştırması ve pillerin elektrik üretmesi kimyanın çalışma alanına girer.\n\nBilimsel araştırmada önce gözlem yapılır ve cevaplanabilir bir soru kurulur. Ardından hipotez oluşturulur; kontrollü deneyle değişkenler incelenir ve sonuçlar kanıta göre değerlendirilir. Hipotez, kanıtlanmış yasa demek değildir.\n\n**Örnek:** Aynı miktarda şekerin sıcak suda daha hızlı çözünmesi, sıcaklığın çözünme hızına etkisini araştırmak için bir deney sorusu oluşturur. Bu gözlem, şekerin toplam çözünürlüğünün her koşulda aynı oranda artacağını tek başına kanıtlamaz.",
            ["Kimyanın inceleme alanını fizik ve biyolojiden örneklerle ayır.", "Gözlem, hipotez, deney ve sonuç basamaklarını tanı.", "Kimya disiplinlerinin günlük yaşamla ilişkisini örneklendir."]),
          topic("kimya-her-yerde", "Kimya Her Yerde", "Temizlik ürünleri, ilaçlar, gıdalar, polimerler, yakıtlar ve çevre sorunları kimyasal maddelerle ilişkilidir. Bir maddenin yararı kadar doğru kullanımı ve olası riski de değerlendirilmelidir.",
            "Kimyasal maddeler kullanım amacına, derişimine ve maruz kalma yoluna göre farklı etkiler gösterebilir. Etiketteki tehlike piktogramları; yanıcılık, aşındırıcılık veya akut toksisite gibi riskler hakkında uyarı verir.\n\nTemizlik ürünleri gelişigüzel karıştırılmamalıdır. Örneğin çamaşır suyu asitli tuvalet temizleyicileriyle karıştırıldığında zehirli klor gazı açığa çıkabilir. Ürünler kendi etiketindeki talimata göre, iyi havalandırılan ortamda kullanılmalıdır.\n\nKimya sanayisi gübre, ilaç, boya, cam, seramik ve enerji üretimine katkı sağlar; atık yönetimi ve yeşil kimya ise çevresel etkileri azaltmayı hedefler.",
            ["Kimya sektörlerinin üretim ve çevreyle ilişkisini açıkla.", "Tehlike işaretlerini ve güvenli laboratuvar davranışlarını tanı.", "Kimyasal ürünleri karıştırmama ve etiket okuma gereğini kavra."])
        ]
      },
      {
        slug: "atom-ve-periyodik-sistem",
        title: "2. Ünite · Atom ve Periyodik Sistem",
        sourceUrl: mebYks,
        topics: [
          topic("atomun-yapisi", "Atomun Yapısı ve Temel Tanecikler", "Atom; proton ve nötronlardan oluşan bir çekirdek ile çekirdek çevresindeki elektronlardan meydana gelir. Proton sayısı elementin kimliğini, nötron sayısı izotopunu belirler.",
            "Proton pozitif, elektron negatif, nötron yüksüzdür. Atom numarası (Z) proton sayısına eşittir. Yüksüz atomda elektron sayısı proton sayısına eşittir. Kütle numarası (A), proton ve nötron sayılarının toplamıdır: A = Z + N.\n\n**Örnek:** Atom numarası 11, kütle numarası 23 olan sodyum atomunda 11 proton, 12 nötron ve yüksüz hâlde 11 elektron bulunur. Na⁺ iyonu oluştuğunda bir elektron verir; proton sayısı değişmez.\n\nİzotop atomların proton sayısı aynı, nötron sayısı farklıdır. Bu nedenle aynı elemente aittirler ancak kütle numaraları farklıdır.",
            ["Atom numarası, kütle numarası ve nötron sayısı ilişkisini kur.", "İzotop, iyon ve nötr atomu karşılaştır.", "İyon oluşurken proton sayısının değişmediğini bil."]),
          topic("atom-modelleri", "Atom Modelleri ve Modern Atom Teorisi", "Dalton, Thomson, Rutherford ve Bohr modelleri atomun anlaşılmasına katkı sağlamıştır. Modern teori elektronların kesin yörüngeler yerine bulunma olasılığının yüksek olduğu orbitallerle açıklandığını kabul eder.",
            "Dalton atomu bölünemez küre olarak düşündü. Thomson elektronun varlığını göstererek pozitif yük içine gömülü elektron modelini önerdi. Rutherford saçılma deneyleriyle küçük ve yoğun pozitif çekirdeği ortaya koydu. Bohr, hidrojen atomundaki enerji düzeylerini belirli katmanlarla açıkladı.\n\nModern atom teorisinde elektronun konumu kesin bir çizgiyle gösterilmez; orbital, elektronun bulunma olasılığının yüksek olduğu bölgedir. s orbitali küresel, p orbitalleri iki loblu şekildedir.\n\nModeller birbirini tamamen silen tahminler değil, yeni deneysel kanıtlarla geliştirilen bilimsel açıklamalardır.",
            ["Atom modellerini tarihsel katkılarıyla eşleştir.", "Çekirdek ve elektron bulutu kavramlarını açıkla.", "Yörünge ile orbital arasındaki farkı belirt."]),
          topic("periyodik-sistem", "Periyodik Sistem ve Elementlerin Özellikleri", "Elementler artan atom numarasına göre sıralanır. Aynı gruptaki elementlerin değerlik elektron düzenleri benzer olduğundan kimyasal özelliklerinde benzerlik görülür.",
            "Yatay sıralar periyot, dikey sütunlar gruptur. Metaller genellikle elektron verme, ametaller elektron alma veya ortaklaşa kullanma eğilimindedir. Soy gazların dış katmanları kararlı olduğundan tepkime eğilimleri düşüktür.\n\nBir periyotta soldan sağa atom yarıçapı genel olarak küçülür; etkin çekirdek çekimi artar. İyonlaşma enerjisi ve elektronegatiflik genel olarak artma eğilimindedir. Bir grupta aşağı indikçe katman sayısı ve atom yarıçapı artar. Bu eğilimlerde istisnalar bulunabileceği için karşılaştırma sorusunda verilen elementlerin konumu dikkate alınmalıdır.\n\n**Örnek:** Aynı periyottaki Na ve Cl karşılaştırıldığında Na'nın atom yarıçapı daha büyüktür; Cl'nin elektronegatifliği daha yüksektir.",
            ["Periyot ve grup kavramlarını ayırt et.", "Atom yarıçapı, iyonlaşma enerjisi ve elektronegatiflik eğilimlerini yorumla.", "Metalik, ametalik ve soy gaz özelliklerini karşılaştır."])
        ]
      },
      {
        slug: "kimyasal-turler-arasi-etkilesimler",
        title: "3. Ünite · Kimyasal Türler Arası Etkileşimler",
        sourceUrl: mebYks,
        topics: [
          topic("kimyasal-baglar", "Kimyasal Bağlar: İyonik ve Kovalent", "Atomlar daha kararlı elektron düzenlerine ulaşırken elektron alışverişi veya elektron ortaklaşması yapabilir. İyonik bağ zıt yüklü iyonların çekimidir; kovalent bağ elektron çiftlerinin ortaklaşa kullanılmasıdır.",
            "Metal atomu elektron verdiğinde katyon, ametal elektron aldığında anyon oluşabilir. NaCl'de Na⁺ ve Cl⁻ iyonları arasındaki elektrostatik çekim iyonik bağı oluşturur. İyonik bileşikler kristal örgü yapısındadır; katı hâlde iyonlar hareket edemediği için elektrik iletmez, erimiş veya sulu çözeltide iletebilir.\n\nKovalent bağda atomlar elektron çiftlerini paylaşır. H₂ molekülünde iki H atomu bir elektron çiftini ortaklaşa kullanır. Elektronegatiflik farkı bağın kutupluluğunu etkiler; molekülün polar olup olmadığına karar verirken molekül geometrisi de dikkate alınır.",
            ["İyonik ve kovalent bağ oluşumunu elektron davranışıyla açıkla.", "İyonik bileşiklerin katı ve sıvı hâlde iletkenliğini karşılaştır.", "Bağ kutupluluğu ile molekül kutupluluğunu birbirinden ayır."]),
          topic("molekuller-arasi-etkilesimler", "Moleküller Arası Etkileşimler", "Moleküller arasında London kuvvetleri, dipol-dipol etkileşimleri ve uygun koşullarda hidrojen bağı görülebilir. Bu etkileşimler kaynama noktası ve fiziksel hâl gibi özellikleri etkiler.",
            "Molekül içi kimyasal bağ, atomları aynı molekülde bir arada tutar; moleküller arası etkileşim ise farklı tanecikler arasındadır. London kuvvetleri tüm atom ve moleküllerde bulunur. Kalıcı dipole sahip moleküller dipol-dipol etkileşimi gösterir. H'nin F, O veya N atomuna bağlı olduğu moleküller arasında hidrojen bağı oluşabilir.\n\n**Örnek:** Su molekülleri arasında hidrojen bağı bulunması, suyun benzer mol kütleli bazı maddelere göre daha yüksek kaynama noktasına sahip olmasına katkı verir. Etkileşim güçlendikçe tanecikleri birbirinden ayırmak genellikle daha fazla enerji ister.",
            ["Molekül içi bağ ve moleküller arası etkileşimi ayır.", "London, dipol-dipol ve hidrojen bağını örneklerle tanı.", "Etkileşim gücünün kaynama noktası gibi özelliklere etkisini yorumla."]),
          topic("maddenin-halleri", "Maddenin Hâlleri ve Hâl Değişimleri", "Katı, sıvı ve gaz hâlleri taneciklerin hareketi ve aralarındaki uzaklık bakımından farklıdır. Erime, donma, buharlaşma, yoğuşma, süblimleşme ve kırağılaşma fiziksel hâl değişimleridir.",
            "Katıda tanecikler belirli konumları çevresinde titreşir; sıvıda birbirlerinin üzerinden kayabilir; gazda ise tanecikler geniş hacme yayılır. Hâl değişimi sırasında saf maddenin sıcaklığı, basınç sabitken değişmez; verilen enerji tanecikler arası etkileşimleri yenmeye veya oluşturmaya harcanır.\n\nBuharlaşma her sıcaklıkta sıvının yüzeyinde gerçekleşebilir. Kaynama, buhar basıncının dış basınca eşit olduğu sıcaklıkta sıvının her yerinde gerçekleşir. Basınç azaldığında kaynama sıcaklığı düşer.",
            ["Hâl değişimlerini doğru adlandır.", "Isı alışverişi sırasında sıcaklık ve hâl değişimini ayırt et.", "Buharlaşma ile kaynama arasındaki farkı açıkla."])
        ]
      },
      {
        slug: "kimyanin-temel-yasalari-ve-hesaplamalar",
        title: "4. Ünite · Kimyanın Temel Yasaları ve Hesaplamalar",
        sourceUrl: mebYks,
        topics: [
          topic("kimyanin-temel-yasalari", "Kimyanın Temel Kanunları", "Kütlenin korunumu, sabit oranlar ve katlı oranlar kanunları kimyasal tepkimelerde maddelerin nicel ilişkilerini açıklar.",
            "Kütlenin korunumu kanununa göre kapalı bir sistemde tepkime öncesi toplam kütle, tepkime sonrası toplam kütleye eşittir. Sabit oranlar kanununda aynı bileşiği oluşturan elementlerin kütleleri sabit bir orandadır. Katlı oranlar kanununda aynı iki element birden fazla bileşik oluşturduğunda, bir elementin sabit miktarıyla birleşen diğer element kütleleri küçük tam sayılar oranındadır.\n\n**Örnek:** 12 g karbon, 32 g oksijenle CO₂ oluşturuyorsa 12 g karbonun 16 g oksijenle oluşturduğu CO bileşiğinde oksijen kütlesi yarıya iner. Bu iki bileşikte karbon sabit tutulduğunda oksijen kütleleri 1:2 oranındadır.",
            ["Üç temel kanunu tanım ve örnekle ayırt et.", "Kapalı sistemde toplam kütle korunumu hesabı yap.", "Sabit ve katlı oran problemlerini oran kurarak çöz."]),
          topic("mol-kavrami", "Mol Kavramı ve Avogadro Sayısı", "Mol, tanecik sayısını ifade eden madde miktarı birimidir. Bir mol tanecik yaklaşık 6,02 × 10²³ tanecik içerir. Mol; kütle, tanecik sayısı ve gaz hacmi arasında köprü kurar.",
            "Mol sayısı n = m/M bağıntısıyla bulunur; m kütle, M mol kütlesidir. Tanecik sayısı N = n × Nₐ bağıntısıyla hesaplanır. Gazlar için aynı sıcaklık ve basınçta eşit hacimler eşit sayıda molekül içerir. Normal koşullarda ideal gazın molar hacmi yaklaşık 22,4 L/mol kabul edilir; bu değer yalnız belirtilen koşullarda kullanılır.\n\n**Örnek:** 18 gram suyun mol kütlesi 18 g/mol olduğundan 1 moldür ve yaklaşık 6,02 × 10²³ su molekülü içerir. Bir H₂O molekülünde iki H ve bir O atomu bulunduğu için toplam atom sayısı üç katıdır.",
            ["Mol-kütle-tanecik sayısı dönüşümlerini yap.", "Mol kütlesini periyodik tablodan hesapla.", "Gaz molar hacminin koşula bağlı olduğunu unutma."]),
          topic("kimyasal-tepkimeler", "Kimyasal Tepkimeler ve Denkleştirme", "Kimyasal tepkimelerde atom türü ve sayısı korunur; atomlar yeniden düzenlenerek yeni maddeler oluşur. Tepkime denklemleri bu dönüşümü sembolik olarak gösterir.",
            "Denkleştirme yapılırken formüllerin alt indisleri değiştirilmez; yalnızca maddelerin başına katsayı yazılır. Çünkü alt indis değiştirmek maddenin kimliğini değiştirir. Önce her elementin atom sayısı iki tarafta sayılır, uygun katsayılar seçilir ve en küçük tam sayılara indirgenir.\n\n**Örnek:** H₂ + O₂ → H₂O denklemi 2H₂ + O₂ → 2H₂O biçiminde denkleştirilir. Her iki tarafta 4 H ve 2 O atomu bulunur. Tepkime türleri birleşme, ayrışma, yanma ve yer değiştirme gibi başlıklarda incelenebilir.",
            ["Tepkime denklemini atom sayısını koruyarak denkleştir.", "Alt indis ile katsayı farkını açıkla.", "Yaygın tepkime türlerini örneklerden tanı."])
        ]
      },
      {
        slug: "karisimlar-ve-gunluk-kimya",
        title: "5. Ünite · Karışımlar, Asitler ve Günlük Kimya",
        sourceUrl: mebYks,
        topics: [
          topic("karisimlar", "Karışımlar ve Ayırma Yöntemleri", "Karışımlar, maddelerin kimyasal özelliklerini bütünüyle kaybetmeden bir araya gelmesiyle oluşur. Homojen karışımlar tek fazlı, heterojen karışımlar birden fazla fazlıdır.",
            "Çözelti homojen karışımdır; çözücü ve çözünen bileşenlerinden oluşur. Emülsiyon, süspansiyon ve aerosol heterojen karışımlara örnektir. Ayırma yöntemi bileşenlerin fiziksel özellik farkına göre seçilir: süzme tanecik boyutu, damıtma kaynama noktası, ayırma hunisi yoğunluk ve karışmama, mıknatısla ayırma manyetik özellik farkından yararlanır.\n\n**Örnek:** Tuzlu sudan tuzu elde etmek için su buharlaştırılabilir; hem suyu hem tuzu geri kazanmak istenirse damıtma tercih edilir.",
            ["Homojen ve heterojen karışımı ayırt et.", "Ayırma yöntemini fiziksel özellik farkıyla eşleştir.", "Çözelti, süspansiyon, emülsiyon ve aerosol örneklerini tanı."]),
          topic("asitler-bazlar-tuzlar", "Asitler, Bazlar ve Tuzlar", "Asitler suda H₃O⁺ oluşumunu artırır; bazlar OH⁻ oluşumunu artırabilir veya proton alabilir. Asit ve baz tepkimesi uygun koşullarda nötralleşme ile tuz ve su oluşturur.",
            "Arrhenius yaklaşımında asit suda H⁺, baz OH⁻ derişimini artırır. Brønsted-Lowry yaklaşımında asit proton veren, baz proton alandır. pH değeri 25 °C'de 7'den küçükse asidik, 7 ise nötr, 7'den büyükse bazik çözeltiyi gösterir. Sıcaklık değiştiğinde nötr pH değeri 7 olmak zorunda değildir.\n\n**Örnek:** HCl + NaOH → NaCl + H₂O tepkimesi nötralleşmedir. Asit ve bazlar günlük hayatta bulunur; ancak kuvvetli asit ve bazlar aşındırıcı olabilir. Tatma yoluyla tanıma yapılmaz; indikatör ve uygun güvenlik yöntemi kullanılır.",
            ["Asit ve bazların temel tanımlarını karşılaştır.", "pH ölçeğini ve indikatörleri yorumla.", "Nötralleşme tepkimesini tanı ve güvenlik önlemlerini bil."]),
          topic("kimya-her-yerde-uygulamalar", "Kimya Her Yerde: Temizlik, Gıda ve Çevre", "Polimerler, kozmetik ürünler, ilaçlar, gıda katkıları ve su arıtımı kimyasal bilgiyle geliştirilir. Ürünlerin güvenli kullanımı etiket ve doz talimatlarına bağlıdır.",
            "Sabun ve deterjanların suyu seven ve yağı seven kısımları, yağın su içinde küçük damlacıklara ayrılmasına yardımcı olur. Polimerler çok sayıda küçük birimin bağlanmasıyla oluşan büyük moleküllerdir; plastikler, lifler ve bazı doğal maddeler polimerdir.\n\nSu arıtımında fiziksel süzme, çöktürme, adsorpsiyon ve dezenfeksiyon gibi aşamalar birlikte kullanılabilir. Geri dönüşüm, atık miktarını azaltır; fakat her plastik aynı koşulda geri dönüştürülemez. Ürün üzerindeki sembol ve yerel toplama kuralları dikkate alınmalıdır.",
            ["Sabun ve deterjanların çalışma mantığını açıkla.", "Polimer ve günlük kullanım örneklerini eşleştir.", "Atık azaltma ve güvenli ürün kullanımını değerlendir."]),
          topic("dogavekimya", "Doğa ve Kimya: Su, Sertlik ve Çevre Kirliliği", "Su canlılık için vazgeçilmezdir. Suyun sertliği çözünmüş kalsiyum ve magnezyum iyonlarıyla; hava, su ve toprak kirliliği ise çeşitli kimyasal kirleticilerle ilişkilidir.",
            "Su, iyi bir çözücü olması ve sıcaklık değişimlerini yavaşlatması nedeniyle canlılar ve iklim için önemlidir. Sert sularda Ca²⁺ ve Mg²⁺ iyonları fazladır; bu iyonlar sabunun köpürmesini azaltabilir ve ısıtıcı yüzeylerde kireç birikimine yol açabilir. Su tasarrufu ve atık suyun arıtılması kaynakların korunmasına yardımcı olur.\\n\\nHava kirliliğinde azot oksitler, kükürt oksitler ve partiküller; su ve toprak kirliliğinde plastikler, deterjanlar, ağır metaller, piller ve endüstriyel atıklar etkili olabilir. CO₂ sera etkisini güçlendiren gazlardan biridir; ancak her sera gazı kirleticiyle aynı şekilde değerlendirilmemelidir. Kaynağında azaltım, doğru atık ayrıştırma ve arıtma çevresel yükü düşürür.",
            ["Sert ve yumuşak suyu iyon içeriğiyle ilişkilendir.", "Su kaynaklarını koruma yollarını açıkla.", "Hava, su ve toprak kirleticilerini örnekleriyle sınıflandır."])
        ]
      }
    ]
  },
  {
    id: "yks-2027-ayt",
    title: "2027 YKS · AYT Kimya",
    levelLabel: "AYT · İLERİ KİMYA",
    exam: "AYT",
    description: "Gazlar, çözeltiler, enerji, tepkime hızı, denge, elektrokimya ve organik kimyayı kavramlar arası bağlantılarla öğren.",
    sourceUrl: mebYks,
    units: [
      {
        slug: "modern-atom-ve-gazlar",
        title: "1. Ünite · Modern Atom Teorisi ve Gazlar",
        sourceUrl: mebYks,
        topics: [
          topic("modern-atom-teorisi", "Modern Atom Teorisi ve Elektron Dizilimi", "Elektronlar orbitallerde bulunur. Aufbau, Pauli ve Hund ilkeleri temel elektron diziliminin kurulmasını sağlar; değerlik elektronları elementlerin kimyasal davranışını etkiler.",
            "Orbitaller enerji düzeylerine göre dolar. Aufbau ilkesine göre düşük enerjili orbital önce dolar. Pauli dışarlama ilkesine göre bir orbitalde zıt spinli en fazla iki elektron bulunur. Hund kuralına göre eş enerjili orbitaller önce tek tek ve paralel spinle dolar.\n\n**Örnek:** Oksijenin atom numarası 8'dir; temel hâl elektron dizilimi 1s² 2s² 2p⁴ şeklindedir. Son katmanda 6 elektron bulunur. Geçiş metalleri ve iyonlarda elektronların koparılma sırası doldurulma sırasıyla aynı olmayabilir; özellikle 4s elektronları 3d'den önce ayrılır.",
            ["Elektron dizilimini temel kurallarla yaz.", "Değerlik elektronlarının bağ oluşumuyla ilişkisini kur.", "Atom ve iyon elektron dizilimini karşılaştır."]),
          topic("gazlar", "Gazların Özellikleri ve Gaz Yasaları", "Gazların basınç, hacim, sıcaklık ve mol sayısı arasındaki ilişki ideal gaz modeliyle açıklanır. Gerçek gazlar yüksek basınç ve düşük sıcaklıkta ideal davranıştan sapabilir.",
            "Boyle yasasında sıcaklık ve mol sayısı sabitken basınç hacimle ters orantılıdır. Charles yasasında basınç sabitken hacim mutlak sıcaklıkla doğru orantılıdır. Avogadro yasasında aynı sıcaklık ve basınçta hacim mol sayısıyla doğru orantılıdır. Birleştirilmiş gaz yasası P₁V₁/T₁ = P₂V₂/T₂ biçimindedir. İdeal gaz denklemi PV = nRT'dir.\n\nSıcaklık hesaplarında Kelvin kullanılır: T(K) = t(°C) + 273. **Örnek:** Sabit sıcaklıkta gazın hacmi yarıya indirilirse basıncı iki katına çıkar. Bu sonuç Boyle yasasının doğrudan uygulamasıdır.",
            ["Gaz yasalarını hangi değişkenlerin sabit olduğuna göre seç.", "PV=nRT bağıntısını uygun birimlerle uygula.", "Santigrat yerine Kelvin kullanılması gerektiğini bil."])
        ]
      },
      {
        slug: "sivi-cozeltiler",
        title: "2. Ünite · Sıvı Çözeltiler ve Derişim",
        sourceUrl: mebYks,
        topics: [
          topic("sivi-cozeltiler", "Sıvı Çözeltiler ve Çözünme", "Çözünme, çözünen taneciklerin çözücü içinde dağılmasıdır. Çözünme süreci çözücü-çözünen etkileşimlerine, sıcaklığa ve gazlarda basınca bağlıdır.",
            "Benzer türde etkileşimler gösteren maddeler genellikle birbirinde daha iyi çözünür. İyonik maddeler polar çözücülerde iyon-dipol etkileşimleriyle çözünebilir. Çözünme hızı; karıştırma, sıcaklık ve tanecik boyutuyla değişebilir. Bunlar çözünme hızını etkiler; doygun çözeltideki denge derişimini aynı şekilde belirlemez.\n\nGazların sıvılardaki çözünürlüğü basınç arttıkça artar (Henry yasası) ve sıcaklık arttıkça genellikle azalır. Bu nedenle soğuk gazlı içeceklerde CO₂ daha iyi tutulur.",
            ["Çözünme ve çözünme hızını ayır.", "Moleküller arası etkileşimlerin çözünmeye etkisini açıkla.", "Gaz çözünürlüğünde sıcaklık ve basınç etkisini yorumla."]),
          topic("derisim-hesaplamalari", "Çözeltilerde Derişim Hesaplamaları", "Derişim, çözelti veya çözücü miktarına göre çözünen miktarını ifade eder. Molarite, mol sayısının çözelti hacmine oranıdır.",
            "Molarite M = n/V bağıntısıyla bulunur; V litre cinsinden çözelti hacmidir. Kütlece yüzde, çözünen kütlesinin çözelti kütlesine oranının yüzdeyle ifadesidir. Seyreltmede çözünen molü değişmediği için M₁V₁ = M₂V₂ bağıntısı kullanılabilir.\n\n**Örnek:** 0,5 mol NaCl ile son hacmi 2 L olan çözelti hazırlanırsa molarite 0,25 M olur. Hacim, çözücüye eklenen su miktarı değil, son çözeltinin toplam hacmidir.",
            ["Molarite ve yüzde derişim hesaplarını yap.", "Seyreltme bağıntısını doğru koşulda kullan.", "Çözelti hacmi ile çözücü hacmini karıştırma."]),
          topic("koligatif-ozellikler", "Koligatif Özellikler", "Uçucu olmayan bir çözünenin çözeltide bulunması buhar basıncını düşürür; kaynama noktasını yükseltir ve donma noktasını düşürür. Etki, çözünen tanecik sayısına bağlıdır.",
            "Koligatif özellikler çözünenin kimyasal türünden çok çözeltide oluşturduğu tanecik sayısıyla ilişkilidir. Elektrolitler çözeltide iyonlarına ayrışabildiğinden tanecik sayısı artabilir. İdeal seyreltik çözelti yaklaşımında van't Hoff faktörü bu etkiyi hesaba katmaya yardımcı olur.\n\n**Örnek:** Kışın yollara tuz dökülmesi suyun donma sıcaklığını düşürür. Bu işlem buzun oluşmasını zorlaştırır; ancak çevresel ve metal korozyonu etkileri de vardır.",
            ["Buhar basıncı, kaynama ve donma değişimlerini yönleriyle hatırla.", "Tanecik sayısının koligatif özelliklere etkisini açıkla.", "Elektrolit çözünmesinin tanecik sayısını değiştirebileceğini bil."])
        ]
      },
      {
        slug: "tepkimelerde-enerji-ve-hiz",
        title: "3. Ünite · Kimyasal Tepkimelerde Enerji ve Hız",
        sourceUrl: mebYks,
        topics: [
          topic("tepkime-entalpisi", "Tepkimelerde Isı ve Entalpi", "Sabit basınçta gerçekleşen tepkimelerde alınan veya verilen ısı entalpi değişimiyle ifade edilir. Ekzotermik tepkimelerde ΔH negatif, endotermik tepkimelerde pozitiftir.",
            "Tepkime entalpisi ürünlerin entalpileri toplamından girenlerin entalpileri toplamı çıkarılarak bulunur. Bağ kırılması enerji gerektirir; bağ oluşumu enerji açığa çıkarır. Tepkimenin toplam enerji değişimi bu iki etkinin farkına bağlıdır.\n\nHess yasasına göre toplam entalpi değişimi izlenen basamaklardan bağımsızdır; yalnız başlangıç ve son hâle bağlıdır. Denklem ters çevrilirse ΔH işaret değiştirir; katsayıyla çarpılırsa ΔH aynı katsayıyla çarpılır.",
            ["Ekzotermik ve endotermik tepkimeyi enerji profiliyle ayır.", "Bağ enerjilerinden entalpi değişimini yorumla.", "Hess yasasında denklem değişikliklerini uygula."]),
          topic("tepkime-hizi", "Kimyasal Tepkimelerde Hız", "Tepkime hızı, birim zamanda derişimde gerçekleşen değişimdir. Derişim, sıcaklık, yüzey alanı, basınç (gazlarda) ve katalizör tepkime hızını etkileyebilir.",
            "Çarpışma teorisine göre tepkimenin gerçekleşmesi için tanecikler uygun doğrultuda ve yeterli enerjiyle çarpışmalıdır. Sıcaklık artışı taneciklerin kinetik enerjisini ve etkin çarpışma sayısını artırır. Katalizör alternatif bir yol sağlayarak aktivasyon enerjisini düşürür; tepkimenin ΔH değerini ve denge konumunu değiştirmez.\n\nHız bağıntısı deneysel olarak belirlenir; katsayılar her zaman hız denklemindeki üslerle aynı değildir. Bu nedenle hız bağıntısı yalnız tepkime denkleminden doğrudan yazılmaz.",
            ["Çarpışma teorisinin koşullarını açıkla.", "Hız faktörlerinin etkisini karşılaştır.", "Katalizörün aktivasyon enerjisine etkisini ve sınırlarını bil."])
        ]
      },
      {
        slug: "kimyasal-denge",
        title: "4. Ünite · Kimyasal Denge",
        sourceUrl: mebYks,
        topics: [
          topic("kimyasal-denge", "Kimyasal Denge ve Denge Sabiti", "Tersinir tepkimelerde ileri ve geri tepkime hızları eşitlendiğinde dinamik denge oluşur. Denge sabiti belirli sıcaklıkta ürün ve giren derişimlerinin oranını ifade eder.",
            "Dengede tepkimeler durmaz; ileri ve geri tepkimeler eşit hızla sürer. Bu nedenle makroskobik derişimler sabit kalır. Genel aA + bB ⇌ cC + dD tepkimesinde Kc = [C]^c[D]^d / ([A]^a[B]^b) biçimindedir; saf katılar ve saf sıvılar denge ifadesine alınmaz.\n\nK değeri büyükse denge ürünler yönünü, küçükse girenler yönünü daha fazla destekler; ancak tepkimenin hızını tek başına göstermez. Sıcaklık değişimi K değerini değiştirebilir.",
            ["Dinamik dengeyi statik dengeyle karıştırma.", "Denge sabiti ifadesini doğru kur.", "K değerinin neyi gösterip neyi göstermediğini açıkla."]),
          topic("dengeye-etki-eden-faktorler", "Dengeye Etki Eden Faktörler ve Le Chatelier", "Dengedeki sisteme derişim, basınç veya sıcaklık değişimi uygulandığında sistem bu değişimin etkisini azaltacak yönde tepki verir. Katalizör dengeye ulaşma süresini kısaltır, denge konumunu değiştirmez.",
            "Giren madde eklenirse denge genellikle ürünlere; ürün eklenirse girenlere kayar. Gaz tepkimelerinde hacim azaltılıp basınç artırılırsa gaz mol sayısının az olduğu taraf desteklenir. Sıcaklık artışı endotermik yönü destekler.\n\n**Örnek:** N₂(g) + 3H₂(g) ⇌ 2NH₃(g) tepkimesinde basınç artırılırsa gaz mol sayısı daha az olan ürünler yönü desteklenir. Tepkime ekzotermik olduğundan sıcaklığı azaltmak da amonyak oluşumunu destekler.",
            ["Derişim, basınç ve sıcaklık değişimlerini ayrı ayrı yorumla.", "Gaz mol sayısını denge kayması için karşılaştır.", "Katalizörün denge konumunu değiştirmediğini bil."]),
          topic("asit-baz-dengesi", "Asit-Baz Dengesi ve pH", "Zayıf asit ve bazlar suda kısmen iyonlaşır ve denge kurar. Ka ve Kb değerleri iyonlaşma eğilimini; pH ve pOH ise çözeltinin asitlik-bazlık durumunu ifade eder.",
            "Kuvvetli asit ve bazlar uygun seyreltik çözelti koşullarında büyük ölçüde iyonlaşır; zayıf olanlar denge kurar. 25 °C'de pH + pOH = 14 ve Kw = 10⁻¹⁴ bağıntıları kullanılır. Zayıf asit için Ka büyüdükçe asit daha güçlüdür.\n\nTampon çözeltiler az miktarda asit veya baz eklenmesine karşı pH değişimini sınırlar. Titrasyonda eşdeğerlik noktası, asit ve bazın stokiyometrik miktarlarının tepkimeye girdiği noktadır; indikatörün renk değişim aralığı bu noktayla karıştırılmamalıdır.",
            ["Kuvvetli ve zayıf asit-bazı iyonlaşma bakımından ayır.", "pH, pOH ve iyonlaşma sabitlerini kullan.", "Tampon çözelti ve titrasyon kavramlarını açıkla."]),
          topic("cozunurluk-dengesi", "Çözünürlük Dengesi ve Kçç", "Az çözünen iyonik katılar suda çözünürken çözünme ve çökelme süreçleri arasında denge kurabilir. Çözünürlük çarpımı Kçç, doygun çözeltideki iyon derişimleriyle tanımlanır.",
            "AgCl(k) ⇌ Ag⁺(suda) + Cl⁻(suda) için Kçç = [Ag⁺][Cl⁻] olur. İyon çarpımı Q, Kçç ile karşılaştırılır: Q<Kçç ise çözünme; Q>Kçç ise çökelme yönü desteklenir; Q=Kçç ise denge vardır.\n\nOrtak iyon eklenmesi genellikle çözünürlüğü azaltır. Kompleks iyon oluşumu veya pH değişimi bazı tuzların çözünürlüğünü değiştirebilir.",
            ["Kçç ifadesini çözünme denkleminden kur.", "Q ile Kçç karşılaştırmasını yorumla.", "Ortak iyon etkisini açıkla."])
        ]
      },
      {
        slug: "elektrokimya-ve-organik",
        title: "5. Ünite · Elektrokimya ve Organik Kimya",
        sourceUrl: mebYks,
        topics: [
          topic("elektrokimya", "Kimya ve Elektrik: Redoks ve Piller", "Yükseltgenme elektron verme, indirgenme elektron alma olayıdır. Galvanik pil kendiliğinden gerçekleşen redoks tepkimesinden elektrik enerjisi üretir; elektroliz elektrik enerjisiyle kimyasal değişim gerçekleştirir.",
            "Anotta yükseltgenme, katotta indirgenme gerçekleşir. Galvanik pilde anot negatif, katot pozitiftir; elektronlar dış devrede anottan katoda akar. Tuz köprüsü yük dengesini korumaya yardımcı olur. Elektroliz hücresinde ise dış güç kaynağı tepkimeyi zorlar; anot pozitif, katot negatiftir.\n\n**Örnek:** Zn|Zn²⁺ || Cu²⁺|Cu pilinde çinko elektron vererek yükseltgenir, bakır iyonları elektron alarak indirgenir. Elektron akışı çinkodan bakıra doğrudur.",
            ["Yükseltgenme ve indirgenmeyi elektron alışverişiyle tanımla.", "Anot-katot tepkimelerini galvanik ve elektrolitik hücrede ayırt et.", "Elektron ve iyon hareket yönlerini göster."]),
          topic("organik-kimya", "Organik Kimyaya Giriş ve Hidrokarbonlar", "Organik kimya karbon bileşiklerini inceler. Alkanlar tekli, alkenler en az bir çift, alkinler en az bir üçlü karbon-karbon bağı içerir; aromatik bileşikler özel halka sistemlerine sahiptir.",
            "Alkanların açık zincirli genel formülü CₙH₂ₙ₊₂, alkenlerin bir çift bağ içeren açık zincirli örnekleri için CₙH₂ₙ, alkinlerin bir üçlü bağ içeren örnekleri için CₙH₂ₙ₋₂ biçimindedir. Bu formüller halka ve çoklu bağ sayısı değişen her yapıya doğrudan uygulanmaz.\n\nAdlandırmada en uzun uygun karbon zinciri seçilir, numaralandırma çoklu bağa veya öncelikli gruba en küçük numarayı verecek yönde yapılır. Yapı izomerlerinde molekül formülü aynı, atomların bağlanma düzeni farklıdır.",
            ["Alkan, alken ve alkinleri bağ türüne göre ayır.", "Basit hidrokarbonları adlandır.", "Yapı izomerliği kavramını örnekle açıkla."]),
          topic("organik-fonksiyonel-gruplar", "Organik Bileşiklerde Fonksiyonel Gruplar", "Fonksiyonel grup, organik bileşiğin karakteristik tepkimelerini belirleyen atom veya atom grubudur. Alkol, eter, aldehit, keton, karboksilik asit, ester ve amin temel örneklerdir.",
            "Alkollerde –OH grubu karbon zincirine bağlıdır; karboksilik asitlerde –COOH grubu bulunur. Aldehitlerde karbonil grubu zincirin ucunda, ketonlarda zincir içinde yer alır. Esterler genellikle karboksilik asit ve alkol tepkimesiyle oluşabilir.\n\nAynı karbon sayısına sahip bileşikler farklı fonksiyonel gruplar taşıyabilir ve bu nedenle kaynama noktası, çözünürlük ve tepkime özellikleri farklılaşır. Yapıyı tanırken yalnız formüle değil, bağlanma düzenine bak. Alkil halojenürlerde karbon zincirine F, Cl, Br veya I; nitro bileşiklerinde –NO₂; aminlerde –NH₂ grubu bağlıdır. Bu gruplar bileşiğin adlandırılmasını ve tepkime davranışını etkiler.",
            ["Fonksiyonel grupları yapı formüllerinden tanı.", "Alkol, eter, aldehit, keton, asit ve esterleri ayırt et.", "Fonksiyonel grubun fiziksel ve kimyasal özelliklere etkisini yorumla."]),
          topic("karbon-kimyasi-ve-geometri", "Karbon Kimyasına Giriş, Hibritleşme ve Molekül Geometrisi", "Karbonun dört bağ yapabilmesi çok sayıda bileşiğin oluşmasını sağlar. Lewis gösterimi, sigma-pi bağları, hibritleşme ve molekül geometrisi organik yapıların üç boyutlu biçimini açıklar.",
            "Karbon atomu dört değerlik elektronu taşır ve farklı atomlarla kararlı kovalent bağlar kurabilir. Elmas, grafit, grafen, nanotüp ve fulleren aynı elementin farklı yapısal biçimleridir; atomların dizilişi değiştiğinde özellikler de değişir.\\n\\nLewis yapısında değerlik elektronları gösterilir. Tek bağ bir sigma bağıdır; çift bağ bir sigma ve bir pi, üçlü bağ bir sigma ve iki pi bağı içerir. sp³ hibritleşmesi yaklaşık tetrahedral, sp² yaklaşık düzlemsel üçgen, sp yaklaşık doğrusal geometriyle ilişkilidir. VSEPR yaklaşımında elektron çiftleri birbirini ittiği için molekül şekli buna göre belirlenir.\\n\\n**Örnek:** CH₄ molekülünde merkez karbon sp³ hibritleşmiş kabul edilir ve dört C–H bağı tetrahedral düzende yer alır. CO₂ doğrusal, NH₃ üçgen piramidal, H₂O ise açısal geometri gösterir.",
            ["Karbon allotroplarını yapı-özellik ilişkisiyle karşılaştır.", "Sigma ve pi bağlarını ayırt et.", "Basit moleküllerde hibritleşme ve VSEPR geometrisini yorumla."]),
          topic("enerji-kaynaklari", "Enerji Kaynakları ve Sürdürülebilirlik", "Fosil yakıtlar yüksek enerji sağlar ancak sera gazı ve hava kirletici salımlarına neden olabilir. Güneş, rüzgâr, jeotermal, hidrojen ve biyokütle gibi seçenekler enerji dönüşümünde farklı roller üstlenir.",
            "Kömür, petrol ve doğal gaz milyonlarca yılda oluşan fosil yakıtlardır. Yakıldıklarında enerji açığa çıkar; yanma koşullarına bağlı olarak CO₂, azot oksitler, kükürt oksitler ve partiküller çevreye verilebilir. Enerji verimliliği, toplu taşıma, yalıtım ve temiz üretim salımları azaltmaya yardımcı olur.\\n\\nGüneş ve rüzgâr kaynakları yenilenebilir; jeotermal yer içi ısısından yararlanır; biyokütle organik maddelerden enerji üretir. Hidrojen birincil enerji kaynağı değil, enerji taşıyıcısıdır: üretiminde kullanılan enerji kaynağı toplam çevresel etkiyi belirler. Bu nedenle bir enerji teknolojisi yalnız kullanım noktasındaki emisyonuna bakılarak değerlendirilmemelidir.",
            ["Fosil ve alternatif enerji kaynaklarını karşılaştır.", "Hidrojenin enerji taşıyıcısı olduğunu açıkla.", "Enerji tercihlerini çevre ve sürdürülebilirlik açısından değerlendir."])
        ]
      }
    ]
  }
];

export function getChemistryTopic(gradeId: string, unitSlug: string, topicSlug: string) {
  const grade = chemistryGrades.find((item) => item.id === gradeId);
  const unit = grade?.units.find((item) => item.slug === unitSlug);
  const found = unit?.topics.find((item) => item.slug === topicSlug);
  return grade && unit && found ? { grade, unit, topic: found } : null;
}
