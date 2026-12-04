export type HistoryLeaderSource = { title: string; url: string };
export type HistoryLeader = {
  slug: string;
  name: string;
  epithet: string;
  role: "Hükümdar" | "Devlet adamı" | "Kurucu lider" | "Komutan";
  state: string;
  period: string;
  category: "İslam öncesi Türk tarihi" | "Türk-İslam tarihi" | "Anadolu tarihi" | "Osmanlı tarihi" | "Cumhuriyet tarihi";
  summary: string;
  significance: string;
  highlights: string[];
  sources: HistoryLeaderSource[];
};

export const HISTORY_LEADERS: HistoryLeader[] = [
  {
    slug: "teoman",
    name: "Teoman (T’ou-man)",
    epithet: "Asya Hun Devleti'nin bilinen ilk hükümdarı",
    role: "Hükümdar",
    state: "Asya Hun Devleti",
    period: "MÖ 3. yüzyıl sonu – MÖ 209",
    category: "İslam öncesi Türk tarihi",
    summary: "Teoman, Çin kaynaklarında T’ou-man adıyla anılan ve Asya Hunlarının bilinen ilk hükümdarı kabul edilen tanhudur. Hükümdarlığının başlangıç yılı kesin değildir; MÖ 209'da oğlu Mete'nin tahta çıkmasıyla yönetimi sona ermiştir.",
    significance: "Teoman dönemi, Hun siyasi birliğinin erken teşkilatlanma safhasını anlamak için önemlidir. Kaynakların sınırlılığı nedeniyle kuruluş ve saltanat tarihleri kesin bir kronoloji gibi sunulmamalıdır.",
    highlights: [
      "OGM Tarih materyali, Teoman'ı Hunların bilinen ilk hükümdarı olarak tanıtır.",
      "Kültür Portalı kronolojisi, Teoman'ın Çin kaynaklarında MÖ 209'da göründüğünü belirtir; bu tarih tahta çıkış yılı değildir.",
      "MÖ 209'da Mete Han'ın Hunların başına geçmesiyle Teoman dönemi sona erdi."
    ],
    sources: [
      { title: "OGM Materyal — Tarih 9, Asya Hun Devleti", url: "https://ogmmateryal.eba.gov.tr/panel/upload/etkilesimli/kitap/tarih/9/unite4/files/basic-html/page16.html" },
      { title: "T.C. Kültür ve Turizm Bakanlığı — Türk Tarihi Kronolojisi", url: "https://www.kulturportali.gov.tr/portal/kronoloji-1-2" },
      { title: "MEB — Tarih 9 ders kitabı", url: "https://tymm.meb.gov.tr/upload/kitap/tarih_9.pdf" }
    ]
  },
  {
    slug: "mete-han",
    name: "Mete Han (Mo-tun)",
    epithet: "Asya Hun hükümdarı",
    role: "Hükümdar",
    state: "Asya Hun Devleti",
    period: "MÖ 209–174",
    category: "İslam öncesi Türk tarihi",
    summary: "Mete Han, MÖ 3. yüzyılın sonlarında Asya Hunlarının siyasi ve askerî gücünü genişleten hükümdardır. Çin kaynaklarında Mo-tun adıyla anılır; hükümdarlığı Türk tarihi anlatılarında bozkır devlet teşkilâtı ve askerî düzen bakımından önemli bir dönüm noktası olarak ele alınır.",
    significance: "Onlu teşkilâtla ilişkilendirilen ordu düzeni, merkezî otorite ve bozkır siyaseti konularını birlikte incelemek için temel bir örnektir.",
    highlights: [
      "MÖ 209 yılı, geleneksel kronolojide tahta çıkış tarihi olarak kabul edilir.",
      "Hun siyasi birliğinin güçlenmesi ve çevre topluluklar üzerindeki hâkimiyetin artması onun dönemiyle ilişkilendirilir.",
      "OGM materyallerinde Türklerde ilk düzenli ordu teşkilâtını kuran hükümdar olarak öğretilir."
    ],
    sources: [
      { title: "OGM Materyal — Tarih, Türklerde ordu teşkilâtı", url: "https://ogmmateryal.eba.gov.tr/panel/upload/pdf/0k21zctmwhm.pdf" },
      { title: "Çukurova Üniversitesi Hukuk Araştırmaları Dergisi — Mete Han ve Eski Türk Orta-Asya Kamu Hukukundaki Yeri", url: "https://dergipark.org.tr/tr/pub/cuhad/article/1078970" }
    ]
  },
  {
    slug: "bumin-kagan",
    name: "Bumin Kağan",
    epithet: "I. Göktürk Kağanlığı'nın kurucusu",
    role: "Hükümdar",
    state: "I. Göktürk Kağanlığı",
    period: "552–553",
    category: "İslam öncesi Türk tarihi",
    summary: "Bumin Kağan, 552 yılında Juan-Juan hâkimiyetine son vererek Göktürk siyasi birliğini kurdu. Doğu kanadını Ötüken merkezinden yönetti; kardeşi İstemi Yabgu ise batı kanadında görev aldı.",
    significance: "Göktürk adını devlet adı olarak kullanan siyasi yapının kuruluşu ve doğu-batı kanatlı yönetim düzeni Bumin Kağan dönemiyle açıklanır.",
    highlights: [
      "552 yılı Göktürk Kağanlığı'nın kuruluş tarihi olarak kabul edilir.",
      "İstemi Yabgu'nun batı kanadını yönetmesi, erken Göktürklerde eş zamanlı idareyi gösterir.",
      "Göktürklerin yükselişi Avrasya bozkırındaki güç dengelerini değiştirdi."
    ],
    sources: [
      { title: "Türk Maarif Ansiklopedisi — Göktürk Yazıtları", url: "https://turkmaarifansiklopedisi.org.tr/gokturk-yazitlari" },
      { title: "Türk Maarif Ansiklopedisi — Göktürkler", url: "https://turkmaarifansiklopedisi.org.tr/gokturkler" }
    ]
  },
  {
    slug: "bilge-kagan",
    name: "Bilge Kağan",
    epithet: "II. Göktürk Kağanlığı'nın öne çıkan hükümdarı",
    role: "Hükümdar",
    state: "II. Göktürk (Kutluk) Kağanlığı",
    period: "716–734",
    category: "İslam öncesi Türk tarihi",
    summary: "Bilge Kağan, II. Göktürk Kağanlığı'nı kardeşi Kül Tigin ve bilge vezir Tonyukuk'la birlikte yönetti. Dönemi, Orhun yazıtlarında devletin geçmişini, bağımsızlık fikrini ve yönetim tecrübesini anlatan metinlerle günümüze ulaştı.",
    significance: "Bilge Kağan Yazıtı, erken Türk siyasi düşüncesi, hükümdarlık sorumluluğu ve halk-devlet ilişkisini birinci elden inceleme imkânı verir.",
    highlights: [
      "716'da kağan oldu ve 734'e kadar hüküm sürdü.",
      "Bilge Kağan Yazıtı 735 yılında dikildi.",
      "Türk Maarif Ansiklopedisi, Bilge Kağan dönemini Göktürk tarihinin barış ve refah safhası olarak niteler."
    ],
    sources: [
      { title: "Türk Maarif Ansiklopedisi — Göktürk Yazıtları", url: "https://turkmaarifansiklopedisi.org.tr/gokturk-yazitlari" },
      { title: "Türk Maarif Ansiklopedisi — Göktürkler", url: "https://turkmaarifansiklopedisi.org.tr/gokturkler" }
    ]
  },
  {
    slug: "bilge-tonyukuk",
    name: "Bilge Tonyukuk",
    epithet: "Göktürk veziri ve devlet danışmanı",
    role: "Devlet adamı",
    state: "II. Göktürk (Kutluk) Kağanlığı",
    period: "7. yüzyıl sonu – 8. yüzyıl",
    category: "İslam öncesi Türk tarihi",
    summary: "Tonyukuk, II. Göktürk Kağanlığı'nın kuruluş ve güçlenme sürecinde İlteriş Kutluk ve Kapgan kağanların yanında görev yapan devlet adamı ve askerî danışmandı. Kendi adına dikilen yazıt, dönemin siyasi kararlarını ve seferlerini onun bakış açısından aktarır.",
    significance: "Tonyukuk Yazıtı, yalnız hükümdarları değil, devlet yönetiminde görev alan tecrübeli danışmanların tarihsel rolünü de gösterir.",
    highlights: [
      "II. Göktürk Kağanlığı'nın yeniden kuruluşunda önemli rol oynadı.",
      "Kapgan Kağan döneminde devletin askerî-siyasi güçlenmesine katkı sağladı.",
      "Tonyukuk Yazıtı yaklaşık 720–725 yılları arasına tarihlenir."
    ],
    sources: [
      { title: "Türk Maarif Ansiklopedisi — Göktürk Yazıtları", url: "https://turkmaarifansiklopedisi.org.tr/gokturk-yazitlari" },
      { title: "Türk Maarif Ansiklopedisi — Alfabe", url: "https://turkmaarifansiklopedisi.org.tr/alfabe" }
    ]
  },
  {
    slug: "tugrul-bey",
    name: "Tuğrul Bey",
    epithet: "Büyük Selçuklu Devleti'nin kurucu sultanı",
    role: "Hükümdar",
    state: "Büyük Selçuklu Devleti",
    period: "1040–1063",
    category: "Türk-İslam tarihi",
    summary: "Tuğrul Bey, Dandanakan Savaşı'nın ardından Büyük Selçuklu Devleti'nin bağımsız bir siyasi güç olarak yükselmesini sağladı. Horasan merkezli hâkimiyetini İran ve Irak yönünde genişletti; 1055'te Bağdat'a girerek Abbâsî halifesini Büveyhî baskısından kurtardı.",
    significance: "Büyük Selçuklu idaresinin kuruluşu ve Türk hükümdarlarının Abbâsî hilâfetiyle kurduğu yeni siyasi ilişki Tuğrul Bey dönemiyle şekillendi.",
    highlights: [
      "1040 Dandanakan Savaşı, Selçuklu yükselişinin dönüm noktalarındandır.",
      "1055'te Bağdat'a girişi, Selçuklu-Abbâsî ilişkilerinde yeni bir safha açtı.",
      "1063'te ölümünün ardından taht mücadelesi yaşandı ve Alp Arslan sultan oldu."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Tuğrul Bey", url: "https://islamansiklopedisi.org.tr/tugrul-bey" },
      { title: "TDV İslâm Ansiklopedisi — Selçuklular", url: "https://islamansiklopedisi.org.tr/selcuklular" }
    ]
  },
  {
    slug: "alp-arslan",
    name: "Alp Arslan",
    epithet: "Malazgirt Zaferi'nin sultanı",
    role: "Hükümdar",
    state: "Büyük Selçuklu Devleti",
    period: "1063–1072",
    category: "Türk-İslam tarihi",
    summary: "Alp Arslan, Büyük Selçuklu Devleti'nin ikinci büyük hükümdarı olarak hanedan içindeki hâkimiyetini pekiştirdi ve imparatorluğun sınırlarını genişletti. 1071 Malazgirt Savaşı'nda Bizans ordusuna karşı kazanılan zafer, Anadolu tarihinin sonraki gelişmelerini etkiledi.",
    significance: "Malazgirt'i tek başına ve bir anda Anadolu'nun tamamının el değiştirmesi şeklinde yorumlamadan; Anadolu'ya yönelik Türk göçleri ve siyasi yerleşmenin hızlandığı tarihsel bağlam içinde değerlendirmek gerekir.",
    highlights: [
      "1063'te tahta geçti; 1072'de öldürüldü.",
      "1071 Malazgirt Zaferi onun hükümdarlığı sırasında kazanıldı.",
      "Nizâmülmülk, hükümdarlığı boyunca önde gelen vezir ve devlet yöneticisiydi."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Alparslan", url: "https://islamansiklopedisi.org.tr/alparslan" },
      { title: "TDV İslâm Ansiklopedisi — Selçuklular", url: "https://islamansiklopedisi.org.tr/selcuklular" }
    ]
  },
  {
    slug: "nizamulmulk",
    name: "Nizâmülmülk",
    epithet: "Büyük Selçuklu veziri ve siyaset yazarı",
    role: "Devlet adamı",
    state: "Büyük Selçuklu Devleti",
    period: "11. yüzyıl",
    category: "Türk-İslam tarihi",
    summary: "Nizâmülmülk, Tuğrul Bey'in son döneminden başlayarak Alp Arslan ve Melikşah zamanlarında Selçuklu yönetiminde etkili oldu. Maliye, idare, askerî düzen ve eğitim kurumları alanındaki çalışmalarıyla devletin kurumsallaşmasında rol oynadı.",
    significance: "Siyasetnâme geleneği ve Nizâmiye medreseleriyle ilişkilendirilen faaliyetleri, Selçuklu devlet yapısını yalnız savaşlar üzerinden değil kurumlar ve eğitim tarihi üzerinden de incelemeyi sağlar.",
    highlights: [
      "Alp Arslan döneminde vezirliğe getirildi ve Melikşah döneminde görevini sürdürdü.",
      "Nizâmiye medreselerinin kuruluş ve gelişmesinde etkili oldu.",
      "Siyasetnâme adlı eseri hükümdarlık, adalet ve idare konularını işler."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Nizâmülmülk", url: "https://islamansiklopedisi.org.tr/nizamulmulk" },
      { title: "TDV İslâm Ansiklopedisi — Selçuklular", url: "https://islamansiklopedisi.org.tr/selcuklular" }
    ]
  },
  {
    slug: "selahaddin-eyyubi",
    name: "Selâhaddîn-i Eyyûbî",
    epithet: "Eyyûbî hanedanının kurucusu",
    role: "Hükümdar",
    state: "Eyyûbîler",
    period: "1171–1193",
    category: "Türk-İslam tarihi",
    summary: "Selâhaddîn-i Eyyûbî, Mısır'da Fâtımî hilâfetinin sona ermesinden sonra Eyyûbî hanedanını kurdu. Mısır ve Suriye merkezli siyasi gücü bir araya getirerek Haçlı devletleri karşısında etkili bir güç oluşturdu.",
    significance: "1187 Hıttîn Zaferi ve Kudüs'ün yeniden alınması, Orta Çağ Doğu Akdeniz tarihi ve Haçlı seferleri bağlamında öne çıkan gelişmelerdir.",
    highlights: [
      "1171'de Fâtımî hilâfetine son veren siyasi dönüşümün başında yer aldı.",
      "1187 Hıttîn Zaferi sonrasında Kudüs'ü yeniden aldı.",
      "1193'te vefatının ardından hâkimiyet alanları hanedan üyeleri arasında paylaşıldı."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Selâhaddîn-i Eyyûbî", url: "https://islamansiklopedisi.org.tr/selahaddin-i-eyyubi" }
    ]
  },
  {
    slug: "fatih-sultan-mehmed",
    name: "Fatih Sultan Mehmed",
    epithet: "İstanbul'un fâtihi",
    role: "Hükümdar",
    state: "Osmanlı Devleti",
    period: "1444–1446 · 1451–1481",
    category: "Osmanlı tarihi",
    summary: "II. Mehmed, 1453'te İstanbul'u fethederek Bizans İmparatorluğu'na son verdi ve Osmanlı başkentini İstanbul'a taşıdı. İkinci saltanatı boyunca merkezî otoriteyi güçlendiren düzenlemeler, yeni fetihler ve imparatorluk idaresini geliştiren adımlar attı.",
    significance: "İstanbul'un fethi yalnız bir askerî başarı değil; başkent, ticaret, diplomasi ve imparatorluk yönetiminin yeniden şekillenmesi bakımından da önemlidir.",
    highlights: [
      "İki ayrı saltanat dönemi vardır: 1444–1446 ve 1451–1481.",
      "İstanbul 29 Mayıs 1453'te fethedildi.",
      "Fetih sonrasında iskân, imar ve farklı toplulukların şehir hayatına katılımı için politikalar izlendi."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Mehmed II", url: "https://islamansiklopedisi.org.tr/mehmed-ii" },
      { title: "Türk Tarih Kurumu — Osmanlı Padişahları", url: "https://ttk.gov.tr/osmanli-padisahlari/" }
    ]
  },
  {
    slug: "kanuni-sultan-suleyman",
    name: "Kanûnî Sultan Süleyman",
    epithet: "Osmanlı'nın klasik dönem hükümdarı",
    role: "Hükümdar",
    state: "Osmanlı Devleti",
    period: "1520–1566",
    category: "Osmanlı tarihi",
    summary: "I. Süleyman döneminde Osmanlı Devleti, Avrupa, Akdeniz, Orta Doğu ve Kuzey Afrika'da geniş bir siyasi ve askerî etki alanına ulaştı. Hükümdarlığı, kanun düzenlemeleri, diplomasi, mimari ve kültür hayatındaki gelişmelerle birlikte değerlendirilir.",
    significance: "Kanûnî dönemi Osmanlı gücünün zirvesi olarak sıkça anılsa da bu güç; hükümdarın yanı sıra maliye, bürokrasi, ordu, donanma ve yerel idare kurumlarının birlikte çalışmasıyla açıklanmalıdır.",
    highlights: [
      "1520–1566 arasında hüküm sürdü.",
      "Belgrad, Rodos, Mohaç ve Irakeyn seferleri döneminin önemli askerî gelişmeleridir.",
      "Kanun düzenlemeleri ve diplomatik ilişkiler klasik dönem devlet yapısının anlaşılmasına yardımcı olur."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Süleyman I", url: "https://islamansiklopedisi.org.tr/suleyman-i" },
      { title: "TDV İslâm Ansiklopedisi — Osmanlılar", url: "https://islamansiklopedisi.org.tr/osmanlilar" }
    ]
  },
  {
    slug: "alaeddin-keykubad",
    name: "I. Alâeddin Keykubad",
    epithet: "Türkiye Selçuklularının zirve dönemi hükümdarı",
    role: "Hükümdar",
    state: "Türkiye Selçuklu Devleti",
    period: "1220–1237",
    category: "Anadolu tarihi",
    summary: "I. Alâeddin Keykubad, Türkiye Selçuklu Devleti'nin askerî, iktisadî ve diplomatik gücünü artırdı. Alanya'nın alınması ve tersane kurulması, Anadolu'nun Akdeniz ticareti ve deniz gücü bakımından önemini gösterir.",
    significance: "TDV İslâm Ansiklopedisi, Keykubad dönemini Türkiye Selçuklu Devleti'nin en güçlü safhası olarak değerlendirir. Bu dönem, Anadolu'da şehirleşme, ticaret güvenliği ve savunma yapılarıyla birlikte incelenebilir.",
    highlights: [
      "1220–1237 arasında hüküm sürdü.",
      "Alanya'nın fethi ve tersane faaliyetleri Akdeniz yönündeki siyaseti güçlendirdi.",
      "Yassıçemen Savaşı 1230'da onun döneminde gerçekleşti."
    ],
    sources: [
      { title: "TDV İslâm Ansiklopedisi — Keykubad I", url: "https://islamansiklopedisi.org.tr/keykubad-i" },
      { title: "TDV İslâm Ansiklopedisi — Selçuklular", url: "https://islamansiklopedisi.org.tr/selcuklular" }
    ]
  },
  {
    slug: "mustafa-kemal-ataturk",
    name: "Mustafa Kemal Atatürk",
    epithet: "Türkiye Cumhuriyeti'nin kurucu önderi",
    role: "Kurucu lider",
    state: "Türkiye Cumhuriyeti",
    period: "1881–1938",
    category: "Cumhuriyet tarihi",
    summary: "Mustafa Kemal Atatürk, Millî Mücadele'nin askerî ve siyasi liderliğini üstlendi; 23 Nisan 1920'de açılan TBMM etrafında millî egemenliğe dayalı yeni devletin kurulma sürecine öncülük etti. 29 Ekim 1923'te Cumhuriyet ilan edildi ve Atatürk ilk cumhurbaşkanı seçildi.",
    significance: "Atatürk dönemi, bağımsızlık savaşı, devlet kuruluşu, hukuk ve eğitim reformları ile dış politika başlıkları bir arada ele alınarak incelenmelidir.",
    highlights: [
      "19 Mayıs 1919, Millî Mücadele'nin başlangıç sürecinde simgesel bir dönüm noktasıdır.",
      "TBMM 23 Nisan 1920'de açıldı; Cumhuriyet 29 Ekim 1923'te ilan edildi.",
      "Atatürk 1923–1938 arasında cumhurbaşkanlığı yaptı."
    ],
    sources: [
      { title: "Atatürk Araştırma Merkezi — Atatürk'ün Üstün Kişiliği", url: "https://atam.gov.tr/ataturkun-ustun-kisiligi/" },
      { title: "Atatürk Araştırma Merkezi — Cumhuriyetin Kurucusu Atatürk", url: "https://atam.gov.tr/wp-content/uploads/2023/10/TURKIYE-CUMHURIYETI-TARIHI-2a-1.pdf" }
    ]
  }
];

export const HISTORY_LEADER_RULER_LINKS: Record<string, string> = {
  "asya-hun:teoman": "teoman",
  "asya-hun:mete-han": "mete-han",
  "gokturk:bumin-kagan": "bumin-kagan",
  "ii-gokturk:bilge-kagan": "bilge-kagan",
  "buyuk-selcuklu:tugrul-bey": "tugrul-bey",
  "buyuk-selcuklu:alp-arslan": "alp-arslan",
  "turkiye-selcuklu:keykubad-i": "alaeddin-keykubad",
  "osmanli:mehmed-ii": "fatih-sultan-mehmed",
  "osmanli:suleyman-i": "kanuni-sultan-suleyman"
};

export function getHistoryLeader(slug: string) {
  return HISTORY_LEADERS.find((leader) => leader.slug === slug) ?? null;
}
