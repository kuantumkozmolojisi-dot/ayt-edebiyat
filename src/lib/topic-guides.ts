export type TopicGuideSection = {
  heading: string;
  body: string;
  bullets?: string[];
};

export type TopicGuide = {
  intro: string;
  sections: TopicGuideSection[];
  keyPoints: string[];
  commonMixups: { label: string; detail: string }[];
  examFocus: string;
  sources: { label: string; url: string }[];
};

const guides: Record<string, TopicGuide> = {
  "islamiyet-oncesi-turk-edebiyati": {
    intro: "İslamiyet öncesi Türk edebiyatını anlamanın en kolay yolu, ürünleri sözlü kültür ve yazılı belgeler olarak iki ayrı çizgide incelemektir. Sözlü gelenek gündelik hayatı, töreyi, doğayı ve kahramanlığı; yazılı belgeler ise devlet yönetimini, bağımsızlık düşüncesini ve tarih bilincini yansıtır.",
    sections: [
      {
        heading: "1. Sözlü dönem: şiir, töre ve anlatı",
        body: "Yazının yaygınlaşmadığı dönemlerde şiir ve anlatılar sözlü yolla kuşaktan kuşağa aktarılmıştır. Şölen, sığır ve yuğ gibi törenler şiirin söylendiği başlıca ortamlar olarak öğretilir. Şiirlerde kopuz eşliği, hece ölçüsü, dörtlük ve yarım uyak öne çıkar; ancak sözlü ürünlerin tamamı için değişmez bir kalıp varmış gibi düşünülmemelidir.",
        bullets: [
          "Koşuk: Şölenlerde söylenen, çoğunlukla doğa, aşk ve yiğitlik konulu şiir.",
          "Sagu: Yuğ törenlerinde ölen kişinin ardından söylenen ağıt.",
          "Sav: Atasözü niteliği taşıyan, kısa ve özlü söz.",
          "Destan: Bir topluluğun hafızasında yer eden savaş, göç, felaket ve kahramanlıkları olağanüstü unsurlarla anlatan uzun anlatı."
        ]
      },
      {
        heading: "2. Destan geleneği ve örnekler",
        body: "Türk destanları, farklı dönem ve topluluklara bağlanan anlatı çevreleri içinde değerlendirilir. Okul kaynaklarında kullanılan eşleştirmeler, destanların tarihî olarak tek bir tarihte yazıya geçirildiği anlamına gelmez; bunlar sözlü gelenekte uzun süre yaşayan anlatılardır.",
        bullets: [
          "Sakalar: Alp Er Tunga ve Şu destanları.",
          "Hunlar: Oğuz Kağan Destanı.",
          "Göktürkler: Bozkurt ve Ergenekon anlatıları.",
          "Uygurlar: Türeyiş ve Göç destanları."
        ]
      },
      {
        heading: "3. Yazılı dönem: Orhun Yazıtları",
        body: "Kül Tigin, Bilge Kağan ve Tonyukuk yazıtları, Eski Türkçe ve Göktürk harfli yazılı kültürün en önemli anıtları arasındadır. Metinlerde hükümdarlık, halkın birliği, devletin güçlenmesi, Çin ile ilişkiler ve bağımsız yaşama düşüncesi ele alınır. Anlatımın hitabet gücü yüksektir; söylev niteliği taşıyan bölümler tarihî bilgiyle öğüt ve eleştiriyi bir araya getirir.",
        bullets: [
          "Kül Tigin yazıtı 732, Bilge Kağan yazıtı 735 yılında dikilmiştir.",
          "Tonyukuk yazıtı da aynı tarihî çevreye aittir; dikiliş tarihi kesin bir gün olarak verilmemelidir.",
          "Yazıtlar 1893'te Vilhelm Thomsen tarafından çözümlenmiştir.",
          "Yazıtlarda Türkçe metinlerin yanında Çince bölümler de bulunur."
        ]
      }
    ],
    keyPoints: [
      "Koşuk–sagu–sav eşleştirmesini ve söylendikleri ortamları öğren.",
      "Destanları okul kaynaklarında verilen topluluk eşleştirmeleriyle birlikte tekrar et.",
      "Kül Tigin 732, Bilge Kağan 735; Thomsen 1893."
    ],
    commonMixups: [
      { label: "Sav / Sagu", detail: "Sav atasözü niteliğinde özlü sözdür; sagu ölüm ve yas çevresinde söylenen ağıttır." },
      { label: "Koşuk / Destan", detail: "Koşuk lirik ya da yiğitlik konulu şiir ürünüdür; destan uzun, olay merkezli kahramanlık anlatısıdır." },
      { label: "Yazıtların tarihi", detail: "732 ve 735 tarihleri Kül Tigin ve Bilge Kağan yazıtları içindir. Tonyukuk yazıtını aynı kesin tarihlerden biriyle eşitleme." }
    ],
    examFocus: "Sorularda ürünün söylendiği tören, türün işlevi, destan-topluluk eşleştirmesi ve yazıtların tarihleri birlikte yoklanabilir.",
    sources: [
      { label: "Orhon Yazıtları – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/orhon-yazitlari" },
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" }
    ]
  },
  "gecis-donemi-eserleri": {
    intro: "Geçiş Dönemi, Türklerin İslamiyet'i kabul etmesinden sonra eski sözlü ve yazılı gelenekle yeni dinî, ahlaki ve kültürel çevrenin yan yana görüldüğü oluşum evresidir. Karahanlı Türkçesiyle verilen eserler, Türkçenin yeni kavramları anlatabilecek gücünü ve eski şiir geleneğinin dönüşümünü gösterir.",
    sections: [
      {
        heading: "1. Dönemin ortak özellikleri",
        body: "İslamî kavramlar, ahlak, devlet yönetimi, dil ve tasavvuf başlıca temalardır. Eserlerde Arapça ve Farsça kültür çevresinin etkisi görülürken Türkçe temel anlatım dili olmayı sürdürür. Dört temel eser farklı tür ve amaçlara sahiptir; hepsini yalnızca aynı türde dinî kitaplar olarak sınıflandırmak yanlıştır.",
        bullets: [
          "Kutadgu Bilig siyasetname ve nasihat geleneği içinde devlet, toplum ve mutluluk düşüncesini işler.",
          "Dîvânü Lugāti't-Türk sözlük olmanın yanında dil, kültür, coğrafya ve halk edebiyatı malzemesi sunar.",
          "Atabetü'l-Hakayık ahlak ve erdem merkezli öğretici bir eserdir.",
          "Dîvân-ı Hikmet, Ahmed Yesevî geleneğine bağlanan dinî-tasavvufî şiirleri bir araya getirir."
        ]
      },
      {
        heading: "2. Dört temel eseri birbirinden ayır",
        body: "Sorularda yazar, eser, dil, ölçü ve amaç eşleştirmesi önemlidir. En güvenilir yöntem, her eseri tek bir anahtar özellikle birlikte hatırlamaktır.",
        bullets: [
          "Kutadgu Bilig – Yusuf Has Hacib: 1069–1070'te tamamlanıp Karahanlı hükümdarına sunulmuştur. Aruzla ve mesnevi biçiminde yazılmıştır; adalet, saadet, akıl ve kanaat gibi kavramları sembolik kişiler üzerinden işler.",
          "Dîvânü Lugāti't-Türk – Kaşgarlı Mahmud: 1072–1074 arasında hazırlanmıştır. Araplara Türkçe öğretmek ve Türkçenin zenginliğini göstermek amacıyla Arapça açıklamalı bir sözlük olarak düzenlenmiştir; Türk dünyasına ait harita ve sözlü kültür örnekleri içerir.",
          "Atabetü'l-Hakayık – Edib Ahmed Yükneki: Bilgi, cömertlik, doğruluk ve alçak gönüllülük gibi ahlaki konuları öğütleyici bir dille ele alır.",
          "Dîvân-ı Hikmet – Ahmed Yesevî geleneği: Hikmet adı verilen tasavvufî manzumeleri içerir. Nüshalar arasında dil ve içerik farklılıkları vardır; mecmualar zamanla Yesevî dervişlerinin şiirleriyle de genişlemiştir."
        ]
      },
      {
        heading: "3. Ölçü, biçim ve dil",
        body: "Geçiş Dönemi tek bir vezinle açıklanamaz. Eski Türk şiirinden gelen hece ölçüsü ile İslamî edebiyatın aruz ölçüsü yan yana kullanılmıştır. Kutadgu Bilig'de aruz ve mesnevi, Dîvân-ı Hikmet geleneğinde ise heceyle söylenen dörtlükler belirgindir. Dîvânü Lugāti't-Türk'ün türü şiir kitabı değil, sözlüksel ve ansiklopedik yönleri bulunan bir sözlüktür.",
        bullets: [
          "Kutadgu Bilig'in dört sembolik kişisi: Kün Togdı (adalet), Ay Toldı (devlet/saadet), Ögdülmiş (akıl), Odgurmış (akıbet/kanaat).",
          "Dîvânü Lugāti't-Türk'te atasözleri, şiir parçaları ve Türk boylarının dil özellikleri yer alır.",
          "Dîvân-ı Hikmet'in bugünkü nüshaları farklı dönemlerde istinsah ve tertip edildiğinden bütün metinleri doğrudan Ahmed Yesevî'nin kaleminden çıkmış kabul edilmemelidir."
        ]
      }
    ],
    keyPoints: [
      "Kutadgu Bilig = Yusuf Has Hacib; Dîvânü Lugāti't-Türk = Kaşgarlı Mahmud.",
      "Dîvânü Lugāti't-Türk Arapça açıklamalı Türkçe sözlüktür; harita ve halk kültürü bilgileri içerir.",
      "Dîvân-ı Hikmet, tek yazarlı ve değişmeden günümüze ulaşmış bir kitap gibi anlatılmamalıdır."
    ],
    commonMixups: [
      { label: "Kutadgu Bilig / Dîvânü Lugāti't-Türk", detail: "Kutadgu Bilig devlet ve toplum düzenini işleyen manzum bir eserdir; Dîvânü Lugāti't-Türk sözlüktür." },
      { label: "Aruz / Hece", detail: "Kutadgu Bilig aruzla yazılmıştır. Dîvân-ı Hikmet geleneğinde hece ölçülü hikmetler yaygındır." },
      { label: "Dîvânü Lugāti't-Türk'ün dili", detail: "Madde başları Türkçe, açıklamalar Arapçadır; eser Araplara Türkçe öğretme amacı taşır." }
    ],
    examFocus: "Yazar-eser, eserin amacı, yazıldığı dil, nazım biçimi ve ölçü sorularını birlikte çözebilecek şekilde dört eseri karşılaştır.",
    sources: [
      { label: "Kutadgu Bilig – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/kutadgu-bilig" },
      { label: "Dîvânü Lugāti't-Türk – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/divanu-lugatit-turk" },
      { label: "Dîvân-ı Hikmet – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/divan-i-hikmet" }
    ]
  },
  "halk-edebiyati": {
    intro: "Halk edebiyatı, tek bir şiir biçiminden oluşmaz. Anonim halk edebiyatı, âşık edebiyatı ve tekke-tasavvuf edebiyatı farklı üretim çevrelerine ve amaçlara sahip üç ana kol olarak incelenir. Sade söyleyiş ve sözlü aktarım önemli ortak özelliklerdir; fakat her kolun sanatçı tipi, nazım biçimi ve konu dünyası ayrıdır.",
    sections: [
      {
        heading: "1. Anonim halk edebiyatı",
        body: "Söyleyeni unutularak toplumun ortak hafızasına karışan ürünler bu alanda değerlendirilir. Ürünler sözlü aktarım sırasında değişebilir; yörelere göre farklı ezgi ve söz varyantları oluşabilir.",
        bullets: [
          "Mani: Genellikle dört dizeden ve yedili hece ölçüsünden oluşur; yaygın uyak şeması aaxa'dır. İlk iki dize çoğu zaman hazırlık işlevi görür.",
          "Türkü: Ezgiyle söylenir; bent ve kavuştak yapısı görülebilir. Konu ve ölçü bakımından çeşitlidir.",
          "Ninni: Çocuğu uyutma amacıyla söylenen ezgili ürün.",
          "Ağıt: Ölüm, ayrılık veya büyük felaketler karşısında duyulan acıyı dile getirir.",
          "Bilmece, tekerleme ve atasözü de anonim sözlü ürünler arasındadır."
        ]
      },
      {
        heading: "2. Âşık tarzı halk edebiyatı",
        body: "Âşıklar, saz eşliğinde ya da sözlü şiir geleneği içinde kendi şiirlerini söyleyen sanatçılardır. Mahlas kullanımı, doğaçlama söyleyiş ve usta-çırak ilişkisi geleneğin belirgin unsurlarıdır.",
        bullets: [
          "Koşma: Aşk, doğa, yiğitlik ve toplumsal eleştiri gibi konular; çoğunlukla 11'li hece ölçüsü.",
          "Semai: Genellikle 8'li hece ölçüsü; ezgi ve söyleyiş bakımından koşmadan ayrılır.",
          "Varsağı: Çoğunlukla 8'li hece; 'bre, hey, be hey' gibi ünlemler ve yiğitçe söyleyişle tanınır.",
          "Destan: Dörtlüklerle kurulan, uzun ve olay anlatan âşık şiiri.",
          "Karacaoğlan, Dadaloğlu, Köroğlu ve Âşık Veysel bu geleneğin öne çıkan isimleridir."
        ]
      },
      {
        heading: "3. Tekke ve tasavvuf edebiyatı",
        body: "Dinî-tasavvufî düşünceyi öğretmek, sevdirmek ve insanı ahlaki olgunluğa yöneltmek amacı taşır. Halkın anlayabileceği söyleyişle kurulmuş örnekler yanında aruzla yazılmış ürünler de vardır.",
        bullets: [
          "İlahi: Allah sevgisi ve dinî duyguları işler; Yunus Emre önemli temsilcisidir.",
          "Nefes: Bektaşi-Alevi geleneğinde tasavvufî düşünceyi dile getirir.",
          "Nutuk: Tarikatın yol ve ilkelerini öğretici biçimde anlatır.",
          "Şathiye: Tasavvufî düşünceleri ilk bakışta alaycı veya şaşırtıcı görünen bir söyleyişle aktarabilir.",
          "Yunus Emre, Hacı Bayram Veli, Kaygusuz Abdal ve Pir Sultan Abdal önemli isimlerdir."
        ]
      },
      {
        heading: "4. Dede Korkut ve anlatı geleneği",
        body: "Dede Korkut Kitabı, Oğuzların destanî hayatını anlatan on iki hikâyeden oluşur. Sözlü gelenekte yaşayan anlatıların yazıya geçirilmiş biçimi olarak değerlendirilir; nazım ve nesir parçaları bir aradadır. Bu yönüyle yalnızca anonim mani veya âşık şiiri başlığında düşünülmemelidir.",
        bullets: [
          "Dresden ve Vatikan nüshaları bilinen iki temel yazma nüshadır.",
          "Oğuz beyleri, aile ve toplum düzeni, yiğitlik, töre ve konukseverlik anlatıların önemli konularıdır."
        ]
      }
    ],
    keyPoints: [
      "Anonim = söyleyeni belli değil; âşık tarzı = saz şairi; tekke = tasavvufî amaç.",
      "Koşma çoğunlukla 11'li, semai ve varsağı çoğunlukla 8'li heceyle söylenir.",
      "Dede Korkut Kitabı nazım-nesir karışık, Oğuz anlatıları içeren on iki hikâyelik eserdir."
    ],
    commonMixups: [
      { label: "Mani / Koşma", detail: "Mani anonim gelenekte çoğunlukla 7'li heceyle kurulan kısa dörtlüktür; koşma âşık şiirinde çoğunlukla 11'li heceyle yazılır." },
      { label: "Semai / Varsağı", detail: "İkisi de çoğunlukla 8'li heceyle söylenir; varsağıda yiğitçe söyleyiş ve ünlemler ayırt edici olabilir." },
      { label: "İlahi / Nefes", detail: "İlahi genel tasavvuf şiiri türüdür; nefes özellikle Bektaşi-Alevi şiir geleneğiyle ilişkilidir." }
    ],
    examFocus: "Bir şiirin ölçüsü, nazım birimi, ezgisi, söyleyeni ve konusu birlikte verilerek hangi halk edebiyatı koluna ait olduğu sorulabilir.",
    sources: [
      { label: "Halk Edebiyatı – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/halk-edebiyati" },
      { label: "Dede Korkut – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/dede-korkut" }
    ]
  },
  "divan-edebiyati": {
    intro: "Divan edebiyatı, İslamî edebiyat geleneği içinde Arap ve özellikle Fars şiirinden etkilenerek gelişen klasik Türk edebiyatıdır. Aruz ölçüsü, beyit düzeni, mazmunlar ve güçlü söz sanatları belirgindir. Bununla birlikte yüzyıllar boyunca değişen üslup ve sanatçı çevreleri bulunduğu için tek tip bir şiir anlayışı olarak görülmemelidir.",
    sections: [
      {
        heading: "1. Dil, ölçü ve şiir dünyası",
        body: "Şiirlerde Osmanlı Türkçesi kullanılır; Arapça ve Farsça kelime ve tamlamalar özellikle sanatlı söyleyişte yoğundur. Temel nazım birimi beyittir ve aruz yaygın ölçüdür. Şairler ortak imgelerden, yani mazmunlardan yararlanır; gül-bülbül, sevgilinin yüzü, kaşı ve saçı gibi unsurlar gelenek içinde belirli çağrışımlar taşır.",
        bullets: [
          "Gazel çoğunlukla aşk, güzellik ve lirizm çevresinde gelişir.",
          "Kaside övgü amacıyla yazılabilir; dinî konulara ayrılan kaside türleri de vardır.",
          "Mesnevi, uzun olay ve düşünceleri anlatmaya uygun kafiye düzeni sağlar.",
          "Şairler şiirlerini çoğunlukla divan adı verilen eserlerde toplar."
        ]
      },
      {
        heading: "2. Yüzyıllara göre öne çıkan isimler",
        body: "Dönemleri ezberlerken yalnızca şairin yüzyılını değil, onu ayırt ettiren eser veya özelliği de eşleştir.",
        bullets: [
          "15. yüzyıl: Ahmet Paşa ve Necati Bey; klasik şiir dilinin gelişmesinde etkili isimler.",
          "16. yüzyıl: Fuzuli (Leyla vü Mecnun, Su Kasidesi) ve Baki (Kanuni Mersiyesi, gazeller).",
          "17. yüzyıl: Nef'i (kaside ve hiciv), Nabi (hikemî şiir).",
          "18. yüzyıl: Nedim (şarkı, mahallî söyleyiş, Lale Devri); Şeyh Galip (Hüsn ü Aşk, Sebk-i Hindî)."
        ]
      },
      {
        heading: "3. Nesir ve düşünce dünyası",
        body: "Divan edebiyatı yalnızca şiirden ibaret değildir. Tarih, tezkire, seyahatname, münşeat, siyasetname ve dinî eserler nesir alanında gelişmiştir. Nesirde süslü ve sanatlı anlatım örnekleri bulunmakla birlikte her metin aynı derecede ağır değildir; sade nesir örnekleri de vardır.",
        bullets: [
          "Tezkireler şairlerin hayatı ve eserleri hakkında bilgi verir.",
          "Seyahatnameler gezilen yerleri, insanları ve günlük hayatı anlatır.",
          "Münşeat, mektup ve resmî yazı örneklerini bir araya getirebilir."
        ]
      },
      {
        heading: "4. Üslup çizgileri",
        body: "Yüzyıllar içinde farklı eğilimler öne çıkar. Baki'de söyleyiş berraklığı ve ahenk, Nef'i'de güçlü kaside ve hiciv, Nabi'de düşünce ve öğüt, Nedim'de mahallî hayat ve şarkı, Şeyh Galip'te yoğun imge ve Sebk-i Hindî etkisi hatırlanabilir. Bunlar sanatçıların bütün eserlerini tek bir özellikte toplamaz; sınav için ayırt edici genel yönlerdir."
      }
    ],
    keyPoints: [
      "Aruz + beyit + mazmun, Divan şiirinin temel kavramlarıdır.",
      "Fuzuli: Leyla vü Mecnun ve Su Kasidesi; Baki: Kanuni Mersiyesi; Nef'i: kaside-hiciv.",
      "Nedim: şarkı ve Lale Devri; Şeyh Galip: Hüsn ü Aşk."
    ],
    commonMixups: [
      { label: "Gazel / Kaside", detail: "Gazel çoğunlukla lirik şiirdir; kaside genellikle övgü amacı taşır ve daha uzun bölümlü bir yapıya sahiptir." },
      { label: "Hikemî üslup / Sebk-i Hindî", detail: "Hikemî şiirde düşünce, öğüt ve özlü yargı; Sebk-i Hindî'de yoğun hayal, ince anlam ve uzak çağrışımlar belirgindir." },
      { label: "Divan / Divan edebiyatı", detail: "Divan, şairin şiirlerini topladığı kitap türüdür; Divan edebiyatı ise daha geniş bir tarihî edebiyat geleneğidir." }
    ],
    examFocus: "Şair-eser ve şair-üslup eşleştirmelerine ek olarak nazım şekli, nazım birimi, ölçü ve nesir türleri de çalışılmalıdır.",
    sources: [
      { label: "Divan Edebiyatı – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/divan-edebiyati" },
      { label: "Türk Dili ve Edebiyatı materyalleri – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" }
    ]
  },
  "divan-nazim-sekilleri": {
    intro: "Divan şiirindeki nazım şekillerini ayırırken önce nazım birimine bak: beyit mi, bent mi? Ardından kafiye düzenini, beyit veya dize sayısını ve şiirin işlevini kontrol et. Yalnızca konuya bakarak nazım şekli belirlemek çoğu zaman yeterli değildir.",
    sections: [
      {
        heading: "1. Beyit esaslı nazım şekilleri",
        body: "Beyit temelli şekillerde iki dizelik birimler kullanılır; ancak kafiye düzeni ve uzunlukları birbirinden farklıdır.",
        bullets: [
          "Gazel: Genellikle 5–15 beyit; ilk beyit kendi içinde kafiyeli, sonraki beyitlerin ikinci dizeleri ilk beyitle uyaklıdır (aa / ba / ca...). Aşk, güzellik ve lirizm sık görülür.",
          "Kaside: Genellikle daha uzun; kafiye düzeni gazelle aynıdır. Övgü, dinî konular veya önemli bir olay işlenebilir. Nesib/teşbib, girizgâh, medhiye, fahriye ve dua gibi bölümler bulunabilir; her kasidede bütün bölümlerin bulunması şart değildir.",
          "Mesnevi: Her beyit kendi içinde kafiyelidir (aa / bb / cc...). Uzun hikâye ve öğretici eserler için elverişlidir.",
          "Kıta: İlk beyitinin dizeleri genellikle kendi arasında kafiyeli değildir; düşünce, nükte ve tarih düşürme gibi amaçlarla kullanılabilir.",
          "Rubai: Dört dizelik, kendine özgü aruz kalıpları bulunan şekildir.",
          "Tuyuğ: Dört dizelik, Türk edebiyatında gelişmiş; çoğu örneğinde cinaslı uyak görülebilen şekildir."
        ]
      },
      {
        heading: "2. Bent esaslı nazım şekilleri",
        body: "Bent, birden çok dizeden oluşan şiir birimidir. Bent sayısı ve dize sayısı şeklin adını belirlemede yardımcıdır.",
        bullets: [
          "Murabba: Dörder dizelik bentlerden oluşur.",
          "Muhammes: Beş dizelik bentlerle kurulur.",
          "Müseddes: Altı dizelik bentlerden oluşur.",
          "Şarkı: Türk edebiyatında gelişmiş, bestelenmeye elverişli; nakaratlı yapısı belirgin olabilen bentli şekildir. Nedim önemli temsilcisidir.",
          "Terkibibent: Bentleri birbirine bağlayan vasıta beyti değişir.",
          "Terciibent: Bentleri birbirine bağlayan vasıta beyti tekrar eder."
        ]
      },
      {
        heading: "3. Kafiye düzeniyle hızlı ayırt etme",
        body: "Kafiye şemasını ezberlemek tek başına yeterli değildir; nazım birimi ve biçim özellikleriyle birlikte değerlendirilmelidir.",
        bullets: [
          "Gazel ve kaside: aa / ba / ca / da...",
          "Mesnevi: aa / bb / cc...",
          "Terkibibent ve terciibent: bent + vasıta beyti mantığı; fark vasıta beytinin değişip değişmemesidir.",
          "Rubai ve tuyuğ: dörtlük esaslıdır; ölçü ve tarihî gelenek yönünden ayrılır."
        ]
      }
    ],
    keyPoints: [
      "Gazel-kaside aynı temel kafiye düzenini kullanır; amaç ve uzunlukları farklıdır.",
      "Mesnevide her beyit kendi içinde kafiyelidir: aa, bb, cc.",
      "Terkibibentte vasıta beyti değişir; terciibentte tekrar eder."
    ],
    commonMixups: [
      { label: "Gazel / Mesnevi", detail: "Gazel aa-ba-ca düzenindedir; mesnevi aa-bb-cc düzeniyle uzun anlatıya imkân verir." },
      { label: "Rubai / Tuyuğ", detail: "İkisi de dört dizedir; rubai İran kaynaklıdır ve özel aruz kalıplarıyla tanınır, tuyuğ Türk edebiyatında gelişmiştir." },
      { label: "Terkibibent / Terciibent", detail: "Bağlayıcı vasıta beytinin değişmesi terkibibent, aynı kalması terciibent için ayırt edici özelliktir." }
    ],
    examFocus: "Önce nazım birimini, sonra kafiye şemasını, ardından bent/beyit sayısını incele. Kasidenin bölümlerinin her örnekte aynı sırada ve eksiksiz bulunacağını varsayma.",
    sources: [
      { label: "Divan Edebiyatı – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/divan-edebiyati" },
      { label: "Türk Dili ve Edebiyatı materyalleri – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" }
    ]
  },
  "tanzimat-1-donem": {
    intro: "Tanzimat I. Dönemi, Türk edebiyatında gazete, çeviri, tiyatro, makale, roman ve hikâye gibi yeni türlerin görünürlük kazandığı yenileşme sürecinin ilk evresidir. 1860–1876 tarihleri okul kaynaklarında kullanılan dönemlendirmedir; edebî değişim bu tarihlerden önce başlamış, sonraki yıllarda da sürmüştür.",
    sections: [
      {
        heading: "1. Tarihî ortam ve yeni edebiyat",
        body: "1839 Tanzimat Fermanı ve 1856 Islahat Fermanı sonrasında hızlanan yenileşme, eğitimden basına ve edebiyata kadar uzanır. Gazete, yeni düşüncelerin yayılmasında ve edebî türlerin tanıtılmasında önemli bir araç olur. Batı edebiyatından çeviriler ve uyarlamalarla yeni anlatım biçimleri denenir.",
        bullets: [
          "Tercümân-ı Ahvâl, 22 Ekim 1860'ta yayımlanmaya başlayan ilk özel Türk gazetesidir; Âgâh Efendi tarafından çıkarılmış, Şinasi ilk döneminde gazetede yer almıştır.",
          "Tasvîr-i Efkâr, Şinasi'nin 1862'de yayımlamaya başladığı gazetedir.",
          "Şair Evlenmesi, Şinasi'nin Batılı tarzda ilk Türk tiyatro eseri kabul edilen tek perdelik komedisidir."
        ]
      },
      {
        heading: "2. I. dönemin sanat anlayışı",
        body: "Şinasi, Namık Kemal ve Ziya Paşa gibi sanatçılar edebiyatı toplumu eğitmenin ve yeni fikirleri yaymanın aracı olarak görür. Vatan, millet, hürriyet, adalet, hak, eşitlik ve eğitim konuları öne çıkar. Halka ulaşma düşüncesi sadeleşme arayışını güçlendirir; buna rağmen dil her eserde bugünkü Türkçe kadar yalın değildir.",
        bullets: [
          "Gazete yazıları, makale ve tiyatro gibi öğretici türler önem kazanır.",
          "Şiirde eski biçimler sürerken içerik ve düşünce dünyası yenileşir.",
          "Romanda teknik kusurlar ve yazarın olay akışına müdahalesi görülebilir."
        ]
      },
      {
        heading: "3. Sanatçılar ve ayırt edici eserler",
        body: "Sanatçıları bir veya iki temel eserle eşleştirmek, benzer dönem isimlerini karıştırmayı önler.",
        bullets: [
          "Şinasi: Şair Evlenmesi, Tercümân-ı Ahvâl, Tasvîr-i Efkâr, Durûb-ı Emsâl-i Osmâniyye.",
          "Namık Kemal: İntibah, Cezmi, Vatan yahut Silistre, Hürriyet Kasidesi. İntibah, ilk edebî/sanatlı roman olarak kabul edilir.",
          "Ziya Paşa: Terkibibent, Terciibent, Zafername, Harabat; Şiir ve İnşa yazısıyla divan şiiri hakkındaki görüşleri arasında dikkat çekici bir gerilim bulunur.",
          "Ahmet Mithat Efendi: Felâtun Bey ile Râkım Efendi, Hasan Mellah; öğretici ve okura seslenen anlatımıyla tanınır."
        ]
      }
    ],
    keyPoints: [
      "Tercümân-ı Ahvâl = ilk özel Türk gazetesi; ilk Türkçe gazete değildir.",
      "Şair Evlenmesi = Şinasi; Batılı tarzda ilk Türk tiyatro eseri.",
      "İntibah = Namık Kemal; ilk edebî/sanatlı roman olarak öğretilir."
    ],
    commonMixups: [
      { label: "İlk gazete / ilk özel gazete", detail: "Takvîm-i Vekāyi Osmanlı'nın resmî gazetesidir. Tercümân-ı Ahvâl ilk özel Türk gazetesi olarak anılır." },
      { label: "İntibah / Taaşşuk-ı Talat ve Fitnat", detail: "Taaşşuk-ı Talat ve Fitnat ilk Türkçe roman kabul edilir; İntibah ilk edebî/sanatlı roman olarak öğretilir." },
      { label: "Şinasi / Namık Kemal", detail: "Şair Evlenmesi Şinasi'ye; Vatan yahut Silistre ve İntibah Namık Kemal'e aittir." }
    ],
    examFocus: "İlkler sorusunda 'ilk Türkçe', 'ilk özel', 'ilk edebî/sanatlı' ifadelerinin aynı anlama gelmediğine özellikle dikkat et.",
    sources: [
      { label: "Şinasi – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/sinasi" },
      { label: "Tanzimat – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/tanzimat" },
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" }
    ]
  },
  "tanzimat-2-donem": {
    intro: "Tanzimat II. Dönemi, 1876–1896 arasında edebî eserde bireysel konuların, estetik kaygının ve Batı edebiyatından alınan tekniklerin daha belirgin hâle geldiği evredir. Bu ayrım genel bir eğilimi anlatır; bütün sanatçıları tek bir anlayışa indirgemek doğru değildir.",
    sections: [
      {
        heading: "1. I. dönemden ayrılan yönler",
        body: "Toplumsal fayda amacı tamamen ortadan kalkmaz; ancak aşk, ölüm, doğa, bireysel acı ve estetik meseleler daha çok işlenir. Dil ve anlatımda ağırlaşma görülebilir. Roman ve tiyatroda olay örgüsü, karakter ve teknik bakımından daha gelişmiş örnekler verilir.",
        bullets: [
          "Şiirde biçim ve söyleyiş kaygısı belirginleşir; Batı şiirinin etkisi artar.",
          "Roman ve hikâyede gözlem, karakter çözümlemesi ve gerçekçi anlatım gelişir.",
          "Abdülhak Hamit'in tiyatrolarında romantik ve tarihî konular öne çıkar."
        ]
      },
      {
        heading: "2. Önemli sanatçılar ve eserleri",
        body: "Bu dönemdeki yazar-eser eşleştirmelerinde romanların konusu ve edebî yönü de hatırlanmalıdır.",
        bullets: [
          "Recaizade Mahmut Ekrem: Araba Sevdası, Zemzeme, Takdir-i Elhan. Araba Sevdası, alafranga özentiyi Bihruz Bey üzerinden ele alır ve gerçekçi romanın önemli erken örneklerindendir.",
          "Abdülhak Hamit Tarhan: Makber, Sahra, Eşber, Finten, Tarık. Şiirde ve tiyatroda biçim denemeleri yapar.",
          "Samipaşazade Sezai: Sergüzeşt; esaret temasını işler. Küçük Şeyler, modern hikâyeciliğin gelişmesinde önemlidir.",
          "Nabizade Nazım: Karabibik, Zehra. Karabibik köy hayatını konu alan ilk realist uzun anlatı/ilk köy romanı olarak öğretilir; Zehra'da natüralist etkiler görülür.",
          "Muallim Naci: Ateşpare, Füruzan, Demdeme; eski şiir geleneğini savunan tartışmalarıyla da tanınır."
        ]
      },
      {
        heading: "3. Roman ve tiyatroda gelişme",
        body: "Tanzimat'ın ilk yıllarında görülen teknik aksamalar bütünüyle ortadan kalkmasa da anlatı daha planlı hâle gelir. Toplumsal sorunlar ile bireyin psikolojisi yan yana ele alınabilir. Abdülhak Hamit'in tiyatroları sahnelenmeye elverişlilikten çok şiir ve düşünce yönü ağır basan metinler de içerir.",
        bullets: [
          "Sergüzeşt, esaret ve insan özgürlüğü temasını işler.",
          "Araba Sevdası, yanlış Batılılaşmayı ve gösteriş merakını eleştirir.",
          "Karabibik, köylü hayatını ve kırsal çevreyi anlatması bakımından ayırt edilir."
        ]
      }
    ],
    keyPoints: [
      "Recaizade Mahmut Ekrem = Araba Sevdası; Bihruz Bey.",
      "Samipaşazade Sezai = Sergüzeşt ve Küçük Şeyler.",
      "Nabizade Nazım = Karabibik ve Zehra; Abdülhak Hamit = Makber ve tiyatrolar."
    ],
    commonMixups: [
      { label: "Karabibik / Araba Sevdası", detail: "Karabibik köy hayatını konu alır ve Nabizade Nazım'ındır; Araba Sevdası Recaizade Mahmut Ekrem'in yanlış Batılılaşma eleştirisidir." },
      { label: "Sergüzeşt / Küçük Şeyler", detail: "İkisi de Samipaşazade Sezai'nindir; Sergüzeşt roman, Küçük Şeyler hikâye kitabıdır." },
      { label: "I. dönem / II. dönem", detail: "I. dönemde toplumsal fayda ve sadeleşme daha belirgin; II. dönemde bireysel temalar ve estetik kaygı daha güçlüdür. Bu, mutlak bir kural değildir." }
    ],
    examFocus: "Dönem özelliğini yazar-eser bilgisiyle birleştir; özellikle romanın konusu, türü ve sanatçısı arasındaki bağlantıyı kur.",
    sources: [
      { label: "Tanzimat – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/tanzimat" },
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" }
    ]
  },
  "servet-i-funun": {
    intro: "Servet-i Fünun (Edebiyât-ı Cedîde), 1896–1901 arasında Servet-i Fünun dergisi çevresinde oluşan edebî topluluktur. Batı edebiyatını, özellikle Fransız şiir ve romanını yakından izleyen sanatçılar biçim, dil ve anlatım tekniğinde yenilik aramışlardır.",
    sections: [
      {
        heading: "1. Topluluk ve tarihî çerçeve",
        body: "Recaizade Mahmut Ekrem'in yönlendirmesiyle genç sanatçılar Servet-i Fünun dergisi çevresinde toplanmış; Tevfik Fikret'in derginin edebî yönetiminde öne çıkmasıyla topluluk belirginleşmiştir. Edebiyât-ı Cedîde ve Servet-i Fünun edebiyatı adları, özellikle 1896–1901 arasındaki eserler ve sanatçılar için kullanılır. 1901'de derginin yayımına ara verilmesi topluluğun dağılmasında etkili olmuştur.",
        bullets: [
          "Topluluğun yayın çevresi Servet-i Fünun dergisidir.",
          "Sanatın estetik yönü ve bireysel duyarlık ön plandadır.",
          "Dönem 1901'deki kopuşla sona erer; derginin daha sonraki yayın hayatı ile edebî topluluğun faaliyeti aynı şey değildir."
        ]
      },
      {
        heading: "2. Şiirin özellikleri",
        body: "Şiirde aruz ölçüsü kullanılır; uzun dizeler, yeni kafiye denemeleri ve enjambman (anlamın dize sonunda bitmeyip sonraki dizeye taşması) dikkat çeker. Parnasizmden biçim ve tasvir titizliği, Sembolizmden musiki, çağrışım ve imge anlayışı etkili olur.",
        bullets: [
          "Dil, Arapça-Farsça kelime ve tamlamalarla ağırlaşabilir.",
          "Bireysel duygular, aşk, tabiat, hayal kırıklığı ve karamsarlık işlenir.",
          "Tevfik Fikret ve Cenap Şahabettin şiirde başlıca isimlerdir."
        ]
      },
      {
        heading: "3. Roman ve hikâyenin gelişmesi",
        body: "Anlatı türlerinde Batılı roman tekniğine yaklaşan örnekler verilir. Mekân, kişi ve olay örgüsü daha planlı kurulurken psikolojik çözümlemeler güçlenir. İstanbul'un seçkin çevreleri ve bireysel çatışmalar sık görülen konulardır.",
        bullets: [
          "Halit Ziya Uşaklıgil: Mai ve Siyah, Aşk-ı Memnu, Kırık Hayatlar.",
          "Mehmet Rauf: Eylül; Türk edebiyatında ilk psikolojik roman olarak kabul edilir.",
          "Hüseyin Cahit Yalçın: Nadide, Hayal İçinde; eleştiri ve çeviri alanında da etkilidir."
        ]
      },
      {
        heading: "4. Sanatçıları ayırt et",
        body: "Topluluk denildiğinde yalnızca tek bir şiir anlayışı değil, şiir ve nesirde güçlü bir yenileşme çabası hatırlanmalıdır.",
        bullets: [
          "Tevfik Fikret: Rübab-ı Şikeste, Haluk'un Defteri, Sis.",
          "Cenap Şahabettin: Elhan-ı Şita, Tâmât; sembolist şiir anlayışı ve yeni tamlamalarıyla tanınır.",
          "Halit Ziya: Mai ve Siyah, Aşk-ı Memnu.",
          "Mehmet Rauf: Eylül."
        ]
      }
    ],
    keyPoints: [
      "1896–1901; dergi çevresi Servet-i Fünun, şiirde Tevfik Fikret ve Cenap Şahabettin.",
      "Şiirde aruz, ağır dil, Parnasizm ve Sembolizm etkisi.",
      "Halit Ziya = Mai ve Siyah/Aşk-ı Memnu; Mehmet Rauf = Eylül."
    ],
    commonMixups: [
      { label: "Servet-i Fünun dergisi / topluluk", detail: "Dergi 1891'de yayımlanmaya başlamıştır; edebî topluluk 1896–1901 arasında belirgin bir faaliyet göstermiştir." },
      { label: "Parnasizm / Sembolizm", detail: "Parnasizm biçim ve dış dünyanın tasvirine; Sembolizm musikiye, sezgiye ve çağrışıma ağırlık verir." },
      { label: "Mai ve Siyah / Eylül", detail: "Mai ve Siyah Halit Ziya'nın; Eylül Mehmet Rauf'un romanıdır." }
    ],
    examFocus: "Dergi-topluluk tarihlerini, şiirdeki akım etkilerini ve roman yazarlarını ayrı ayrı öğren; 1901 sonrasındaki dergi yayın hayatını topluluğun varlığıyla karıştırma.",
    sources: [
      { label: "Edebiyât-ı Cedîde – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/edebiyat-i-cedide" },
      { label: "Servet-i Fünun – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/servet-i-funun" }
    ]
  },
  "fecr-i-ati": {
    intro: "Fecr-i Âti, II. Meşrutiyet sonrasında ortaya çıkan ve sanatın bireysel, estetik değerini savunan kısa ömürlü edebiyat topluluğudur. Servet-i Fünun'un ardından edebiyat ortamını yenileme iddiası taşır; ancak üyeleri ortak ve tutarlı bir sanat programı etrafında uzun süre birleşememiştir.",
    sections: [
      {
        heading: "1. Kuruluş ve beyanname",
        body: "Topluluk 1909'da oluşmaya başlamış; ilkelerini açıklayan beyanname 24 Şubat 1910'da Servet-i Fünun dergisinde yayımlanmıştır. Bu sebeple kuruluş yılı ile beyannamenin yayımlandığı yılı birbirinden ayırmak gerekir.",
        bullets: [
          "Temel ilke: “Sanat şahsi ve muhteremdir.”",
          "Batı edebiyatını izlemek, çeviri ve yayın faaliyetlerini geliştirmek, edebî ve fikrî çalışmaları desteklemek hedeflenmiştir.",
          "Topluluk, Servet-i Fünun'un estetik anlayışına yakın durur; ancak kendini yeni bir başlangıç olarak sunar."
        ]
      },
      {
        heading: "2. Sanat anlayışı ve edebî görünüm",
        body: "Bireysel duyarlık, estetik değer, sanatçının özgürlüğü ve Batı edebiyatıyla ilişki önemlidir. Şiirde Sembolizm ve empresyonist duyarlık etkili olur. Ancak Fecr-i Âti, Servet-i Fünun kadar bütünlüklü ve uzun soluklu bir edebî üretim ortaya koyamamıştır.",
        bullets: [
          "Ahmet Haşim, toplulukla anılan en önemli şairdir; daha sonraki şiir anlayışı da ayrı bir çizgi oluşturur.",
          "Refik Halit Karay ve Yakup Kadri Karaosmanoğlu beyannameyi imzalayan isimler arasındadır.",
          "Sanatçıların önemli bölümü daha sonra farklı edebî yönelişlere geçmiştir."
        ]
      },
      {
        heading: "3. Topluluğun dağılması",
        body: "Millî edebiyat ve Yeni Lisan hareketiyle yaşanan tartışmalar topluluğun ortaklığını zayıflatmıştır. Üyelerden bazıları Millî Edebiyat çizgisine yaklaşırken bazıları bireysel sanat anlayışını sürdürmüştür. Bu nedenle Fecr-i Âti'yi kesin sınırları olan, tek sesli bir akım gibi düşünmemek gerekir.",
        bullets: [
          "Beyanname, topluluğun sanat ve kültür hedeflerini anlamak için temel belgedir.",
          "Edebî topluluğun kısa ömürlü olması, bütün üyelerin aynı tarihte aynı yönde üretimi bıraktığı anlamına gelmez."
        ]
      }
    ],
    keyPoints: [
      "“Sanat şahsi ve muhteremdir.” ilkesi Fecr-i Âti ile ilişkilidir.",
      "Beyanname 24 Şubat 1910'da Servet-i Fünun'da yayımlanmıştır.",
      "Ahmet Haşim en belirgin edebî isimdir; topluluk ortak ve uzun ömürlü bir ekol hâline gelememiştir."
    ],
    commonMixups: [
      { label: "1909 / 1910", detail: "Topluluğun oluşumu 1909'a, beyannamenin yayımlanması 24 Şubat 1910'a bağlanır." },
      { label: "Servet-i Fünun / Fecr-i Âti", detail: "Fecr-i Âti, Servet-i Fünun'dan sonra ortaya çıkar; estetik çizgi bakımından yakınlık bulunsa da aynı topluluk değildir." },
      { label: "Ahmet Haşim / bütün Fecr-i Âti", detail: "Ahmet Haşim en kalıcı ve tanınmış isimdir; topluluğun tüm üyeleri aynı şiir çizgisinde kalmamıştır." }
    ],
    examFocus: "İlke, beyanname tarihi, yayınlandığı dergi ve Ahmet Haşim eşleştirmelerini birlikte öğren.",
    sources: [
      { label: "Fecr-i Âti – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/fecr-i-ati" },
      { label: "Servet-i Fünun – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/servet-i-funun" }
    ]
  },
  "milli-edebiyat": {
    intro: "Millî Edebiyat, Türkçenin sadeleşmesi, millî kültür ve toplum hayatının edebiyata taşınması çevresinde gelişen geniş bir hareket alanıdır. Okul kaynaklarında çoğunlukla 1911–1923 tarihleri kullanılır; ancak hareketin tek bir kuruluş günü, tek bir beyannamesi veya bütün üyelerinin katıldığı kapalı bir topluluğu yoktur.",
    sections: [
      {
        heading: "1. Yeni Lisan hareketi",
        body: "Selanik'te yayımlanan Genç Kalemler dergisi çevresinde 1911'de Yeni Lisan hareketi belirginleşir. Ömer Seyfettin'in imzasız ya da soru işaretiyle yayımlanan “Yeni Lisan” yazısı, dilde sadeleşmeyi sistemli bir program hâline getiren temel metin kabul edilir.",
        bullets: [
          "İstanbul Türkçesini esas almak ve konuşma diliyle yazı dili arasındaki uzaklığı azaltmak amaçlanır.",
          "Arapça ve Farsça dil bilgisi kurallarına göre kurulmuş tamlamaların azaltılması savunulur.",
          "Türkçenin doğal ses ve yapı özelliklerine aykırı kullanımlardan kaçınılması istenir."
        ]
      },
      {
        heading: "2. Şiir ve millî kaynaklar",
        body: "Millî konular, Anadolu, tarih, halk kültürü ve günlük hayat önem kazanır. Hece ölçüsü ve halk şiirinin söyleyişinden yararlanılır; ancak dönemin bütün şairleri hece kullanmaz. Yahya Kemal aruzla şiir yazmayı sürdürür ve ayrı bir estetik çizgi oluşturur.",
        bullets: [
          "Beş Hececiler: Faruk Nafiz Çamlıbel, Halit Fahri Ozansoy, Orhan Seyfi Orhon, Yusuf Ziya Ortaç, Enis Behiç Koryürek.",
          "Ziya Gökalp, Türkçülük düşüncesinin kuramsallaşmasında etkili olur.",
          "Mehmet Emin Yurdakul, millî ve halkçı söyleyişin erken temsilcilerindendir."
        ]
      },
      {
        heading: "3. Hikâye ve romanda Anadolu'ya yöneliş",
        body: "Anadolu insanı, köy ve kasaba hayatı, toplumsal değişim, millî mücadele ve tarihî meseleler edebî anlatıda daha fazla yer bulur. Ömer Seyfettin kısa hikâyeleriyle; Halide Edib, Yakup Kadri ve Reşat Nuri romanlarıyla dönemin önemli isimleri arasındadır.",
        bullets: [
          "Ömer Seyfettin: Kaşağı, Falaka, Pembe İncili Kaftan; olay örgüsü belirgin hikâyeleriyle tanınır.",
          "Halide Edib Adıvar: Ateşten Gömlek, Vurun Kahpeye.",
          "Yakup Kadri Karaosmanoğlu: Kiralık Konak, Yaban.",
          "Reşat Nuri Güntekin: Çalıkuşu, Yeşil Gece."
        ]
      }
    ],
    keyPoints: [
      "Yeni Lisan = Genç Kalemler, Selanik, 1911 ve Ömer Seyfettin.",
      "Sade dil ve millî konular önemlidir; hece ölçüsü yaygınlaşır ama herkes heceyle yazmaz.",
      "Beş Hececiler'in beş adını ve temel eser eşleştirmelerini ayrı çalış."
    ],
    commonMixups: [
      { label: "Millî Edebiyat / Beş Hececiler", detail: "Beş Hececiler, millî edebiyat şiir anlayışıyla ilişkilidir; bütün Millî Edebiyat sanatçılarını temsil eden bir topluluk değildir." },
      { label: "Yahya Kemal / Beş Hececiler", detail: "Yahya Kemal aruz ölçüsünü sürdürür; Beş Hececiler arasında yer almaz." },
      { label: "Dönem / hareket", detail: "1911 başlangıcı öğretim programlarında yaygındır; TDV maddesi hareketin tek bir resmî kuruluş tarihi olmadığını vurgular." }
    ],
    examFocus: "Yeni Lisan ilkeleri, Genç Kalemler, sanatçı-eser eşleştirmeleri ve Beş Hececiler sorularda sık kullanılan odaklardır.",
    sources: [
      { label: "Millî Edebiyat Akımı – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/milli-edebiyat-akimi" },
      { label: "Genç Kalemler – TDV İslâm Ansiklopedisi", url: "https://islamansiklopedisi.org.tr/genc-kalemler" }
    ]
  },
  "cumhuriyet-donemi-siir": {
    intro: "Cumhuriyet dönemi şiiri tek bir akımın devamı değildir. Hece şiiri, saf şiir, toplumcu gerçekçilik, Garip, İkinci Yeni, dinî-metafizik şiir ve 1980 sonrası farklı yönelişler aynı geniş dönem içinde varlığını sürdürür. Bu nedenle şairleri yalnızca kronolojik sırayla değil, şiir anlayışlarıyla birlikte öğrenmek gerekir.",
    sections: [
      {
        heading: "1. İlk yıllar ve farklı şiir anlayışları",
        body: "Cumhuriyet'in ilk döneminde Millî Edebiyat'tan gelen hece şiiri etkisini sürdürürken bireysel ve estetik şiir anlayışları da güçlenir. Yedi Meşaleciler 1928'de ortak kitapla ortaya çıkar; canlılık, samimiyet ve sürekli yenilik arayışını savunurlar. Ahmet Haşim ve Yahya Kemal gibi şairler ise kendi şiir çizgileriyle etkilerini sürdürür.",
        bullets: [
          "Yedi Meşaleciler: Ziya Osman Saba, Yaşar Nabi Nayır, Sabri Esat Siyavuşgil, Vasfi Mahir Kocatürk, Cevdet Kudret, Muammer Lütfi Bahşi ve Kenan Hulusi Koray.",
          "Saf şiir anlayışında ahenk, biçim, imge ve bireysel duyarlık önemlidir.",
          "Nâzım Hikmet serbest nazmın ve toplumcu şiirin gelişmesinde belirleyici isimlerdendir."
        ]
      },
      {
        heading: "2. Garip hareketi",
        body: "Orhan Veli, Oktay Rifat ve Melih Cevdet Anday'ın 1941'de Garip kitabıyla belirginleşen şiir anlayışı, geleneksel şiirin kalıplarını sorgular. Günlük konuşma dili, sıradan insan ve gündelik hayat şiire girer; ölçü, uyak ve süslü söyleyiş zorunluluğu reddedilir.",
        bullets: [
          "Şiirde şaşırtma, yalınlık ve sıradan olanı konu edinme öne çıkar.",
          "Üç temel isim Orhan Veli Kanık, Oktay Rifat ve Melih Cevdet Anday'dır."
        ]
      },
      {
        heading: "3. İkinci Yeni ve sonraki yönelişler",
        body: "1950'lerden itibaren İkinci Yeni, Garip'in yalın ve gündelik diline karşı yoğun imge, soyutlama, çağrışım ve kapalı anlatımı öne çıkarır. Aynı yıllarda toplumcu gerçekçi, dinî-metafizik, gelenekle ilişki kuran ve bireysel şiir çizgileri de sürer.",
        bullets: [
          "İkinci Yeni ile anılan şairler: Cemal Süreya, Turgut Uyar, Edip Cansever, İlhan Berk, Ece Ayhan ve Sezai Karakoç.",
          "Toplumcu şiirde emek, sınıf, eşitsizlik ve toplumsal mücadele temaları işlenir.",
          "1980 sonrası şiirde bireysel deneyim, dil arayışı ve farklı şiir gelenekleri çeşitlenir."
        ]
      }
    ],
    keyPoints: [
      "Garip üçlüsü: Orhan Veli, Oktay Rifat, Melih Cevdet Anday.",
      "İkinci Yeni: yoğun imge, çağrışım, soyutlama ve kapalı anlatım.",
      "Yedi Meşaleciler 1928; Garip kitabı 1941."
    ],
    commonMixups: [
      { label: "Garip / İkinci Yeni", detail: "Garip gündelik konuşma dilini ve yalınlığı; İkinci Yeni imgeyi, soyutlamayı ve çok anlamlılığı öne çıkarır." },
      { label: "Yedi Meşaleciler / Beş Hececiler", detail: "Yedi Meşaleciler 1928'de ortaya çıkan yedi kişilik topluluktur; Beş Hececiler millî edebiyat ve hece şiiriyle ilişkilidir." },
      { label: "Nâzım Hikmet / Garip", detail: "Nâzım Hikmet serbest nazım ve toplumcu şiirin önemli ismidir; Garip topluluğunun üyesi değildir." }
    ],
    examFocus: "Şairin şiirinden verilen dil, imge, ölçü ve tema ipuçlarını akımla eşleştir; Cumhuriyet şiirini tek bir ortak özellik altında toplama.",
    sources: [
      { label: "Türk Dili ve Edebiyatı 12. sınıf materyalleri – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" },
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" }
    ]
  },
  "cumhuriyet-donemi-roman-hikaye": {
    intro: "Cumhuriyet dönemi roman ve hikâyesi, toplumsal dönüşüm ile bireyin iç dünyasını farklı anlatım biçimleriyle ele alır. Millî Mücadele ve yeni toplum düzeninden köy ve kent sorunlarına, bireysel bunalımdan modernist ve postmodern anlatılara kadar geniş bir konu alanı vardır.",
    sections: [
      {
        heading: "1. 1923–1950: toplum, tarih ve değişim",
        body: "Yeni devletin kuruluşu, Millî Mücadele, Batılılaşma, kuşak çatışması ve toplumsal dönüşüm roman ve hikâyenin önemli temalarıdır. Anadolu coğrafyası ve insanı daha görünür hâle gelir.",
        bullets: [
          "Yakup Kadri Karaosmanoğlu: Kiralık Konak, Yaban, Ankara.",
          "Halide Edib Adıvar: Ateşten Gömlek, Vurun Kahpeye, Sinekli Bakkal.",
          "Reşat Nuri Güntekin: Çalıkuşu, Yaprak Dökümü, Yeşil Gece.",
          "Peyami Safa: Dokuzuncu Hariciye Koğuşu, Fatih-Harbiye."
        ]
      },
      {
        heading: "2. 1950–1980: köy, kent ve toplumcu gerçekçilik",
        body: "Köyden kente göç, emek, yoksulluk, toprak düzeni, sınıfsal eşitsizlik ve siyasal-toplumsal çatışmalar öne çıkar. Bunun yanında bireyin psikolojisini ve aile ilişkilerini merkeze alan romanlar da yazılır.",
        bullets: [
          "Sabahattin Ali: Kuyucaklı Yusuf, İçimizdeki Şeytan.",
          "Orhan Kemal: Bereketli Topraklar Üzerinde, Murtaza.",
          "Yaşar Kemal: İnce Memed.",
          "Kemal Tahir: Devlet Ana, Esir Şehrin İnsanları.",
          "Tarık Buğra: Küçük Ağa."
        ]
      },
      {
        heading: "3. Modernist ve postmodern anlatı",
        body: "1950'lerden itibaren zaman, bellek, bilinç akışı, iç konuşma, yabancılaşma ve anlatıcının güvenilirliği gibi meseleler önem kazanır. 1980 sonrasında metinlerarasılık, oyun, parçalı kurgu ve tarihî anlatıyı yeniden kurma gibi postmodern teknikler daha görünür olur.",
        bullets: [
          "Ahmet Hamdi Tanpınar: Huzur, Saatleri Ayarlama Enstitüsü.",
          "Oğuz Atay: Tutunamayanlar, Tehlikeli Oyunlar.",
          "Adalet Ağaoğlu: Ölmeye Yatmak.",
          "Orhan Pamuk: Benim Adım Kırmızı, Kara Kitap.",
          "Latife Tekin: Sevgili Arsız Ölüm."
        ]
      },
      {
        heading: "4. Hikâye türleri ve önemli ayrımlar",
        body: "Olay hikâyesinde belirgin bir olay örgüsü ve sonuç; durum hikâyesinde günlük yaşamdan bir kesit, atmosfer ve izlenim öne çıkar. Bu sınıflandırma yararlı bir başlangıçtır, ancak her yazarın bütün hikâyelerini tek bir şemaya sıkıştırmaz.",
        bullets: [
          "Olay hikâyesi Maupassant tarzı olarak da anılır; Ömer Seyfettin önemli temsilcilerindendir.",
          "Durum hikâyesi Çehov tarzı olarak anılır; Sait Faik Abasıyanık ve Memduh Şevket Esendal önemli isimlerdir.",
          "Sabahattin Ali, toplumcu duyarlığı ve güçlü hikâyeleriyle de tanınır."
        ]
      }
    ],
    keyPoints: [
      "Yaban = Yakup Kadri; Ateşten Gömlek = Halide Edib; Çalıkuşu = Reşat Nuri.",
      "İnce Memed = Yaşar Kemal; Bereketli Topraklar Üzerinde = Orhan Kemal.",
      "Olay hikâyesi = belirgin olay; durum hikâyesi = kesit, atmosfer ve izlenim."
    ],
    commonMixups: [
      { label: "Olay / durum hikâyesi", detail: "Olay hikâyesi merak ve sonuç çevresinde ilerler; durum hikâyesinde günlük hayatın bir kesiti ve atmosfer öne çıkar." },
      { label: "Orhan Kemal / Yaşar Kemal", detail: "Bereketli Topraklar Üzerinde Orhan Kemal'e; İnce Memed Yaşar Kemal'e aittir." },
      { label: "Modernizm / postmodernizm", detail: "Modernist anlatıda bireyin bilinç ve zaman deneyimi öne çıkar; postmodern anlatı kurmaca olduğunu görünür kılabilir, metinlerarası oyunlar kurabilir." }
    ],
    examFocus: "Yazar-eser eşleştirmesinin yanında romanın dönemi, sosyal çevresi, anlatım tekniği ve hikâye anlayışını birlikte düşün.",
    sources: [
      { label: "Türk Dili ve Edebiyatı 12. sınıf materyalleri – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" },
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" }
    ]
  },
  "edebi-akimlar": {
    intro: "Edebî akımlar, belirli dönemlerde sanatçıların gerçeklik, insan, doğa, toplum ve sanatın amacı hakkında paylaştıkları düşünce ve estetik yönelimlerdir. Bir sanatçıyı tek bir akıma kesin biçimde bağlamak her zaman doğru değildir; akımlar birbirine tepki verir, birbirinden etkilenir ve aynı eserde farklı izler birlikte bulunabilir.",
    sections: [
      {
        heading: "1. Klasisizm, romantizm ve realizm",
        body: "Bu üç akımı birbirinden ayırmanın yolu, sanatçının dünyayı nasıl ele aldığına bakmaktır.",
        bullets: [
          "Klasisizm: Akıl, ölçü, denge, kural ve evrensel insan doğası önemlidir. Fransız edebiyatında Corneille, Racine ve Molière öne çıkar.",
          "Romantizm: Duygu, hayal, özgürlük, doğa ve tarih ilgisi belirgindir; iyi-kötü karşıtlığı ve güçlü bireysel duygular görülebilir. Victor Hugo önemli temsilcisidir.",
          "Realizm: Gözlem, gündelik hayat, toplumsal çevre ve inandırıcı karakterler öne çıkar. Balzac, Stendhal ve Flaubert temel isimlerdir."
        ]
      },
      {
        heading: "2. Natüralizm, Parnasizm ve Sembolizm",
        body: "Bu akımlar özellikle 19. yüzyıl Fransız edebiyatındaki farklı sanat anlayışlarını gösterir.",
        bullets: [
          "Natüralizm: İnsan davranışlarında kalıtım ve çevrenin etkisini vurgular; deneyci gözlem anlayışından beslenir. Émile Zola başlıca temsilcisidir.",
          "Parnasizm: Şiirde biçim kusursuzluğu, nesnel tasvir ve işçilik önemlidir; aşırı duygusallığa karşı mesafeli durur.",
          "Sembolizm: Duygu ve düşünceleri doğrudan açıklamak yerine sembol, musiki ve çağrışımla sezdirir. Baudelaire, Verlaine, Rimbaud ve Mallarmé ile ilişkilendirilir."
        ]
      },
      {
        heading: "3. 20. yüzyıl avangart yönelişleri",
        body: "Modern çağda sanatçılar geleneksel anlatım ve temsil biçimlerini sorgulamış, dil ve biçim üzerine deneyler yapmıştır.",
        bullets: [
          "Empresyonizm: Anlık izlenim, ışık ve duyusal algı ön plandadır.",
          "Ekspresyonizm: Dış dünyayı olduğu gibi yansıtmak yerine sanatçının iç gerilimini ve öznel algısını çarpıtarak ifade eder.",
          "Fütürizm: Hız, makine, teknoloji ve hareketi yüceltir.",
          "Dadaizm: Savaş ve yerleşik sanat kurumlarına tepkiyle anlamsızlık, rastlantı ve provokasyondan yararlanır.",
          "Sürrealizm: Rüya, bilinçaltı ve akıl denetiminin dışındaki çağrışımları öne çıkar; André Breton 1924 bildirisiyle anılır.",
          "Varoluşçuluk: İnsan özgürlüğü, seçim, sorumluluk ve varoluş kaygısını tartışır; Sartre ve Camus ile ilişkilendirilir."
        ]
      },
      {
        heading: "4. Türk edebiyatıyla bağlantılar",
        body: "Batı akımları Türk edebiyatına doğrudan kopyalanarak değil, sanatçıların kendi dönemlerinin estetik ihtiyaçları içinde uyarlanarak girmiştir.",
        bullets: [
          "Namık Kemal'in romantizmle ilişkilendirilen eserleri vardır.",
          "Halit Ziya'nın romanlarında realizm ve natüralist gözlem etkileri tartışılır.",
          "Tevfik Fikret'te Parnasizm; Cenap Şahabettin ve Ahmet Haşim'de Sembolizm etkileri görülür.",
          "Bu eşleştirmeler genel eğilimleri gösterir; bir sanatçının bütün eserleri aynı akımın özelliklerini taşımaz."
        ]
      }
    ],
    keyPoints: [
      "Klasisizm = akıl ve kural; Romantizm = duygu ve hayal; Realizm = gözlem ve gerçeklik.",
      "Natüralizm = kalıtım ve çevre; Parnasizm = biçim ve tasvir; Sembolizm = çağrışım ve musiki.",
      "Sürrealizm = rüya ve bilinçaltı; Dadaizm = başkaldırı ve rastlantı; Fütürizm = hız ve makine."
    ],
    commonMixups: [
      { label: "Realizm / Natüralizm", detail: "Realizm toplumsal çevreyi ve gözleme dayalı gerçekliği işler; Natüralizm kalıtım ve çevreyi daha belirleyici, deneyci bir yaklaşımla ele alır." },
      { label: "Parnasizm / Sembolizm", detail: "Parnasizm biçim ve nesnel tasvire; Sembolizm müzikalite, sembol ve sezdirme yoluna ağırlık verir." },
      { label: "Dadaizm / Sürrealizm", detail: "Dadaizm yerleşik sanat düzenine karşı yıkıcı ve rastlantısal tavırla; Sürrealizm bilinçaltı ve rüya dünyasıyla öne çıkar." }
    ],
    examFocus: "Akımın tanımını ezberlemekle yetinme; sanatın amacı, gerçeklik anlayışı, kullanılan anlatım ve temsilci sanatçı ipuçlarını eşleştir.",
    sources: [
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" },
      { label: "Dersler Cepte – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" }
    ]
  },
  "soz-sanatlari": {
    intro: "Söz sanatları, şiir ve düzyazıda anlamı yoğunlaştırmak, anlatımı etkili kılmak ve okurda çağrışım oluşturmak için kullanılan anlatım yollarıdır. Bir sanatın adını bulmak için yalnızca kelimeye değil, cümlede kurulan anlam ilişkisine bakmalısın.",
    sections: [
      {
        heading: "1. Benzetme ve mecaz temelli sanatlar",
        body: "Bir varlığı başka bir varlık üzerinden anlatmak veya sözcüğü gerçek anlamı dışındaki bir ilişkide kullanmak bu grupta değerlendirilir.",
        bullets: [
          "Teşbih: Benzeyen, kendisine benzetilen, benzetme yönü ve benzetme edatıyla kurulur. Örnek: 'Çocuk, ceylan gibi ürkekti.'",
          "İstiare: Benzetmenin temel ögelerinden biri söylenerek kurulur. Açık istiarede yalnız kendisine benzetilen; kapalı istiarede yalnız benzeyen bulunur.",
          "Mecaz-ı mürsel: Benzetme amacı olmadan parça-bütün, iç-dış, neden-sonuç veya yer-insan ilişkisiyle bir sözün başka bir anlamda kullanılmasıdır. Örnek: 'Bütün sınıf ayağa kalktı.'",
          "Kinaye: Bir sözün hem gerçek hem mecaz anlamı düşünülebilir; asıl kastedilen mecaz anlamdır. Örnek: 'Onun eli çok açıktır.'"
        ]
      },
      {
        heading: "2. Anlamı güçlendiren sanatlar",
        body: "Bu sanatlarda karşıtlık, abartma, çağrışım veya beklenmedik bir neden kurma yoluyla anlatım etkisi artırılır.",
        bullets: [
          "Tezat: Birbirine karşıt kavramları bir arada kullanır. Örnek: 'Güleriz ağlanacak hâlimize.'",
          "Mübalağa: Bir durumu olduğundan çok büyük veya küçük gösterir. Örnek: 'Gözyaşlarım sel oldu.'",
          "Hüsn-i talil: Gerçek bir olayı hayalî ve güzel bir nedene bağlar. Örnek: 'Gül, seni görünce utandığından kızardı.'",
          "Tecahül-i arif: Bilinen bir gerçeği bilmiyormuş gibi sorarak veya söyleyerek anlatır.",
          "Telmih: Herkesçe bilinen tarihî, dinî veya mitolojik bir olaya ya da kişiye kısa gönderme yapar.",
          "Tariz: Söylenenin tersini kastederek ince veya iğneleyici eleştiri yapar."
        ]
      },
      {
        heading: "3. Seslenme, soru ve söz dizimi",
        body: "Bazı sanatlar sözcüklerin anlamından çok cümlenin kuruluşu ve hitap biçimi üzerinden etki oluşturur.",
        bullets: [
          "İntak: İnsan dışındaki varlıkları konuşturmadır; çoğu zaman teşhisle birlikte kullanılır.",
          "Teşhis: İnsan dışındaki varlıklara insana ait özellikler yüklemektir.",
          "Nida: Duygulu bir sesleniştir. Örnek: 'Ey mavi gök! Bana bir yol göster.'",
          "İstifham: Cevap beklemekten çok etki oluşturmak amacıyla soru sormaktır.",
          "Tenasüp: Anlamca ilgili sözcükleri bir arada kullanmaktır.",
          "Leff ü neşr: Birden fazla kavramı sıraladıktan sonra bunlarla ilgili özellikleri karşılıklı veya karışık biçimde vermektir."
        ]
      },
      {
        heading: "4. Yakın anlamlı sanatları ayır",
        body: "Sorularda aynı dizede birden fazla sanat bulunabilir. Önce temel anlam ilişkisini bul, ardından ikinci bir sanat olup olmadığını kontrol et.",
        bullets: [
          "Tevriye: Birden fazla anlamı bulunan sözcüğün yakın anlamı düşündürülürken uzak anlamı kastedilir.",
          "İrsalimesel: Düşünceyi atasözü veya özdeyişle desteklemektir.",
          "Rücu: Söylenen sözden dönüp daha etkili bir ifadeye geçmektir.",
          "Akis: Sözcük veya söz gruplarının yerini değiştirerek anlamı tersine çevirmeye dayalı söyleyiştir."
        ]
      }
    ],
    keyPoints: [
      "Teşbihte benzetme ilişkisi açıkça kurulur; istiarede benzetmenin bir temel ögesi eksiktir.",
      "Teşhis insan özelliği verme, intak konuşturmadır; intak varsa genellikle teşhis de vardır.",
      "Tevriye yakın-uzak anlam; telmih bilinen olaya gönderme; hüsn-i talil hayalî güzel neden kurmadır."
    ],
    commonMixups: [
      { label: "Teşhis / İntak", detail: "Teşhis insan özelliği yükler; intak insan dışı varlığı konuşturur. Konuşan varlık aynı zamanda kişileştirilmiş olur." },
      { label: "Kinaye / Tevriye", detail: "Kinayede gerçek ve mecaz anlam birlikte düşündürülür, mecaz kastedilir. Tevriyede çok anlamlı sözcüğün uzak anlamı amaçlanır." },
      { label: "Hüsn-i talil / Mübalağa", detail: "Hüsn-i talilde olay için güzel ve hayalî bir neden bulunur; mübalağada durum ölçüsüz büyütülür veya küçültülür." }
    ],
    examFocus: "Dizedeki sözcükleri tek tek etiketlemek yerine, anlamın nasıl kurulduğunu açıkla. Bir örnekte birden fazla söz sanatı bulunabileceğini unutma.",
    sources: [
      { label: "Türk Dili ve Edebiyatı öğretim programı – MEB", url: "https://tymm.meb.gov.tr/ogretim-programlari/ders/turk-dili-ve-edebiyati-dersi" },
      { label: "Dersler Cepte – OGM Materyal", url: "https://ogmmateryal.eba.gov.tr/dersler-cepte?ders=Türk+Dili+ve+Edebiyatı&sinif=12" }
    ]
  }
};

export function getTopicGuide(slug: string): TopicGuide | null {
  return guides[slug] ?? null;
}

export function getTopicGuideCount(): number {
  return Object.keys(guides).length;
}
