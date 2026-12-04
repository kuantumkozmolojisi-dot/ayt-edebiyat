export type PhysicsTopic = {
  slug: string;
  title: string;
};

export type PhysicsUnit = {
  slug: string;
  title: string;
  topics: PhysicsTopic[];
  sourceUrl: string;
};

export type PhysicsGrade = {
  id: "9" | "10" | "11" | "12" | "yks-2027-tyt" | "yks-2027-ayt";
  levelLabel?: string;
  title: string;
  exam: "TYT" | "AYT";
  description: string;
  sourceUrl: string;
  units: PhysicsUnit[];
};

/**
 * School-study paths use the Türkiye Yüzyılı Maarif Modeli (TYMM).
 * Separate 2027 YKS paths use the previous 2018 MEB curriculum, because MEB
 * announced that TYMM-aligned YKS exams begin in 2028. The YKS paths are based
 * on the latest published 2026 TTKB exam-scope document and must be refreshed
 * if a 2027-specific scope document is published.
 */
export const physicsGrades: PhysicsGrade[] = [
  {
    id: "9",
    title: "9. Sınıf Fizik · TYMM",
    levelLabel: "TYMM · 9. SINIF",
    exam: "TYT",
    description: "Fizik bilimine giriş, hareket, akışkanlar ve enerji.",
    sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/11",
    units: [
      {
        slug: "fizik-bilimi-ve-kariyer-kesfi",
        title: "1. Ünite · Fizik Bilimi ve Kariyer Keşfi",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/43",
        topics: [
          { slug: "fizik-bilimi", title: "Fizik Bilimi" },
          { slug: "fizigin-alt-dallari", title: "Fiziğin Alt Dalları" },
          { slug: "fizige-yon-verenler", title: "Fizik Bilimine Yön Verenler" },
          { slug: "fizik-ile-ilgili-kariyer-kesfi", title: "Fizik Bilimi ile İlgili Kariyer Keşfi" }
        ]
      },
      {
        slug: "kuvvet-ve-hareket",
        title: "2. Ünite · Kuvvet ve Hareket",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/57",
        topics: [
          { slug: "temel-ve-turetilmis-nicelikler", title: "Temel ve Türetilmiş Nicelikler" },
          { slug: "skaler-ve-vektorel-nicelikler", title: "Skaler ve Vektörel Nicelikler" },
          { slug: "vektorler", title: "Vektörler" },
          { slug: "dogadaki-temel-kuvvetler", title: "Doğadaki Temel Kuvvetler" },
          { slug: "hareket-ve-hareket-turleri", title: "Hareket ve Hareket Türleri" }
        ]
      },
      {
        slug: "akiskanlar",
        title: "3. Ünite · Akışkanlar",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/65",
        topics: [
          { slug: "basinc", title: "Basınç" },
          { slug: "sivilarda-basinc", title: "Sıvılarda Basınç" },
          { slug: "acik-hava-basinci", title: "Açık Hava Basıncı" },
          { slug: "kaldirma-kuvveti", title: "Kaldırma Kuvveti" },
          { slug: "bernoulli-ilkesi", title: "Bernoulli İlkesi" }
        ]
      },
      {
        slug: "enerji",
        title: "4. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/82",
        topics: [
          { slug: "ic-enerji-isi-ve-sicaklik-arasindaki-iliski", title: "İç Enerji, Isı ve Sıcaklık Arasındaki İlişki" },
          { slug: "isi-oz-isi-isi-sigasi-ve-sicaklik-farki", title: "Isı, Öz Isı, Isı Sığası ve Sıcaklık Farkı Arasındaki İlişki" },
          { slug: "hal-degisimi", title: "Hâl Değişimi" },
          { slug: "isil-denge", title: "Isıl Denge" },
          { slug: "isi-aktarim-yollari", title: "Isı Aktarım Yolları" },
          { slug: "isi-iletim-hizi", title: "Isı İletim Hızı" }
        ]
      }
    ]
  },
  {
    id: "10",
    title: "10. Sınıf Fizik · TYMM",
    levelLabel: "TYMM · 10. SINIF",
    exam: "TYT",
    description: "Hareket, enerji, elektrik ve dalgalar.",
    sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/12",
    units: [
      {
        slug: "kuvvet-ve-hareket",
        title: "1. Ünite · Kuvvet ve Hareket",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/100",
        topics: [
          { slug: "sabit-hizli-hareket", title: "Sabit Hızlı Hareket" },
          { slug: "bir-boyutta-sabit-ivmeli-hareket", title: "Bir Boyutta Sabit İvmeli Hareket" }
        ]
      },
      {
        slug: "enerji",
        title: "2. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/108",
        topics: [
          { slug: "is-enerji-ve-guc", title: "İş, Enerji ve Güç" },
          { slug: "enerji-bicimleri", title: "Enerji Biçimleri" },
          { slug: "mekanik-enerji", title: "Mekanik Enerji" },
          { slug: "enerji-kaynaklari", title: "Enerji Kaynakları" }
        ]
      },
      {
        slug: "elektrik",
        title: "3. Ünite · Elektrik",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/111",
        topics: [
          { slug: "basit-elektrik-devreleri", title: "Basit Elektrik Devreleri" },
          { slug: "elektrik-akimi", title: "Elektrik Akımı" },
          { slug: "ohm-yasasi", title: "Ohm Yasası" },
          { slug: "direnclerin-baglanmasi", title: "Dirençlerin Bağlanması" },
          { slug: "ureteclerin-baglanmasi", title: "Üreteçlerin Bağlanması" },
          { slug: "elektrik-akimi-tehlikelerine-karsi-onlemler", title: "Elektrik Akımının Oluşturabileceği Tehlikelere Karşı Alınması Gereken Önlemler" },
          { slug: "topraklamanin-onemi", title: "Topraklamanın Önemi" }
        ]
      },
      {
        slug: "dalgalar",
        title: "4. Ünite · Dalgalar",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/122",
        topics: [
          { slug: "periyodik-hareketler", title: "Periyodik Hareketler" },
          { slug: "dalgalarin-temel-kavramlari", title: "Dalgaların Temel Kavramları" },
          { slug: "dalgalarin-siniflandirilmasi", title: "Dalgaların Sınıflandırılması" },
          { slug: "dalga-yayilma-suratini-etkileyen-etmenler", title: "Dalgaların Yayılma Süratini Etkileyen Etmenler" },
          { slug: "su-dalgalarinda-yansima-ve-kirilma", title: "Su Dalgalarında Yansıma ve Kırılma" },
          { slug: "rezonans-ve-deprem", title: "Rezonans ve Deprem" }
        ]
      }
    ]
  },
  {
    id: "11",
    title: "11. Sınıf Fizik · TYMM",
    levelLabel: "TYMM · 11. SINIF",
    exam: "AYT",
    description: "Dinamik, elektrik ve manyetizma ile optik.",
    sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/13",
    units: [
      {
        slug: "kuvvet-ve-hareket",
        title: "1. Ünite · Kuvvet ve Hareket",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/243",
        topics: [
          { slug: "serbest-dusme", title: "Serbest Düşme" },
          { slug: "iki-boyutta-sabit-ivmeli-hareket", title: "İki Boyutta Sabit İvmeli Hareket" },
          { slug: "newton-hareket-yasalari", title: "Newton Hareket Yasaları" },
          { slug: "surtunme-kuvveti", title: "Sürtünme Kuvveti" },
          { slug: "limit-hiz", title: "Limit Hız" },
          { slug: "cembersel-hareket", title: "Çembersel Hareket" }
        ]
      },
      {
        slug: "elektrik-ve-manyetizma",
        title: "2. Ünite · Elektrik ve Manyetizma",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/248",
        topics: [
          { slug: "elektriksel-kuvvet-ve-elektriksel-alan", title: "Elektriksel Kuvvet ve Elektriksel Alan" },
          { slug: "manyetik-alan-ve-manyetik-kuvvet", title: "Manyetik Alan ve Manyetik Kuvvet" },
          { slug: "induksiyon-akimi", title: "İndüksiyon Akımı" },
          { slug: "transformatorler", title: "Transformatörler" }
        ]
      },
      {
        slug: "optik",
        title: "3. Ünite · Optik",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/259",
        topics: [
          { slug: "isik-siddeti-isik-akisi-ve-aydinlanma", title: "Işık Şiddeti, Işık Akısı ve Aydınlanma" },
          { slug: "duzlem-aynalar", title: "Düzlem Aynalar" },
          { slug: "kuresel-aynalar", title: "Küresel Aynalar" },
          { slug: "kirilma", title: "Kırılma" },
          { slug: "gorunur-derinlik", title: "Görünür Derinlik" },
          { slug: "fiber-optik", title: "Fiber Optik" },
          { slug: "prizmalar", title: "Prizmalar" },
          { slug: "mercekler", title: "Mercekler" }
        ]
      }
    ]
  },
  {
    id: "12",
    title: "12. Sınıf Fizik · TYMM (2028+)",
    levelLabel: "TYMM · 2028+ YKS",
    exam: "AYT",
    description: "Momentum, enerji, dalga mekaniği ve modern fizik.",
    sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/14",
    units: [
      {
        slug: "kuvvet-ve-hareket",
        title: "1. Ünite · Kuvvet ve Hareket",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/266",
        topics: [
          { slug: "tork", title: "Tork" },
          { slug: "denge", title: "Denge" },
          { slug: "itme-ve-momentum", title: "İtme (İmpuls) ve Momentum" },
          { slug: "momentumun-korunumu", title: "Momentumun Korunumu" },
          { slug: "eylemsizlik-momenti", title: "Eylemsizlik Momenti" },
          { slug: "acisal-momentum", title: "Açısal Momentum" }
        ]
      },
      {
        slug: "enerji",
        title: "2. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/268",
        topics: [
          { slug: "yay-sabiti", title: "Yay Sabiti" },
          { slug: "yayin-esneklik-potansiyel-enerjisi", title: "Yayın Esneklik Potansiyel Enerjisi" },
          { slug: "surtunme-kuvvetinin-yaptigi-is", title: "Sürtünme Kuvvetinin Yaptığı İş" },
          { slug: "enerjinin-korunumu", title: "Enerjinin Korunumu" },
          { slug: "verim", title: "Verim" }
        ]
      },
      {
        slug: "dalgalar",
        title: "3. Ünite · Dalgalar",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/273",
        topics: [
          { slug: "su-dalgalarinda-kirinim", title: "Su Dalgalarında Kırınım" },
          { slug: "isikta-kirinim", title: "Işıkta Kırınım" },
          { slug: "su-dalgalarinda-girisim", title: "Su Dalgalarında Girişim" },
          { slug: "isikta-girisim", title: "Işıkta Girişim" },
          { slug: "elektromanyetik-dalgalar", title: "Elektromanyetik Dalgalar" },
          { slug: "isik-renkleri", title: "Işık Renkleri" },
          { slug: "dalga-kullanilan-cihazlar", title: "Mekanik veya Elektromanyetik Dalgaların Kullanıldığı Cihazlar" }
        ]
      },
      {
        slug: "madde-ve-dogasi",
        title: "4. Ünite · Madde ve Doğası",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/279",
        topics: [
          { slug: "siyah-cisim-isimasi", title: "Siyah Cisim Işıması" },
          { slug: "fotoelektrik-etki", title: "Fotoelektrik Etki" },
          { slug: "yari-iletkenlik", title: "Yarı İletkenlik" },
          { slug: "super-iletkenlik", title: "Süper İletkenlik" },
          { slug: "standart-model", title: "Standart Model" },
          { slug: "modern-atom-teorisi", title: "Modern Atom Teorisi" },
          { slug: "nukleer-enerji", title: "Nükleer Enerji" }
        ]
      }
    ]
  },
  {
    "id": "yks-2027-tyt",
    "title": "2027 YKS · TYT Fizik",
    "levelLabel": "2018 MEB PROGRAMI · TYT",
    "exam": "TYT",
    "description": "2027 YKS hazırlığı için 2018 MEB fizik programının 9. ve 10. sınıf üniteleri. Son yayımlanan resmî sınav kazanım belgesi esas alınmıştır.",
    "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf",
    "units": [
      {
        "slug": "yks-9-fizik-bilimine-giris",
        "title": "9.1 · Fizik Bilimine Giriş",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=155",
        "topics": [
          {
            "slug": "yks-2027-tyt-fizik-bilimine-giris",
            "title": "Fizik Bilimine Giriş"
          }
        ]
      },
      {
        "slug": "yks-9-madde-ve-ozellikleri",
        "title": "9.2 · Madde ve Özellikleri",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=156",
        "topics": [
          {
            "slug": "yks-2027-tyt-madde-ve-ozellikleri",
            "title": "Madde ve Özellikleri"
          }
        ]
      },
      {
        "slug": "yks-9-hareket-ve-kuvvet",
        "title": "9.3 · Hareket ve Kuvvet",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=157",
        "topics": [
          {
            "slug": "yks-2027-tyt-hareket-ve-kuvvet",
            "title": "Hareket ve Kuvvet"
          }
        ]
      },
      {
        "slug": "yks-9-enerji",
        "title": "9.4 · Enerji",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=158",
        "topics": [
          {
            "slug": "yks-2027-tyt-enerji",
            "title": "Enerji"
          }
        ]
      },
      {
        "slug": "yks-9-isi-ve-sicaklik",
        "title": "9.5 · Isı ve Sıcaklık",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=159",
        "topics": [
          {
            "slug": "yks-2027-tyt-isi-ve-sicaklik",
            "title": "Isı ve Sıcaklık"
          }
        ]
      },
      {
        "slug": "yks-9-elektrostatik",
        "title": "9.6 · Elektrostatik",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=160",
        "topics": [
          {
            "slug": "yks-2027-tyt-elektrostatik",
            "title": "Elektrostatik"
          }
        ]
      },
      {
        "slug": "yks-10-elektrik-ve-manyetizma",
        "title": "10.1 · Elektrik ve Manyetizma",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=161",
        "topics": [
          {
            "slug": "yks-2027-tyt-elektrik-ve-manyetizma",
            "title": "Elektrik ve Manyetizma"
          }
        ]
      },
      {
        "slug": "yks-10-basinc-ve-kaldirma",
        "title": "10.2 · Basınç ve Kaldırma Kuvveti",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=163",
        "topics": [
          {
            "slug": "yks-2027-tyt-basinc-ve-kaldirma-kuvveti",
            "title": "Basınç ve Kaldırma Kuvveti"
          }
        ]
      },
      {
        "slug": "yks-10-dalgalar",
        "title": "10.3 · Dalgalar",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=164",
        "topics": [
          {
            "slug": "yks-2027-tyt-dalgalar",
            "title": "Dalgalar"
          }
        ]
      },
      {
        "slug": "yks-10-optik",
        "title": "10.4 · Optik",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=165",
        "topics": [
          {
            "slug": "yks-2027-tyt-optik",
            "title": "Optik"
          }
        ]
      }
    ]
  },
  {
    "id": "yks-2027-ayt",
    "title": "2027 YKS · AYT Fizik",
    "levelLabel": "2018 MEB PROGRAMI · AYT",
    "exam": "AYT",
    "description": "2027 YKS hazırlığı için 2018 MEB fizik programının 11. ve 12. sınıf üniteleri. Son yayımlanan resmî sınav kazanım belgesi esas alınmıştır.",
    "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf",
    "units": [
      {
        "slug": "yks-11-kuvvet-ve-hareket",
        "title": "11.1 · Kuvvet ve Hareket",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=168",
        "topics": [
          {
            "slug": "yks-2027-ayt-kuvvet-ve-hareket",
            "title": "Kuvvet ve Hareket"
          }
        ]
      },
      {
        "slug": "yks-11-elektrik-ve-manyetizma",
        "title": "11.2 · Elektrik ve Manyetizma",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=171",
        "topics": [
          {
            "slug": "yks-2027-ayt-elektrik-ve-manyetizma",
            "title": "Elektrik ve Manyetizma"
          }
        ]
      },
      {
        "slug": "yks-12-cembersel-hareket",
        "title": "12.1 · Çembersel Hareket",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=174",
        "topics": [
          {
            "slug": "yks-2027-ayt-cembersel-hareket",
            "title": "Çembersel Hareket"
          }
        ]
      },
      {
        "slug": "yks-12-basit-harmonik-hareket",
        "title": "12.2 · Basit Harmonik Hareket",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=176",
        "topics": [
          {
            "slug": "yks-2027-ayt-basit-harmonik-hareket",
            "title": "Basit Harmonik Hareket"
          }
        ]
      },
      {
        "slug": "yks-12-dalga-mekanigi",
        "title": "12.3 · Dalga Mekaniği",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=177",
        "topics": [
          {
            "slug": "yks-2027-ayt-dalga-mekanigi",
            "title": "Dalga Mekaniği"
          }
        ]
      },
      {
        "slug": "yks-12-atom-fizigi-ve-radyoaktivite",
        "title": "12.4 · Atom Fiziğine Giriş ve Radyoaktivite",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=178",
        "topics": [
          {
            "slug": "yks-2027-ayt-atom-fizigi-ve-radyoaktivite",
            "title": "Atom Fiziğine Giriş ve Radyoaktivite"
          }
        ]
      },
      {
        "slug": "yks-12-modern-fizik",
        "title": "12.5 · Modern Fizik",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=179",
        "topics": [
          {
            "slug": "yks-2027-ayt-modern-fizik",
            "title": "Modern Fizik"
          }
        ]
      },
      {
        "slug": "yks-12-modern-fizik-teknoloji",
        "title": "12.6 · Modern Fiziğin Teknolojideki Uygulamaları",
        "sourceUrl": "https://ttkb.meb.gov.tr/meb_iys_dosyalar/2025_11/26164023_2026_yks.pdf#page=180",
        "topics": [
          {
            "slug": "yks-2027-ayt-modern-fizigin-teknolojideki-uygulamalari",
            "title": "Modern Fiziğin Teknolojideki Uygulamaları"
          }
        ]
      }
    ]
  }
];

export const physicsTopicCount = physicsGrades.reduce(
  (total, grade) => total + grade.units.reduce(
    (unitTotal, unit) => unitTotal + unit.topics.length,
    0
  ),
  0
);
