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
  id: "9" | "10" | "11" | "12";
  title: string;
  exam: "TYT" | "AYT";
  description: string;
  sourceUrl: string;
  units: PhysicsUnit[];
};

/**
 * Physics topic map based on the current MEB Türkiye Yüzyılı Maarif Modeli
 * Physics curriculum. This file is a navigation taxonomy only; it does not
 * imply that lesson content or assessments have been written or published.
 */
export const physicsGrades: PhysicsGrade[] = [
  {
    id: "9",
    title: "9. Sınıf Fizik",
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
    title: "10. Sınıf Fizik",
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
    title: "11. Sınıf Fizik",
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
    title: "12. Sınıf Fizik",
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
  }
];

export const physicsTopicCount = physicsGrades.reduce(
  (total, grade) => total + grade.units.reduce(
    (unitTotal, unit) => unitTotal + unit.topics.length,
    0
  ),
  0
);
