export type BiologyTopic = {
  slug: string;
  title: string;
  summary: string;
  focus: string;
};

export type BiologyUnit = {
  slug: string;
  title: string;
  sourceUrl: string;
  topics: BiologyTopic[];
};

export type BiologyGrade = {
  id: "9" | "10" | "11" | "12" | "yks-2027-tyt" | "yks-2027-ayt";
  title: string;
  levelLabel: string;
  exam: "TYT" | "AYT";
  description: string;
  sourceUrl: string;
  units: BiologyUnit[];
};

const tymm = "https://tymm.meb.gov.tr";
const yks2027 = "https://ttkb.meb.gov.tr/dosyalar/duyurular/ekler/tytaytveydtsinav.pdf";
const topic = (slug: string, title: string, summary: string, focus: string): BiologyTopic => ({ slug, title, summary, focus });

const grade9: BiologyGrade = {
  id: "9", title: "9. Sınıf Biyoloji · TYMM", levelLabel: "TYMM · 9. SINIF", exam: "TYT",
  description: "Yaşamın temel özellikleri, temel bileşenler, hücre ve canlıların sınıflandırılması.",
  sourceUrl: `${tymm}/ogretim-programlari/biyoloji-dersi/11`,
  units: [
    { slug: "yasam", title: "1. Tema · Yaşam", sourceUrl: `${tymm}/biyoloji-dersi/unite/2`, topics: [
      topic("biyoloji-bilimi", "Biyoloji Bilimi ve Bilimsel Araştırma", "Biyoloji, canlıları ve yaşam süreçlerini bilimsel yöntemle inceler. Bilimsel bilgi gözlem, ölçüm, deney, kanıt ve eleştirel değerlendirme ile geliştirilir.", "Bilimsel araştırmada soru oluşturma, hipotez kurma, değişkenleri belirleme, kontrollü deney yapma ve verileri yorumlama adımlarını birbirinden ayır. Bilim etiği; dürüst kayıt, kaynak gösterme ve veriyi çarpıtmamayı gerektirir."),
      topic("canlilarin-ortak-ozellikleri", "Canlıların Ortak Özellikleri", "Canlılar hücresel organizasyon, metabolizma, enerji kullanımı, homeostazi, uyarılara tepki, büyüme, gelişme ve üreme gibi ortak özellikler gösterir.", "Canlılık tek bir özelliğe bakılarak belirlenmez. Virüsler hücresel yapıda değildir ve kendi metabolizmalarını sürdüremez; bu nedenle canlı ve cansız arasında özel bir konumda değerlendirilir."),
      topic("temel-bilesenler", "Canlıların Temel Bileşenleri", "Su ve mineraller inorganik; karbonhidrat, yağ, protein, nükleik asit ve vitaminler organik bileşiklerdir. Bu moleküller hücrenin yapısına ve metabolizmasına katılır.", "Monomer-polimer ilişkisini, dehidrasyon ve hidroliz tepkimelerini; enzimlerin aktivasyon enerjisine etkisini ve sıcaklık, pH, substrat miktarı gibi faktörlerin enzim çalışmasına etkisini karşılaştır.")
    ]},
    { slug: "organizasyon", title: "2. Tema · Organizasyon", sourceUrl: `${tymm}/biyoloji-dersi/unite/3`, topics: [
      topic("hucre-ve-organeller", "Hücre ve Organeller", "Hücre, canlıların yapı ve işlev bakımından temel birimidir. Prokaryot ve ökaryot hücreler; çekirdek, zarlı organeller ve hücresel organizasyon bakımından farklılaşır.", "Hücre zarı seçici geçirgendir. Ribozom protein sentezler; mitokondri hücresel solunumda, kloroplast fotosentezde görev alır. Organelleri yalnız adlarıyla değil, görevleri ve birbirleriyle ilişkileriyle öğren."),
      topic("hucre-zarindan-madde-gecisi", "Hücre Zarından Madde Geçişleri", "Maddeler hücre zarından enerji harcanmadan pasif taşıma veya enerji harcanarak aktif taşıma yoluyla geçebilir. Taşınma biçimi maddenin özelliğine ve derişim farkına bağlıdır.", "Difüzyon ve kolaylaştırılmış difüzyonda net geçiş derişim farkı yönündedir; ozmoz suyun yarı geçirgen zardan geçişidir. Aktif taşıma derişim farkına karşı gerçekleşebilir ve ATP gerektirir."),
      topic("canlilarin-siniflandirilmasi", "Canlıların Sınıflandırılması", "Sınıflandırma, canlı çeşitliliğini düzenlemek ve akrabalık ilişkilerini anlamak için kullanılır. Modern sınıflandırmada hücresel yapı, genetik benzerlik ve evrimsel akrabalık dikkate alınır.", "Üç üst âlem sistemi Bacteria, Archaea ve Eukarya gruplarını içerir. Tür, doğal koşullarda verimli döl oluşturabilen bireyler topluluğu olarak tanımlanır; ikili adlandırmada cins adı büyük harfle başlar."),
      topic("biyocesitlilik", "Biyoçeşitlilik ve Ekolojik Bağlantılar", "Genetik çeşitlilik, tür çeşitliliği ve ekosistem çeşitliliği biyoçeşitliliğin temel bileşenleridir. Biyoçeşitlilik ekosistemlerin dayanıklılığını ve yaşamın sürekliliğini destekler.", "Habitat, ekolojik niş ve endemik tür kavramlarını ayırt et. Türkiye'nin farklı iklim ve yer şekilleri zengin biyoçeşitliliğe katkı sağlar; habitat kaybı ve istilacı türler çeşitliliği tehdit eder.")
    ]}
  ]
};

const grade10: BiologyGrade = {
  id: "10", title: "10. Sınıf Biyoloji · TYMM", levelLabel: "TYMM · 10. SINIF", exam: "TYT",
  description: "Enerji dönüşümleri, beslenme, fotosentez, hücresel solunum ve ekoloji.",
  sourceUrl: `${tymm}/ogretim-programlari/biyoloji-dersi/12`,
  units: [
    { slug: "enerji", title: "1. Tema · Enerji", sourceUrl: `${tymm}/biyoloji-dersi/unite/8`, topics: [
      topic("atp-ve-enerji", "ATP ve Canlılarda Enerji", "ATP, hücrede enerji aktarımında kullanılan temel moleküldür. Enerji gerektiren biyokimyasal olaylar ATP hidroliziyle eşleştirilir.", "ATP; adenin, riboz ve üç fosfat grubundan oluşur. ATP uzun süreli enerji deposu değil, kısa süreli enerji aktarım aracıdır; hücreler ATP'yi sürekli üretip tüketir."),
      topic("sindirim-ve-emilim", "Besinlerin Sindirimi ve Emilimi", "Büyük besin molekülleri hücre zarından doğrudan geçemeyecek kadar büyük olduğundan enzimlerle yapı taşlarına ayrılır. Sindirim, emilim ve taşınma enerji eldesi için birlikte çalışır.", "Karbonhidratlar monosakkaritlere, proteinler amino asitlere, yağlar yağ asidi ve gliserole parçalanır. İnce bağırsak emilimin temel merkezidir; villus ve mikrovillus yüzey alanını artırır."),
      topic("fotosentez", "Fotosentez", "Fotosentez, ışık enerjisinin kimyasal enerjiye dönüştürülerek organik madde sentezlenmesini sağlar. Süreç ekosistemlerde besin ve oksijen kaynağının temelini oluşturur.", "Işığa bağımlı tepkimelerde ışık enerjisi kullanılır ve suyun fotoliziyle oksijen açığa çıkar. Işıktan bağımsız tepkimelerde CO₂ organik molekül sentezinde kullanılır; iki evre ürün ve görev bakımından karşılaştırılır."),
      topic("hucre-solunumu", "Hücresel Solunum", "Hücresel solunumda organik moleküllerin kimyasal enerjisi ATP'ye aktarılır. Oksijenli solunumda glikozun parçalanması yüksek miktarda ATP üretimiyle sonuçlanır.", "Glikoliz sitoplazmada gerçekleşir; ökaryotlarda Krebs döngüsü ve elektron taşıma sistemi mitokondriyle ilişkilidir. Oksijen son elektron alıcısıdır; fermantasyon oksijensiz koşullarda NAD⁺ yenilenmesini sağlar."),
      topic("fermantasyon-ve-kemosentez", "Fermantasyon ve Kemosentez", "Fermantasyon bazı canlılarda oksijen kullanılmadan ATP üretiminin sürmesini sağlar. Kemosentezde bazı prokaryotlar inorganik maddelerin oksidasyonundan elde ettikleri enerjiyle organik madde üretir.", "Fermantasyon oksijenli solunumla aynı ATP verimine sahip değildir. Kemosentez ışığa ihtiyaç duymaz; enerji kaynağı ışık değil, inorganik maddelerin kimyasal dönüşümüdür.")
    ]},
    { slug: "ekoloji", title: "2. Tema · Ekoloji", sourceUrl: `${tymm}/ogretim-programlari/biyoloji-dersi/12`, topics: [
      topic("ekosistem-ve-canli-iliskileri", "Ekosistem ve Canlılar Arası İlişkiler", "Ekosistem; canlı toplulukları ile su, ışık, sıcaklık ve toprak gibi cansız çevre etmenlerinin etkileşiminden oluşur.", "Popülasyon aynı tür bireylerden, komünite farklı tür popülasyonlarından oluşur. Rekabet, av-avcı ilişkisi ve karşılıklı etkileşimler popülasyon büyüklüğünü ve dağılımını etkiler."),
      topic("enerji-akisi-ve-besin-aglari", "Enerji Akışı ve Besin Ağları", "Ekosistemde enerji üreticilerden tüketicilere ve ayrıştırıcılara aktarılır. Her trofik düzeyde enerjinin bir bölümü metabolik faaliyetlerde kullanıldığı için üst basamaklara daha az enerji aktarılır.", "Besin zinciri tek yönlü enerji aktarımını, besin ağı birden fazla beslenme bağlantısını gösterir. Enerji piramidi her zaman yukarı doğru daralır; biyolojik birikim üst trofik düzeylerde artabilir."),
      topic("madde-donguleri-ve-surdurulebilirlik", "Madde Döngüleri ve Sürdürülebilirlik", "Su, karbon, oksijen ve azot gibi maddeler ekosistem bileşenleri arasında döngü hâlinde taşınır. Sürdürülebilirlik doğal kaynakların gelecek kuşakların ihtiyaçlarını da gözeterek kullanılmasıdır.", "Madde döngülerinde üreticiler, tüketiciler, ayrıştırıcılar ve fiziksel çevre birlikte rol alır. İnsan etkinlikleri döngüleri bozabilir; kirlilik, habitat kaybı ve iklim değişikliği ekosistem dengesini etkiler.")
    ]}
  ]
};

const grade11: BiologyGrade = {
  id: "11", title: "11. Sınıf Biyoloji · TYMM", levelLabel: "TYMM · 11. SINIF", exam: "AYT",
  description: "Canlıların uyaranlara tepkileri, sinir sistemi, kaslar, bağışıklık ve homeostazi.",
  sourceUrl: `${tymm}/ogretim-programlari/biyoloji-dersi/13`,
  units: [
    { slug: "tepki", title: "1. Tema · Tepki", sourceUrl: `${tymm}/biyoloji-dersi/unite/13`, topics: [
      topic("bitkilerde-tepki", "Bitkilerde Tepki ve Hormonlar", "Bitkiler ışık, yer çekimi, dokunma ve su gibi uyaranlara tropizma ve nasti hareketleriyle tepki verir. Bitkisel hormonlar büyüme ve gelişmeyi düzenler.", "Fototropizma ışığa, gravitropizma yer çekimine yönelimdir. Oksin hücre uzamasında; giberellin, sitokinin, etilen ve absisik asit farklı gelişim süreçlerinde görev alır."),
      topic("uyarilar-ve-reseptorler", "Uyartılar ve Duyu Reseptörleri", "Reseptörler çevreden veya vücuttan gelen uyartıları algılayarak sinirsel ya da kimyasal sinyale dönüştürür.", "Mekanoreseptör, kemoreseptör, fotoreseptör ve termoreseptörleri algıladıkları uyaranlara göre sınıflandır. Uyarı şiddeti ve reseptörün eşik değeri arasındaki ilişkiyi yorumla."),
      topic("noron-ve-sinir-iletimi", "Nöronlar ve Sinirsel İletim", "Nöronlar uyartıları elektriksel sinyallerle ileten özelleşmiş hücrelerdir. Sinapslarda bilgi kimyasal veya elektriksel yollarla sonraki hücreye aktarılır.", "Dendrit uyarıyı alır, hücre gövdesi bütünleştirir, akson iletir. Aksiyon potansiyeli eşik değeri aşıldığında oluşur; miyelin kılıf iletim hızını artırır."),
      topic("sinir-sistemi-ve-refleks", "İnsan Sinir Sistemi ve Refleks", "Merkezî sinir sistemi beyin ve omurilikten, çevresel sinir sistemi sinirlerden oluşur. Refleksler hızlı ve istemsiz tepki oluşturur.", "Refleks yayı reseptör, duyu nöronu, ara nöron (her refleks için zorunlu değildir), motor nöron ve efektör üzerinden açıklanır. İstemli hareket ile refleks yanıtını ayır."),
      topic("duyu-organlari", "Duyu Organları", "Duyu organları çevresel uyaranları algılayıp sinir sistemine iletir. Görme, işitme, denge, koku, tat ve dokunma farklı reseptörlerle gerçekleşir.", "Gözde retina fotoreseptörleri içerir; kulakta işitme ve denge yapıları farklı görev yapar. Duyu organı yapısı ile algılanan uyaran arasında ilişki kur."),
      topic("destek-hareket-kas", "Destek ve Hareket Sistemi", "İskelet, eklemler ve kaslar birlikte çalışarak vücudun desteklenmesini ve hareket etmesini sağlar. İskelet kaslarında kasılma, aktin ve miyozin filamentlerinin etkileşimiyle gerçekleşir.", "Kas kasılmasında sarkomer kısalır; aktin ve miyozin filamentlerinin boyu değişmez, birbirleri üzerinden kayar. Kalsiyum ve ATP kasılma döngüsünde gereklidir."),
      topic("bagisiklik", "Bağışıklık Sistemi", "Bağışıklık sistemi hastalık etkenlerini tanır ve vücudu korur. Doğal bağışıklık hızlı ve özgül olmayan; kazanılmış bağışıklık özgül ve hafıza oluşturabilen savunmadır.", "Antijen-antikor ilişkisini, fagositozu, lenfositlerin rollerini ve aktif-pasif bağışıklık ayrımını öğren. Aşı aktif bağışıklık oluşturmayı hedefler; serum hazır antikor sağlayarak pasif bağışıklık kazandırır.")
    ]},
    { slug: "homeostazi", title: "2. Tema · Homeostazi", sourceUrl: `${tymm}/biyoloji-dersi/unite/16`, topics: [
      topic("homeostazi-ve-geri-bildirim", "Homeostazi ve Geri Bildirim", "Homeostazi, iç ortam koşullarının belirli sınırlar içinde dengede tutulmasıdır. Sinir ve endokrin sistemleri bu dengenin sürdürülmesinde birlikte çalışır.", "Negatif geri bildirim değişimi azaltarak dengeye dönüşü destekler; pozitif geri bildirim belirli bir süreci güçlendirir. Vücut sıcaklığı ve kan glikozu düzenlenmesi negatif geri bildirime örnektir."),
      topic("endokrin-sistem", "Endokrin Sistem ve Hormonlar", "Endokrin bezler hormonları kana salgılar. Hormonlar hedef hücrelerdeki reseptörlere bağlanarak metabolizma, büyüme, üreme ve iç dengeyi düzenler.", "Hormon etkisi hedef hücrenin reseptörüne bağlıdır. İnsülin kan glikozunu düşürürken glukagon yükseltir; hormonların geri bildirimle düzenlenmesini açıkla.")
    ]}
  ]
};

const grade12: BiologyGrade = {
  id: "12", title: "12. Sınıf Biyoloji · TYMM", levelLabel: "TYMM · 12. SINIF", exam: "AYT",
  description: "Hücre döngüsü, üreme, genetik bilgi, kalıtım ve biyoteknoloji.",
  sourceUrl: `${tymm}/ogretim-programlari/biyoloji-dersi/14`,
  units: [
    { slug: "ureme", title: "1. Tema · Üreme", sourceUrl: `${tymm}/biyoloji-dersi/unite/19`, topics: [
      topic("hucre-dongusu-ve-bolunme", "Hücre Döngüsü ve Hücre Bölünmeleri", "Hücre döngüsü büyüme, DNA eşlenmesi ve bölünme aşamalarından oluşur. Mitoz büyüme ve onarımda; mayoz eşeyli üreme için gamet oluşumunda görev alır.", "Mitozda kromozom sayısı korunur ve genetik olarak benzer hücreler oluşur. Mayozda kromozom sayısı yarıya iner; crossing-over ve homolog kromozomların bağımsız dağılımı çeşitlilik sağlar."),
      topic("eseysiz-ve-eseyli-ureme", "Eşeysiz ve Eşeyli Üreme", "Eşeysiz üreme tek ata bireyle ve döllenme olmadan gerçekleşir. Eşeyli üreme gametlerin birleşmesiyle genetik çeşitliliği artırır.", "Bölünme, tomurcuklanma, sporla üreme ve vejetatif üreme eşeysiz üreme örnekleridir. Eşeyli üremenin temelinde mayoz ve döllenme bulunur."),
      topic("insanda-ureme-ve-gelisme", "İnsanda Üreme ve Embriyonik Gelişim", "İnsanda üreme sistemi gamet üretimi, döllenme ve embriyonik gelişimi mümkün kılar. Hormonlar üreme döngüsünü ve gelişim süreçlerini düzenler.", "Sperm ve yumurta haploittir; döllenme diploit zigotu oluşturur. Embriyonik gelişimde hücre bölünmesi, farklılaşma ve doku-organ oluşumu gerçekleşir."),
      topic("bitkilerde-eseyli-ureme", "Bitkilerde Üreme ve Gelişme", "Çiçekli bitkilerde çiçek üreme yapısıdır. Tozlaşma, döllenme, tohum ve meyve oluşumu bitkilerin eşeyli üreme döngüsünü tamamlar.", "Tozlaşma polenin dişi organa taşınmasıdır; döllenme gametlerin birleşmesidir. Çimlenme için uygun su, oksijen ve sıcaklık koşulları gerekir.")
    ]},
    { slug: "gen", title: "2. Tema · Gen", sourceUrl: `${tymm}/biyoloji-dersi/unite/22`, topics: [
      topic("dna-rna-ve-nukleik-asitler", "DNA, RNA ve Nükleik Asitler", "DNA kalıtsal bilgiyi depolar; RNA genetik bilginin kullanılmasında görev alır. Nükleotitler nükleik asitlerin yapı taşlarıdır.", "DNA'da deoksiriboz ve timin, RNA'da riboz ve urasil bulunur. Baz eşleşmelerini, antiparalel zincir yapısını ve DNA eşlenmesinin yarı korunumlu oluşunu açıkla."),
      topic("genden-proteine", "Genden Proteine Gen İfadesi", "Genetik bilgi DNA'dan RNA'ya aktarılır ve mRNA üzerindeki kodonlar ribozomda amino asit dizisine çevrilir. Proteinler hücresel yapı ve işlevlerde görev alır.", "Transkripsiyon DNA'dan RNA sentezi, translasyon mRNA bilgisinden polipeptit sentezidir. Kodon, antikodon ve amino asit ilişkisini karıştırma."),
      topic("kalitimin-temel-ilkeleri", "Kalıtımın Temel İlkeleri", "Kalıtım, genlerin nesiller boyunca aktarılmasıdır. Genotip, fenotip ve çevre etkileşimi özelliklerin ortaya çıkışını belirler.", "Monohibrit ve dihibrid çaprazlamaları, eş baskınlık, çok alellilik, eşeye bağlı kalıtım ve soyağacı yorumlamalarını olasılık mantığıyla çöz."),
      topic("biyoteknoloji-ve-genetik-muhendisligi", "Genetik Mühendisliği ve Biyoteknoloji", "Biyoteknoloji canlıları veya biyolojik sistemleri kullanarak ürün ve yöntem geliştirir. Genetik mühendisliği DNA üzerinde doğrudan değişiklik yapılmasını kapsar.", "Rekombinant DNA, PCR, gen aktarımı ve klonlama uygulamalarını amaçlarıyla tanı. Biyogüvenlik, etik, çevresel etki ve toplumsal sonuçları birlikte değerlendir.")
    ]}
  ]
};

const legacyTytUnits: BiologyUnit[] = [
  { slug: "yks-yasam-bilimi", title: "9. Sınıf · Yaşam Bilimi Biyoloji", sourceUrl: yks2027, topics: [
    topic("yks-biyoloji-ve-canlilar", "Biyoloji ve Canlıların Ortak Özellikleri", "Canlıların hücresel yapı, metabolizma, beslenme, solunum, boşaltım, büyüme, gelişme, üreme ve homeostazi gibi ortak özellikleri.", "Canlılık tek bir özellikle açıklanamaz. Hücresel yapı ve metabolik faaliyetler canlıların temel ayırt edici özelliklerindendir; virüslerin konumu bu ölçütlerle değerlendirilir."),
    topic("yks-temel-bilesenler", "Canlıların Temel Bileşenleri", "Su, mineraller, karbonhidratlar, yağlar, proteinler, vitaminler, enzimler, ATP ve nükleik asitlerin canlılar için önemi.", "Organik ve inorganik bileşikleri sınıflandır; yapı taşları, görevler, enzim etkinliği ve sağlıklı beslenme bağlantılarını kur."),
    topic("yks-hucre", "Hücre, Organeller ve Zar Geçişleri", "Hücrenin temel yapıları, organellerin görevleri ve hücre zarından madde taşınma yolları.", "Prokaryot-ökaryot hücre farkları, organellerin işlevleri, difüzyon, ozmoz, kolaylaştırılmış difüzyon ve aktif taşımayı karşılaştır.")
  ]},
  { slug: "yks-canlilarin-cesitliligi", title: "9. Sınıf · Canlıların Çeşitliliği", sourceUrl: yks2027, topics: [
    topic("yks-siniflandirma", "Canlıların Sınıflandırılması", "Canlıların sınıflandırılmasında kullanılan ölçütler, modern sınıflandırma ve canlı gruplarının temel özellikleri.", "Sınıflandırmada akrabalık, hücresel yapı ve genetik benzerlik önemlidir. Tür, cins ve üst sınıflandırma basamaklarını ayırt et."),
    topic("yks-ekosistem", "Ekosistem Ekolojisi ve Çevre Sorunları", "Ekosistemin canlı ve cansız bileşenleri, beslenme ilişkileri, enerji akışı, madde döngüleri ve çevre sorunları.", "Besin zinciri ve besin ağını, trofik düzeyleri, enerji piramidini ve biyolojik birikimi ilişkilendir; madde döngülerini enerji akışından ayır.")
  ]},
  { slug: "yks-hucre-bolunmeleri", title: "10. Sınıf · Hücre Bölünmeleri ve Üreme", sourceUrl: yks2027, topics: [
    topic("yks-mitoz-mayoz", "Mitoz ve Mayoz", "Mitoz büyüme ve onarımda, mayoz ise eşeyli üreme için kromozom sayısının yarıya indirilmesinde görev alır.", "Mitoz ve mayozun evrelerini, kromozom davranışlarını ve genetik sonuçlarını karşılaştır. Crossing-over ve homolog kromozomların bağımsız dağılımının çeşitlilikteki rolünü bil."),
    topic("yks-eseysiz-eseyli", "Eşeysiz ve Eşeyli Üreme", "Canlılarda eşeysiz ve eşeyli üreme biçimleri, temel özellikleri ve biyolojik sonuçları.", "Eşeysiz üremede döllenme yoktur; eşeyli üremenin temelinde mayoz ve döllenme bulunur. Üreme biçimlerini örneklerle sınıflandır.")
  ]},
  { slug: "yks-kalitim", title: "10. Sınıf · Kalıtım ve Biyolojik Çeşitlilik", sourceUrl: yks2027, topics: [
    topic("yks-mendel-kalitim", "Kalıtımın Genel İlkeleri", "Mendel ilkeleri, monohibrit ve dihibrid çaprazlamalar, eş baskınlık, çok alellilik ve eşeye bağlı kalıtım.", "Genotip-fenotip, homozigot-heterozigot ve baskın-çekinik kavramlarını ayır. Punnett karesi, kan grupları, soyağacı ve eşeye bağlı kalıtım sorularını olasılık mantığıyla çöz."),
    topic("yks-varyasyon", "Genetik Varyasyon ve Biyoçeşitlilik", "Mutasyon, crossing-over ve kromozomların bağımsız dağılımı genetik çeşitliliğe katkı sağlar.", "Varyasyon kaynaklarını doğal seçilimle karıştırma. Genetik çeşitlilik bireyler arasındaki kalıtsal farklılıkların temelini oluşturur.")
  ]}
];

const legacyAytUnits: BiologyUnit[] = [
  { slug: "yks-insan-fizyolojisi", title: "11. Sınıf · İnsan Fizyolojisi", sourceUrl: yks2027, topics: [
    topic("yks-denetleyici-sistem", "Denetleyici ve Düzenleyici Sistemler", "Sinir sistemi, endokrin bezler, hormonlar ve vücudun iç dengesinin düzenlenmesi.", "Merkezî ve çevresel sinir sistemini, nöron ve sinaps işleyişini; hormonların hedef organlar üzerindeki etkilerini ve geri bildirim mekanizmalarını ilişkilendir."),
    topic("yks-duyu-organlari", "Duyu Organları", "Görme, işitme, denge, koku, tat ve dokunma duyularının algılanmasında görev alan yapılar.", "Duyu organlarının reseptörlerini ve uyarıların sinir sistemine iletilmesini yapı-görev ilişkisiyle öğren."),
    topic("yks-destek-hareket", "Destek ve Hareket Sistemi", "Kemik, kıkırdak, eklem ve kasların yapısı; hareketin oluşumunda birlikte çalışmaları.", "Kas kasılmasını sarkomer, aktin, miyozin, kalsiyum ve ATP ilişkisiyle açıkla; kemik ve eklem çeşitlerini görevleriyle eşleştir."),
    topic("yks-sindirim", "Sindirim Sistemi", "Besinlerin mekanik ve kimyasal sindirimi, enzimler, emilim ve sindirim organlarının görevleri.", "Besin gruplarına göre sindirim ürünlerini, enzimlerin etki ettiği maddeleri ve ince bağırsakta emilim mekanizmalarını karşılaştır."),
    topic("yks-dolasim", "Dolaşım Sistemleri", "Kalp, damarlar, kan ve lenf sistemi; maddelerin vücutta taşınması.", "Küçük ve büyük kan dolaşımını, kalbin çalışma döngüsünü, kan hücrelerinin görevlerini ve damar yapısının işlevini ilişkilendir."),
    topic("yks-solunum", "Solunum Sistemi", "Solunum organları, gaz alışverişi ve oksijen-karbondioksit taşınması.", "Alveollerde gaz değişimini difüzyonla açıkla; soluk alma-verme mekaniği ile gazların kanda taşınmasını ayırt et."),
    topic("yks-uriner", "Üriner Sistem", "Böbreklerin kanı süzmesi, idrar oluşumu ve su-tuz dengesinin düzenlenmesi.", "Nefronun bölümlerini, süzülme, geri emilim ve salgılama süreçlerini; ADH'nin su dengesindeki rolünü öğren."),
    topic("yks-ureme-insan", "Üreme Sistemi ve Embriyonik Gelişim", "İnsanda üreme organları, gamet oluşumu, döllenme ve embriyonik gelişim.", "Gametlerin oluşumu, hormonların etkisi, döllenme ve gelişim basamaklarını sıralı biçimde açıkla.")
  ]},
  { slug: "yks-enerji-gen-bitki", title: "12. Sınıf · Enerji Dönüşümleri ve Gen", sourceUrl: yks2027, topics: [
    topic("yks-gen-protein", "Genden Proteine", "DNA'daki genetik bilginin RNA aracılığıyla proteine aktarılması ve gen ifadesi.", "Replikasyon, transkripsiyon ve translasyonu ayırt et; kodon, antikodon ve amino asit ilişkisini kur."),
    topic("yks-enerji-donusumleri", "Canlılarda Enerji Dönüşümleri", "ATP, hücresel solunum, fotosentez ve kemosentez süreçleriyle enerji dönüşümü.", "Oksijenli solunum, fermantasyon, fotosentez ve kemosentezi enerji kaynağı, gerçekleştiği yer ve ürünleri bakımından karşılaştır."),
    topic("yks-bitki-biyolojisi", "Bitki Biyolojisi", "Bitkilerde taşıma, büyüme, gelişme, hormonlar, fotosentez ve üreme süreçleri.", "Ksilem-floem görevlerini, terleme ve su taşınmasını, bitki hormonlarını ve çiçekli bitkilerde üremeyi yapı-süreç ilişkisiyle açıkla."),
    topic("yks-komunite-populasyon", "Komünite ve Popülasyon Ekolojisi", "Popülasyon büyüklüğü, komünite etkileşimleri, ekolojik ardıllık ve çevresel değişim.", "Popülasyon yoğunluğu ve büyümesini etkileyen faktörleri, türler arası ilişkileri ve ekolojik dengeyi örneklerle yorumla.")
  ]}
];

const examGrade = (id: "yks-2027-tyt" | "yks-2027-ayt", units: BiologyUnit[]): BiologyGrade => ({
  id,
  title: id === "yks-2027-tyt" ? "2027 YKS · TYT Biyoloji" : "2027 YKS · AYT Biyoloji",
  levelLabel: id === "yks-2027-tyt" ? "2027 YKS · TYT" : "2027 YKS · AYT",
  exam: id === "yks-2027-tyt" ? "TYT" : "AYT",
  description: id === "yks-2027-tyt"
    ? "2027 sınav kapsamındaki temel biyoloji, hücre, sınıflandırma, bölünme, kalıtım ve ekoloji başlıkları."
    : "2027 sınav kapsamındaki insan fizyolojisi, genetik bilgi, enerji dönüşümleri, bitki biyolojisi ve ekoloji başlıkları.",
  sourceUrl: yks2027,
  units
});



export const biologyGrades: BiologyGrade[] = [
  grade9, grade10, grade11, grade12,
  examGrade("yks-2027-tyt", legacyTytUnits),
  examGrade("yks-2027-ayt", legacyAytUnits)
];

export function getBiologyTopic(gradeId: string, unitSlug: string, topicSlug: string) {
  const grade = biologyGrades.find((item) => item.id === gradeId);
  const unit = grade?.units.find((item) => item.slug === unitSlug);
  const topicItem = unit?.topics.find((item) => item.slug === topicSlug);
  return grade && unit && topicItem ? { grade, unit, topic: topicItem } : null;
}
