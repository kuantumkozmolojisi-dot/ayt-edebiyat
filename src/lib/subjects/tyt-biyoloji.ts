export type BiologyTopic = {
  slug: string;
  title: string;
};

export type BiologyUnit = {
  slug: string;
  title: string;
  topics: BiologyTopic[];
};

/**
 * TYT Biology topic map, organized from OGM Materyal's
 * "Dört Dörtlük TYT Biyoloji" contents.
 *
 * This is a navigation taxonomy only. It does not imply that lesson
 * notes or questions have been reviewed/published.
 */
export const tytBiologyUnits: BiologyUnit[] = [
  {
    slug: "yasam-bilimi-biyoloji",
    title: "Yaşam Bilimi Biyoloji",
    topics: [
      { slug: "biyoloji-ve-canlilarin-ortak-ozellikleri", title: "Biyoloji ve Canlıların Ortak Özellikleri" },
      { slug: "inorganik-bilesikler", title: "İnorganik Bileşikler" },
      { slug: "organik-bilesikler", title: "Karbonhidratlar, Lipitler ve Proteinler" },
      { slug: "enzimler-vitaminler-hormonlar", title: "Enzimler, Vitaminler ve Hormonlar" },
      { slug: "nukleik-asitler-atp", title: "Nükleik Asitler ve ATP" }
    ]
  },
  {
    slug: "hucre",
    title: "Hücre",
    topics: [
      { slug: "hucrenin-yapisi-ve-kisimlari", title: "Hücrenin Yapısı ve Kısımları" },
      { slug: "hucre-zarindan-madde-gecisleri", title: "Hücre Zarından Madde Geçişleri ve Bilimsel Yöntem" }
    ]
  },
  {
    slug: "canlilar-dunyasi",
    title: "Canlılar Dünyası",
    topics: [
      { slug: "canlilarin-cesitliligi-ve-siniflandirilmasi", title: "Canlıların Çeşitliliği ve Sınıflandırılması" },
      { slug: "canli-alemleri-ve-virusler", title: "Canlı Âlemleri ve Virüsler" }
    ]
  },
  {
    slug: "hucre-bolunmeleri",
    title: "Hücre Bölünmeleri",
    topics: [
      { slug: "mitoz-ve-eseysiz-ureme", title: "Mitoz ve Eşeysiz Üreme" },
      { slug: "mayoz-ve-eseyli-ureme", title: "Mayoz ve Eşeyli Üreme" }
    ]
  },
  {
    slug: "kalitimin-genel-ilkeleri",
    title: "Kalıtımın Genel İlkeleri",
    topics: [
      { slug: "mendel-ilkeleri-ve-caprazlamalar", title: "Kalıtımın Genel Esasları ve Mendel İlkeleri" },
      { slug: "es-baskinlik-cok-allelilik-kan-gruplari", title: "Eş Baskınlık, Çok Alellilik ve Kan Grupları" },
      { slug: "eseye-bagli-kalitim-genetik-varyasyon", title: "Eşeye Bağlı Kalıtım ve Genetik Varyasyonlar" },
      { slug: "soyagaclari", title: "Soyağaçları" }
    ]
  },
  {
    slug: "ekosistem-ekolojisi",
    title: "Ekosistem Ekolojisi",
    topics: [
      { slug: "ekosistem-ekolojisi", title: "Ekosistem Ekolojisi" }
    ]
  },
  {
    slug: "cevre-ve-biyolojik-cesitlilik",
    title: "Güncel Çevre Sorunları",
    topics: [
      { slug: "guncel-cevre-sorunlari-ve-insan", title: "Güncel Çevre Sorunları ve İnsan" },
      { slug: "dogal-kaynaklar-ve-biyolojik-cesitlilik", title: "Doğal Kaynaklar ve Biyolojik Çeşitliliğin Korunması" }
    ]
  }
];

export const tytBiologyTopicCount = tytBiologyUnits.reduce(
  (total, unit) => total + unit.topics.length,
  0
);
