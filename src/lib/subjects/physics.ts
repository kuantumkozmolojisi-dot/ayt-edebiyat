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
          { slug: "fizige-yon-veren-bilim-insanlari", title: "Fiziğe Yön Veren Bilim İnsanları" },
          { slug: "fizik-ve-kariyer", title: "Fizik ve Kariyer Alanları" }
        ]
      },
      {
        slug: "kuvvet-ve-hareket",
        title: "2. Ünite · Kuvvet ve Hareket",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/11",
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
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/11",
        topics: [
          { slug: "basinc", title: "Basınç" },
          { slug: "sivilarda-basinc", title: "Sıvılarda Basınç" },
          { slug: "acik-hava-bas inci".replace(" ", ""), title: "Açık Hava Basıncı" },
          { slug: "kaldirma-kuvveti", title: "Kaldırma Kuvveti" },
          { slug: "bernoulli-ilkesi", title: "Bernoulli İlkesi" }
        ]
      },
      {
        slug: "enerji",
        title: "4. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/11",
        topics: [
          { slug: "ic-enerji-isi-ve-sicaklik", title: "İç Enerji, Isı ve Sıcaklık" },
          { slug: "oz-isi-ve-isi-sigasi", title: "Öz Isı ve Isı Sığası" },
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
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/12",
        topics: [
          { slug: "sabit-hizli-hareket", title: "Sabit Hızlı Hareket" },
          { slug: "bir-boyutta-sabit-ivmeli-hareket", title: "Bir Boyutta Sabit İvmeli Hareket" },
          { slug: "hareket-grafikleri", title: "Hareket Grafikleri" }
        ]
      },
      {
        slug: "enerji",
        title: "2. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/12",
        topics: [
          { slug: "is-enerji-ve-guc", title: "İş, Enerji ve Güç" },
          { slug: "enerji-bicimleri", title: "Enerji Biçimleri" },
          { slug: "mekanik-enerji", title: "Mekanik Enerji" },
          { slug: "enerjinin-korunumu", title: "Enerjinin Korunumu ve Dönüşümü" },
          { slug: "enerji-kaynaklari-ve-verim", title: "Enerji Kaynakları ve Verim" }
        ]
      },
      {
        slug: "elektrik",
        title: "3. Ünite · Elektrik",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/12",
        topics: [
          { slug: "elektrik-yukleri", title: "Elektrik Yükleri" },
          { slug: "elektrik-akimi", title: "Elektrik Akımı" },
          { slug: "ohm-yasasi", title: "Ohm Yasası" },
          { slug: "direnclerin-baglanmasi", title: "Dirençlerin Bağlanması" },
          { slug: "elektriksel-guc-ve-enerji", title: "Elektriksel Güç ve Enerji" },
          { slug: "elektrik-guvenligi", title: "Elektrik Güvenliği ve Topraklama" }
        ]
      },
      {
        slug: "dalgalar",
        title: "4. Ünite · Dalgalar",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/12",
        topics: [
          { slug: "dalga-temel-kavramlari", title: "Dalgaların Temel Kavramları" },
          { slug: "dalga-hizinin-bagimliligi", title: "Dalga Hızı ve Yayılma" },
          { slug: "dalgalarda-yansima-ve-kirilma", title: "Dalgalarda Yansıma ve Kırılma" },
          { slug: "rezonans-ve-deprem", title: "Rezonans ve Deprem Dalgaları" }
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
          { slug: "newton-hareket-yasalari", title: "Newton'ın Hareket Yasaları" },
          { slug: "sur tunme-kuvveti".replace(" ", ""), title: "Sürtünme Kuvveti" },
          { slug: "limit-hiz", title: "Limit Hız" },
          { slug: "cembersel-hareket", title: "Çembersel Hareket" }
        ]
      },
      {
        slug: "elektrik-ve-manyetizma",
        title: "2. Ünite · Elektrik ve Manyetizma",
        sourceUrl: "https://tymm.meb.gov.tr/fizik-dersi/unite/248",
        topics: [
          { slug: "elektrik-yukleri-ve-kuvvet", title: "Elektrik Yükleri ve Elektriksel Kuvvet" },
          { slug: "elektrik-alani-ve-potansiyel", title: "Elektrik Alanı ve Elektriksel Potansiyel" },
          { slug: "duzgun-elektrik-alan-ve-sigac", title: "Düzgün Elektrik Alan ve Sığaç" },
          { slug: "manyetik-alan-ve-kuvvet", title: "Manyetik Alan ve Manyetik Kuvvet" },
          { slug: "elektromanyetik-induklenme", title: "Elektromanyetik İndüklenme" },
          { slug: "alternatif-akim-ve-transformator", title: "Alternatif Akım ve Transformatör" }
        ]
      },
      {
        slug: "optik",
        title: "3. Ünite · Optik",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/13",
        topics: [
          { slug: "isik-siddeti-akisi-ve-aydinlanma", title: "Işık Şiddeti, Işık Akısı ve Aydınlanma" },
          { slug: "duzlem-aynalar", title: "Düzlem Aynalar" },
          { slug: "kuresel-aynalar", title: "Küresel Aynalar" },
          { slug: "isikta-kirilma", title: "Işıkta Kırılma ve Görünür Derinlik" },
          { slug: "fiber-optik-ve-prizmalar", title: "Fiber Optik ve Prizmalar" },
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
          { slug: "denge-ve-kutle-merkezi", title: "Denge, Kütle Merkezi ve Ağırlık Merkezi" },
          { slug: "itme-ve-momentum", title: "İtme ve Momentum" },
          { slug: "momentumun-korunumu", title: "Momentumun Korunumu" },
          { slug: "eylemsizlik-momenti", title: "Eylemsizlik Momenti" },
          { slug: "acisal-momentum", title: "Açısal Momentum" }
        ]
      },
      {
        slug: "enerji",
        title: "2. Ünite · Enerji",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/14",
        topics: [
          { slug: "yayda-esneklik-potansiyel-enerjisi", title: "Yayda Esneklik Potansiyel Enerjisi" },
          { slug: "sur tunme-kuvvetinin-yaptigi-is".replaceAll(" ", ""), title: "Sürtünme Kuvvetinin Yaptığı İş" },
          { slug: "enerjinin-korunumu-ve-verim", title: "Enerjinin Korunumu ve Verim" }
        ]
      },
      {
        slug: "dalgalar",
        title: "3. Ünite · Dalgalar",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/14",
        topics: [
          { slug: "su-dalgalarinda-kirinim", title: "Su Dalgalarında Kırınım" },
          { slug: "su-dalgalarinda-girisim", title: "Su Dalgalarında Girişim" },
          { slug: "isikta-girisim", title: "Işıkta Girişim" },
          { slug: "isikta-kirinim", title: "Işıkta Kırınım" },
          { slug: "doppler-olayi", title: "Doppler Olayı" },
          { slug: "elektromanyetik-dalgalar", title: "Elektromanyetik Dalgalar" }
        ]
      },
      {
        slug: "madde-ve-dogasi",
        title: "4. Ünite · Madde ve Doğası",
        sourceUrl: "https://tymm.meb.gov.tr/ogretim-programlari/fizik-dersi/14",
        topics: [
          { slug: "ozel-gorelilik", title: "Özel Görelilik" },
          { slug: "siyah-cisim-is imasi".replaceAll(" ", ""), title: "Siyah Cisim Işıması" },
          { slug: "fotoelektrik-olay", title: "Fotoelektrik Olay" },
          { slug: "compton-sacilmasi-ve-de-broglie", title: "Compton Saçılması ve de Broglie Dalgası" },
          { slug: "yari-iletkenlik-ve-super-iletkenlik", title: "Yarı İletkenlik ve Süper İletkenlik" },
          { slug: "modern-atom-teorisi-ve-nukleer-enerji", title: "Modern Atom Teorisi ve Nükleer Enerji" }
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
