export type MovementGuideEntry = {
  category: "western" | "turkish";
  period: string;
  birthplace: string;
  summary: string;
  features: string[];
  representatives: string[];
  turkishContext?: string;
  examNote?: string;
};

export const MOVEMENT_GUIDE: Record<string, MovementGuideEntry> = {
  klasisizm: {
    category: "western",
    period: "17. yüzyıl",
    birthplace: "Fransa",
    summary: "Akıl, sağduyu, ölçü ve kuralları merkeze alır; Eski Yunan ve Latin edebiyatını örnek kabul eder.",
    features: ["Akıl ve sağduyu ön plandadır.", "Denge, ölçü ve biçim kusursuzluğu önemlidir.", "Tiyatroda üç birlik kuralı (yer, zaman, olay) benimsenir.", "İnsan doğasının değişmeyen yönleri ve tipler işlenir."],
    representatives: ["Molière", "Racine", "Corneille", "Boileau"],
    turkishContext: "Türk edebiyatında romantizm ve realizm kadar belirgin, geniş bir klasisizm çizgisi görülmez. Akımı değerlendirirken Fransız klasisizminin kurallı sanat anlayışını esas al."
  },
  romantizm: {
    category: "western",
    period: "18. yüzyıl sonu – 19. yüzyıl",
    birthplace: "Avrupa",
    summary: "Klasisizmin katı kurallarına tepki olarak gelişir; duygu, hayal, özgürlük ve bireyselliği öne çıkarır.",
    features: ["Duygu, coşku ve hayal gücü önemlidir.", "Doğa, tarih, millî kültür ve özgürlük temaları işlenir.", "İyi-kötü çatışması ve zıt karakterler görülebilir.", "Tiyatroda dram türü bu anlayışla gelişir."],
    representatives: ["Victor Hugo", "Lamartine", "Goethe", "Schiller", "Puşkin"],
    turkishContext: "Türk edebiyatında Namık Kemal, Ahmet Mithat Efendi ve Abdülhak Hamit Tarhan romantizm etkisiyle anılan başlıca isimlerdir."
  },
  realizm: {
    category: "western",
    period: "19. yüzyılın ikinci yarısı",
    birthplace: "Fransa",
    summary: "Romantizmin aşırı duygu ve idealize edilmiş anlatımına tepki gösterir; gözleme dayalı gerçekçi insan ve toplum tasvirini amaçlar.",
    features: ["Gözlem ve ayrıntılı çevre betimlemesi önemlidir.", "Yazar genellikle kişiliğini geri planda tutar.", "Sıradan insanlar ve günlük yaşam da konu edilir.", "Roman türü önemli bir gelişme gösterir."],
    representatives: ["Balzac", "Stendhal", "Flaubert", "Tolstoy", "Dostoyevski"],
    turkishContext: "MEB ders materyalinde Sami Paşazade Sezai, Recaizade Mahmut Ekrem, Halit Ziya Uşaklıgil, Mehmet Rauf, Refik Halit Karay ve Yakup Kadri Karaosmanoğlu realizm etkisiyle ilişkilendirilir."
  },
  naturalizm: {
    category: "western",
    period: "19. yüzyılın sonları",
    birthplace: "Fransa",
    summary: "Realizmin gözlem anlayışını deneyci ve determinist bir yaklaşımla ileri taşır; kalıtım ve çevrenin insan üzerindeki etkisini inceler.",
    features: ["Deney, gözlem ve nedensellik vurgulanır.", "Kalıtım ve sosyal çevre insan davranışlarında belirleyici kabul edilir.", "Toplumun farklı ve çoğu zaman sorunlu kesimleri ele alınır.", "Émile Zola akımın en tanınan kuramcı ve temsilcilerindendir."],
    representatives: ["Émile Zola", "Goncourt Kardeşler", "Alphonse Daudet"],
    turkishContext: "Hüseyin Rahmi Gürpınar'ın eserlerinde realist ve natüralist yöntemlerin etkisi görülür. TDV İslâm Ansiklopedisi, onun edebî görüşleri bakımından tam anlamıyla natüralist sayılamayacağını özellikle belirtir.",
    examNote: "Hüseyin Rahmi'yi tek kelimeyle 'natüralist' diye etiketlemek yerine realist ve natüralist etkileri birlikte anmak daha isabetlidir."
  },
  parnasizm: {
    category: "western",
    period: "19. yüzyılın ikinci yarısı",
    birthplace: "Fransa",
    summary: "Romantik şiirin yoğun duygusuna karşı biçim kusursuzluğu, ölçü, uyak ve nesnel betimlemeyi öne çıkaran şiir akımıdır.",
    features: ["Şiirde biçim ve teknik titizlik önemlidir.", "Dış dünya nesnel ve ayrıntılı biçimde betimlenir.", "Sanat için sanat anlayışı belirgindir.", "Tarih ve mitoloji sık kullanılan konulardandır."],
    representatives: ["Théophile Gautier", "Leconte de Lisle", "Banville", "José-Maria de Heredia"],
    turkishContext: "MEB materyaline göre Cenap Şahabettin akımı Türk edebiyatına tanıtmıştır; Tevfik Fikret ve Yahya Kemal'in şiirlerinde de parnasizm etkileri görülür."
  },
  sembolizm: {
    category: "western",
    period: "19. yüzyılın ikinci yarısı",
    birthplace: "Fransa",
    summary: "Duygu ve düşünceleri doğrudan söylemek yerine semboller, çağrışımlar ve müzikalite yoluyla sezdirmeyi amaçlar.",
    features: ["Anlam çoğu zaman açıkça verilmez, sezdirilir.", "Şiirde ahenk ve müzikalite önemlidir.", "Dış dünya şairin öznel izlenimleriyle aktarılır.", "Hayal, duygu ve çağrışım öne çıkar."],
    representatives: ["Baudelaire", "Verlaine", "Mallarmé", "Paul Valéry", "Edgar Allan Poe"],
    turkishContext: "Türk şiirinde Cenap Şahabettin ve Ahmet Haşim öne çıkar. MEB materyali Cahit Sıtkı Tarancı, Ahmet Hamdi Tanpınar ve Ahmet Muhip Dıranas'ta da sembolizmin etkilerinden söz eder."
  },
  empresyonizm: {
    category: "western",
    period: "19. yüzyılın ikinci yarısı",
    birthplace: "Fransa",
    summary: "Dış dünyayı olduğu gibi değil, sanatçının o anda edindiği kişisel izlenim ve duyumlar üzerinden yansıtır; önce resimde belirginleşmiştir.",
    features: ["Anlık izlenim ve duyumlar merkezdedir.", "Öznel algı ve kişisel bakış önemlidir.", "Işık, renk ve atmosfer gibi duyusal ayrıntılar öne çıkar.", "Edebiyatta da izlenimci anlatım ve betimlemeler görülebilir."],
    representatives: ["Claude Monet", "Auguste Renoir", "Edgar Degas"],
    turkishContext: "Empresyonizm öncelikle resim alanında belirginleşmiştir. Edebiyatta bir yazarı yalnızca bu akıma bağlamak yerine eserdeki izlenimci anlatım özelliklerine bakılmalıdır."
  },
  surrealizm: {
    category: "western",
    period: "1924 sonrası",
    birthplace: "Fransa",
    summary: "Gerçeküstücülük, bilinçaltını, rüyaları ve mantık denetimi dışındaki çağrışımları sanatın kaynağı olarak görür.",
    features: ["Bilinçaltı ve rüya dünyası önemlidir.", "Otomatik yazı gibi yöntemlerden yararlanılır.", "Alışılmış mantık ve neden-sonuç düzeni kırılabilir.", "Serbest çağrışım ve şaşırtıcı imgeler kullanılır."],
    representatives: ["André Breton", "Paul Éluard", "Louis Aragon", "Philippe Soupault"],
    turkishContext: "Türk edebiyatında tek ve tartışmasız bir sürrealist temsilci listesi vermek yanıltıcı olabilir; şairlerin eserlerindeki gerçeküstü imgeler ve teknikler üzerinden değerlendirme yapılmalıdır."
  },
  egzistansiyalizm: {
    category: "western",
    period: "20. yüzyıl",
    birthplace: "Avrupa; özellikle Fransa'da etkili",
    summary: "Varoluşçuluk, insanın özgürlüğünü, seçimlerini, sorumluluğunu, kaygısını ve kendi varlığını anlamlandırma çabasını merkeze alır.",
    features: ["Bireyin özgürlüğü ve seçimi vurgulanır.", "İnsan, seçimlerinin sorumluluğunu taşır.", "Yabancılaşma, kaygı ve ölüm gibi temalar işlenebilir.", "Felsefi düşünce ile edebiyat arasında güçlü bağ vardır."],
    representatives: ["Jean-Paul Sartre", "Simone de Beauvoir", "Albert Camus"],
    turkishContext: "Bu başlık yalnızca bir edebî teknik değil, felsefi bir düşünce çizgisidir. Sanatçıların bu düşünceyle ilişkileri eser ve dönem temelinde ele alınmalıdır.",
    examNote: "Varoluşçuluk felsefi kökeni olan bir düşünce akımıdır; edebiyattaki yansımalarını felsefi çerçeveden ayırmadan değerlendirme."
  },
  dadaizm: {
    category: "western",
    period: "1916",
    birthplace: "Zürih",
    summary: "I. Dünya Savaşı'nın yıkımına ve geleneksel sanatın kalıplarına tepki olarak ortaya çıkan deneysel harekettir.",
    features: ["Geleneksel sanat kuralları sorgulanır.", "Rastlantı, kolaj ve deneysel anlatım kullanılabilir.", "Alışılmış anlam ve mantık düzeniyle oynanır.", "Savaş ve yerleşik değerlere karşı protest tavır taşır."],
    representatives: ["Tristan Tzara", "Hugo Ball", "Hans Arp", "Richard Huelsenbeck"],
    turkishContext: "Türk edebiyatında Dadaizme bağlı, geniş ve örgütlü bir topluluk oluşmamıştır; akımın temel tavrını ve dünya edebiyatındaki yerini bilmek daha önemlidir."
  },
  futurizm: {
    category: "western",
    period: "1909 sonrası",
    birthplace: "İtalya",
    summary: "Gelecekçilik; hız, makine, teknoloji, dinamizm ve modern kent yaşamını yüceltir, geçmişin sanat kalıplarına karşı çıkar.",
    features: ["Hız, makine ve hareket övülür.", "Gelenek ve geçmişe karşı çıkılır.", "Dinamik kent yaşamı ve teknoloji işlenir.", "Dil ve sözdiziminde deneysel kırılmalar görülebilir."],
    representatives: ["Filippo Tommaso Marinetti", "Vladimir Mayakovski", "Velimir Hlebnikov"],
    turkishContext: "Türk edebiyatında fütürizmin doğrudan bağlı olduğu belirgin bir topluluk yoktur. Akımın 1909 tarihli bildirisi ve hız-makine vurgusu ayırt edici noktalardır."
  },
  "bes-hececiler": {
    category: "turkish",
    period: "1910'lar – 1920'ler",
    birthplace: "Türk edebiyatı",
    summary: "Hece ölçüsünü kullanan, sade söyleyişe ve Anadolu, yurt, doğa ve günlük yaşama yönelen beş şairin oluşturduğu topluluktur.",
    features: ["Hece ölçüsü temel şiir ölçüsüdür.", "Anadolu, memleket, doğa ve yurt sevgisi işlenir.", "Sade Türkçe ve konuşma diline yakın söyleyiş aranır.", "Millî Edebiyat şiiriyle güçlü bağ taşır."],
    representatives: ["Faruk Nafiz Çamlıbel", "Halit Fahri Ozansoy", "Orhan Seyfi Orhon", "Yusuf Ziya Ortaç", "Enis Behiç Koryürek"],
    turkishContext: "Beş Hececiler bir Batı edebî akımından çok, Türk şiirinde hece ölçüsü çevresinde birleşen bir şairler topluluğudur."
  },
  "yedi-mesale": {
    category: "turkish",
    period: "1928–1933",
    birthplace: "Türk edebiyatı",
    summary: "1928'de Yedi Meşale kitabı ve Meşale dergisi çevresinde toplanan altı şair ve bir öykü yazarından oluşur.",
    features: ["Temel ilkeleri samimilik, canlılık ve daima yeniliktir.", "Beş Hececiler'in şiir anlayışına tepki gösterirler.", "Taklitten kaçınma ve özgün söyleyiş arayışı öne çıkar.", "Şiirin yanında öykü gibi türlerde de ürün verilmiştir."],
    representatives: ["Ziya Osman Saba", "Yaşar Nabi Nayır", "Sabri Esat Siyavuşgil", "Cevdet Kudret Solok", "Vasfi Mahir Kocatürk", "Muammer Lütfi Bahşi", "Kenan Hulusi Koray"],
    turkishContext: "Yedi Meşaleciler, hece ölçüsünü ortak ve zorunlu ilkeleri olarak tanımlayan bir topluluk değildir. Altı şairin yanında topluluğun öykü yazarı Kenan Hulusi Koray'dır.",
    examNote: "Beş Hececiler ile karıştırma: Yedi Meşaleciler'in belirgin sloganı 'samimilik, canlılık ve daima yenilik'tir."
  },
  garip: {
    category: "turkish",
    period: "1941",
    birthplace: "Türk edebiyatı",
    summary: "Orhan Veli, Melih Cevdet Anday ve Oktay Rifat'ın Garip kitabıyla belirginleşen şiir hareketidir.",
    features: ["Ölçü ve uyağın şiir için zorunlu olduğu anlayışına karşı çıkar.", "Gündelik konuşma dili ve sıradan insanın yaşamı şiire girer.", "Şairanelik ve kalıplaşmış söyleyişler sorgulanır.", "Şiirde yalınlık ve beklenmedik mizah öne çıkabilir."],
    representatives: ["Orhan Veli Kanık", "Melih Cevdet Anday", "Oktay Rifat"],
    turkishContext: "Garip, Cumhuriyet dönemi Türk şiirinde yeni bir şiir anlayışı ortaya koyan harekettir."
  },
  "ikinci-yeni": {
    category: "turkish",
    period: "1950'ler – 1960'ların ortası",
    birthplace: "Türk edebiyatı",
    summary: "Garip şiirinden farklı olarak yoğun imge, çağrışım, alışılmamış bağdaştırmalar ve dilde özgün kullanımları öne çıkaran şiir hareketidir.",
    features: ["İmge ve çağrışım yoğunluğu yüksektir.", "Anlam açık ve tek katmanlı olmak zorunda değildir.", "Sözdizimi ve kelimeler alışılmadık biçimlerde kullanılabilir.", "Başlangıçta önceden kurulmuş, kuralları belirlenmiş bir dernek veya topluluk değildir."],
    representatives: ["Cemal Süreya", "Edip Cansever", "Turgut Uyar", "Ece Ayhan", "İlhan Berk", "Ülkü Tamer", "Sezai Karakoç"],
    turkishContext: "İkinci Yeni, tek bir bildirisi ve üyelik yapısı olan örgütlü topluluk değil; benzer şiir özelliklerinin zamanla adlandırılmasıyla belirginleşen bir harekettir.",
    examNote: "Garip ile karşılaştır: Garip yalın ve gündelik söyleyişe yönelirken İkinci Yeni imge, çağrışım ve anlam katmanlarını yoğunlaştırır."
  },
  "toplumcu-gercekcilik": {
    category: "turkish",
    period: "1930'lardan itibaren",
    birthplace: "Türk edebiyatı",
    summary: "Toplumsal eşitsizlik, emek, yoksulluk, özgürlük ve halkın yaşamı gibi meseleleri gerçekçi bir bakışla ele alan edebî anlayıştır.",
    features: ["Toplumsal sorunlar ve sınıfsal eşitsizlikler işlenir.", "Emekçi, köylü ve kent yoksulları gibi kesimlere yer verilir.", "Edebiyatın toplumsal yönü ve tanıklık işlevi belirgindir.", "Şiirde serbest nazım; romanda güçlü toplumsal gözlem görülebilir."],
    representatives: ["Nâzım Hikmet", "Sabahattin Ali", "Orhan Kemal", "Yaşar Kemal"],
    turkishContext: "Türk edebiyatında özellikle şiir, roman ve öyküde etkili olmuştur. Sanatçıların yöntem ve dünya görüşleri birbirinin aynısı değildir."
  }
};
