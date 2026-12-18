"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, BookOpen, Sparkles, ExternalLink, BookText, ListChecks, ChevronDown } from "lucide-react";
import { spellingEntries } from "./spelling-data";
import { confusionEntries } from "./spelling-confusions";

type WordEntry = {
  correct: string;
  sources: string[];
  priority: boolean;
  meanings?: string[];
};
type TdkLookupResult = {
  word: string;
  partOfSpeech: string;
  meanings: Array<{ meaning: string; example: string; exampleAuthor: string }>;
};
type TdkLookupState = {
  query: string;
  status: "idle" | "loading" | "ready" | "error";
  results: TdkLookupResult[];
};
type RuleEntry = {
  id: string;
  category: string;
  title: string;
  summary: string;
  examples: string[];
  note: string;
};
type ConfusionEntry = {
  id: string;
  category: "Yazım" | "Anlam";
  wrongForms?: string[];
  correctForm?: string;
  relatedTerms?: string[];
  sourceTitle: string;
  sourceUrl: string;
  note?: string;
  sampleSize?: number;
  correctCount?: number;
  confusedCount?: number;
};
type ViewMode = "words" | "confusions" | "rules";

const wordEntries: WordEntry[] = spellingEntries as WordEntry[];
const verifiedConfusions: ConfusionEntry[] = confusionEntries as ConfusionEntry[];
const ruleEntries: RuleEntry[] = [
  {
    "id": "alphabet",
    "category": "Ses, harf ve alfabe",
    "title": "Türk alfabesi ve harflerin yazımı",
    "summary": "Türk alfabesi 29 harften oluşur. Büyük-küçük harf eşleşmelerini ve Türkçeye özgü I/İ ayrımını doğru kullan.",
    "examples": [
      "I → ı: ışık, ılık",
      "İ → i: incelik, İzmir",
      "Ç, Ğ, Ö, Ş, Ü harflerini atlama."
    ],
    "note": "Özel adları ve kısaltmaları yazarken büyük-küçük harf biçimini koru."
  },
  {
    "id": "sounds",
    "category": "Ses, harf ve alfabe",
    "title": "Ünlü uyumu ve eklerin yazılışı",
    "summary": "Ekler çoğu zaman kelimenin son ünlüsüne ve son sesine göre biçimlenir. Büyük ünlü uyumu kalınlık-incelik, küçük ünlü uyumu düzlük-yuvarlaklık ilişkisine dayanır.",
    "examples": [
      "kitap + -da → kitapta",
      "ev + -de → evde",
      "ağaç + -ı → ağacı",
      "burun + -u → burnu"
    ],
    "note": "Her kelime ses uyumuna eksiksiz uymaz; yerleşik istisnalar sözlükten kontrol edilir."
  },
  {
    "id": "de",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan de / da ayrı yazılır",
    "summary": "“Dahi, bile” anlamındaki de/da ayrı yazılır; kendinden önceki kelimeye kesme işaretiyle bağlanmaz. Bağlaç asla te/ta biçimine dönüşmez.",
    "examples": [
      "Ben de geliyorum.",
      "Kitabı da okudum.",
      "Gidip de görmelisin.",
      "Ya da"
    ],
    "note": "“Evde kaldım.” cümlesindeki -de ise bulunma hâli ekidir ve bitişik yazılır."
  },
  {
    "id": "locative",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bulunma hâli eki -da / -de / -ta / -te bitişik",
    "summary": "Bir yerde bulunma anlamı veren hâl eki kelimeye bitişik yazılır. Ünsüz benzeşmesi nedeniyle -ta/-te biçimi kullanılabilir.",
    "examples": [
      "okulda, evde, sınıfta, sokakta",
      "Ankara'da yaşıyor.",
      "Kitapta bu bilgi var."
    ],
    "note": "Bağlaç ve ek ayrımını anlam üzerinden yap: “Ben de” ayrı, “bende” bitişik yazılır."
  },
  {
    "id": "ki",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Bağlaç olan ki genellikle ayrı yazılır",
    "summary": "Cümleleri veya yargıları bağlayan ki ayrı yazılır. Kalıplaşmış bazı örnekler bitişiktir.",
    "examples": [
      "Biliyorum ki başaracaksın.",
      "Demek ki doğruymuş.",
      "Kaldı ki bunu konuştuk.",
      "Bitişik istisnalar: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki."
    ],
    "note": "İlgi zamiri ve sıfat yapan -ki eki bitişiktir: benimki, evdeki, dünkü."
  },
  {
    "id": "question",
    "category": "Bazı kelime ve eklerin yazılışı",
    "title": "Soru eki mı / mi / mu / mü ayrı yazılır",
    "summary": "Soru eki kendinden önceki kelimeden ayrı yazılır. Sonrasına gelen kişi veya zaman eki soru ekine bitişir.",
    "examples": [
      "Gelecek misin?",
      "Biliyor muyuz?",
      "Çocuk muyum?",
      "Gelecek miydi?",
      "Vaz mı geçtin?"
    ],
    "note": "Soru dışında pekiştirme ve bazı kalıplaşmış kullanımlarda da ayrı yazılır: Güzel mi güzel!"
  },
  {
    "id": "compound-attached",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda bitişik yazılır?",
    "summary": "Birleşme sırasında ses düşmesi, ses türemesi veya ses değişmesi olursa kelimeler genellikle bitişik yazılır. İkinci unsur anlam değişmesine uğradığında da bitişik yazım görülebilir.",
    "examples": [
      "pazar ertesi → pazartesi",
      "ne için → niçin",
      "af + etmek → affetmek",
      "his + etmek → hissetmek",
      "aslan + ağzı → aslanağzı"
    ],
    "note": "Bu başlıkta kuralın istisnaları vardır; birleşik kelimenin TDK yazımı ayrıca kontrol edilmelidir."
  },
  {
    "id": "compound-separated",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Birleşik kelimeler hangi durumlarda ayrı yazılır?",
    "summary": "Yardımcı fiille kurulan birleşik fiillerde ses düşmesi veya türemesi yoksa ayrı yazılır. Birleşme sırasında anlam değişikliği olmayan birçok tamlama da ayrı yazılır.",
    "examples": [
      "fark etmek, arz etmek, kabul etmek, not etmek",
      "yurt dışı, hafta içi, olağan dışı",
      "ön söz, ön yargı, art niyet, yan etki",
      "ana dili, ana bilim dalı"
    ],
    "note": "Birtakım “bazı” anlamında bitişik; bir takım “ekip/set” anlamında ayrı yazılır."
  },
  {
    "id": "redup",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "İkilemeler ve deyimler ayrı yazılır",
    "summary": "İkilemelerin ve deyimlerin kelimeleri ayrı yazılır. Araya noktalama veya ek getirilmesi bu temel yazımı değiştirmez.",
    "examples": [
      "baş başa, el ele, yan yana, iç içe",
      "art arda, peş peşe, ağır ağır",
      "çoluk çocuk, eski püskü, allak bullak",
      "göz atmak, kulak vermek, çam devirmek"
    ],
    "note": "Gözyaşı gibi anlamca kalıplaşmış bazı kelimeler ise bitişik yazılır; ikileme ile birleşik kelimeyi karıştırma."
  },
  {
    "id": "numbers",
    "category": "Sayıların yazılışı",
    "title": "Sayılar, tarih ve saatler",
    "summary": "Metinde sayılar harfle de yazılabilir. Saat, para, ölçü ve istatistiklerde rakam kullanımı yaygındır. Birden fazla kelimeden oluşan sayılar ayrı yazılır.",
    "examples": [
      "iki yüz elli, bin dokuz yüz",
      "17.30'da, 25 kilogram, 1.500 lira",
      "29 Ekim 1923",
      "Saat 09.15'te başlayacak."
    ],
    "note": "Rakamla yazılan sayılara gelen ekler kesme işaretiyle ayrılır: 2026'da, 8'inci."
  },
  {
    "id": "capital",
    "category": "Büyük harfler ve özel adlar",
    "title": "Büyük harflerin kullanıldığı yerler",
    "summary": "Cümle başları, kişi ve yer adları, kurum adları, millet ve dil adları, kitap ve eser adları ile belirli tarihî ve dinî adlar büyük harfle başlar.",
    "examples": [
      "Mustafa Kemal Atatürk",
      "Türkiye Büyük Millet Meclisi",
      "Türkçe, Türk, İstanbullu",
      "29 Ekim Cumhuriyet Bayramı",
      "Küçük Ağa romanı"
    ],
    "note": "Belirli bir tarihi bildiren ay ve gün adları büyük; genel kullanımda küçük yazılır: 5 Mayıs, mayıs ayında."
  },
  {
    "id": "apostrophe",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kesme işareti ve özel adlara gelen ekler",
    "summary": "Kişi ve yer adlarına gelen çekim ekleri kesmeyle ayrılır. Özel addan türeyen yapım ekleri ve kurum/kuruluş adlarına gelen ekler ise genel olarak kesmeyle ayrılmaz.",
    "examples": [
      "Ankara'ya, Ece'nin, Türkiye'de",
      "Türkçenin gelişimi",
      "Türk Dil Kurumuna başvurdu.",
      "TBMM'nin kararı"
    ],
    "note": "Kurum adlarının tam yazımında kesme kullanma: Türk Dil Kurumuna. Kısaltmalarda ek, kısaltmanın okunuşuna göre gelir."
  },
  {
    "id": "borrowed",
    "category": "Alıntı kelimeler ve özel adlar",
    "title": "Alıntı kelimeler ve yabancı özel adlar",
    "summary": "Türkçeye yerleşmiş alıntı kelimeler Türkçedeki kabul edilmiş yazımlarıyla yazılır. Yabancı özel adların yazımında dil ve ad türüne göre TDK'nin özel kuralları izlenir.",
    "examples": [
      "doküman, egzoz, laboratuvar",
      "orijinal, şoför, eşofman",
      "Yabancı özel adlarda özgün yazım veya Türkçe çevriyazı, dilin kuralına göre belirlenir."
    ],
    "note": "Telaffuza bakarak kendiliğinden yazım üretme; TDK Yazım Kılavuzu ve Güncel Türkçe Sözlük'e bak."
  },
  {
    "id": "capitalization",
    "category": "Büyük harfler ve özel adlar",
    "title": "Kurum, kuruluş, eser ve başlık adları",
    "summary": "Kurum ve kuruluşların tam adlarında kelimeler büyük harfle başlar. Eser adlarında özel ad niteliğindeki kelimelerin yazımı ve bağlaçların küçük yazımı korunur.",
    "examples": [
      "Türk Dil Kurumu",
      "Millî Eğitim Bakanlığı",
      "Suç ve Ceza",
      "Saatleri Ayarlama Enstitüsü"
    ],
    "note": "Eser adını yazarken kaynağın kabul ettiği özgün başlık biçimini esas al."
  },
  {
    "id": "punct",
    "category": "Noktalama işaretleri",
    "title": "Nokta, virgül, noktalı virgül ve iki nokta",
    "summary": "Nokta tamamlanmış cümleyi; virgül eş görevli sözleri ve ara sözleri; noktalı virgül kendi içinde virgül bulunan grupları; iki nokta açıklama veya örnekleri başlatır.",
    "examples": [
      "Bugün çalıştım.",
      "Elma, armut ve üzüm aldım.",
      "Kısa olanlar birinci grupta; uzun olanlar ikinci grupta.",
      "Şunu unutma: düzenli tekrar önemlidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül koyulmaz."
  },
  {
    "id": "punct2",
    "category": "Noktalama işaretleri",
    "title": "Soru, ünlem, üç nokta ve tırnak işaretleri",
    "summary": "Soru işareti soru cümlelerinde; ünlem duygu ve seslenmelerde; üç nokta tamamlanmamış anlatımda; tırnak işareti doğrudan alıntı ve özel vurguda kullanılır.",
    "examples": [
      "Nereye gidiyorsun?",
      "Ne güzel bir haber!",
      "Sana söyleyecektim ama…",
      "“Yurtta sulh, cihanda sulh.”"
    ],
    "note": "Soru ekiyle kurulan dolaylı anlatım cümlelerinin sonuna her zaman soru işareti konmaz."
  },
  {
    "id": "dash",
    "category": "Noktalama işaretleri",
    "title": "Kısa çizgi, uzun çizgi, eğik çizgi ve ayraç",
    "summary": "Çizgi türleri, eğik çizgi ve ayraç farklı işlevler taşır. Aralık, konuşma çizgisi, ara söz ve seçenek gösteriminde doğru işaret seçilmelidir.",
    "examples": [
      "Türkçe-Fransızca sözlük",
      "— Nereye gidiyorsun?",
      "2025/2026 eğitim yılı",
      "Açıklama (gerekirse) burada verilir."
    ],
    "note": "Kısa çizgi ile uzun çizgiyi aynı amaçta gelişigüzel kullanma."
  },
  {
    "id": "abbrev",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların yazılışı ve ek alması",
    "summary": "Kurum ve ülke adlarının büyük harfli kısaltmaları genellikle noktasız yazılır. Gelen ekin yazımı kısaltmanın okunuşuna göre belirlenir; yerleşik istisnalar vardır.",
    "examples": [
      "TBMM, TDK, UNESCO",
      "TDK'nin sözlüğü",
      "kg, cm, mm gibi birim simgeleri",
      "T.C. gibi gelenekleşmiş noktalı kısaltmalar"
    ],
    "note": "Bir kısaltmanın noktalı mı noktasız mı olduğu TDK Kısaltmalar Dizini'nden kontrol edilmelidir."
  },
  {
    "id": "symbols",
    "category": "Simgeler ve ölçü birimleri",
    "title": "Simgeler, ölçü birimleri ve yüzde işareti",
    "summary": "Uluslararası ölçü birimi simgeleri standart biçimleriyle yazılır. Sayı ile birim simgesi arasında boşluk bırakılır; simgeye Türkçe çokluk eki getirilmez.",
    "examples": [
      "5 kg, 12 cm, 20 km",
      "%25 (yüzde işareti sayıdan önce)",
      "20 °C (sayı ile derece simgesi arasında boşluk)"
    ],
    "note": "Birim simgelerinin büyük-küçük harfini değiştirme: m metre, km kilometre."
  },
  {
    "id": "hyphenation",
    "category": "Satır sonu ve heceleme",
    "title": "Heceleme ve satır sonunda kelime bölme",
    "summary": "Kelimeler hecelerine göre bölünür. Satır sonunda bölünen kelimenin bölündüğünü göstermek için kısa çizgi kullanılır; tek harf hece tek başına bırakılmaz.",
    "examples": [
      "öğ-ren-ci",
      "ki-tap-lık",
      "Türk-çe"
    ],
    "note": "Birleşik kelimeleri rastgele değil, hece yapısına uygun böl."
  },
  {
    "id": "emphasis",
    "category": "Birleşik kelimelerin yazılışı",
    "title": "Pekiştirmeli sözler bitişik yazılır",
    "summary": "Anlamı güçlendiren pekiştirmeli kelimeler bitişik yazılır. Pekiştirme biçimi kelimenin ses yapısına göre oluşur.",
    "examples": [
      "bembeyaz, masmavi, yemyeşil",
      "sapasağlam, dümdüz, paramparça",
      "çırılçıplak, sırılsıklam"
    ],
    "note": "Pekiştirmeli biçim ile ikileme yapısını karıştırma: masmavi bitişik, mavi mavi ayrı yazılır."
  },
  {
    "id": "dates",
    "category": "Sayıların yazılışı",
    "title": "Tarih, gün, ay ve saat yazımı",
    "summary": "Belirli bir tarihi bildiren ay ve gün adları büyük harfle yazılır. Genel anlamda kullanılan gün ve ay adları küçük harfle başlar.",
    "examples": [
      "29 Ekim 1923",
      "23 Nisan Salı günü",
      "Sınav mayıs ayında yapılacak.",
      "Saat 09.30'da başlayacak."
    ],
    "note": "Rakamla yazılan tarihlere gelen ekler kesme işaretiyle ayrılır: 29 Ekim 1923'te."
  },
  {
    "id": "currency",
    "category": "Sayıların yazılışı",
    "title": "Para, ölçü, yüzde ve kesirler",
    "summary": "Para tutarı ve ölçülerde rakam tercih edilir. Ölçü birimi sayıya bitiştirilmez; yüzde işareti sayıdan önce gelir. Kesirler metin içinde harfle de yazılabilir.",
    "examples": [
      "1.250 lira, 3,5 metre",
      "%40 başarı oranı",
      "bir buçuk saat",
      "1/2 oranında"
    ],
    "note": "Ondalık ve binlik ayırıcıları aynı sayıda karıştırma; kurumun istediği biçimi koru."
  },
  {
    "id": "properdates",
    "category": "Büyük harfler ve özel adlar",
    "title": "Ay, gün, bayram ve tarihî olay adları",
    "summary": "Tarih bildiren gün ve ay adları, bayram adları ve belirli tarihî olay adları büyük harfle başlar. Genel kullanımlarda gün ve ay adları küçük yazılır.",
    "examples": [
      "15 Temmuz Demokrasi ve Millî Birlik Günü",
      "Ramazan Bayramı",
      "pazartesi günü görüşürüz",
      "nisan ayı yağışlı geçti"
    ],
    "note": "Tarih belirtilmeden kullanılan ay ve gün adlarını özel ad gibi büyük harfle başlatma."
  },
  {
    "id": "apostrophe2",
    "category": "Büyük harfler ve özel adlar",
    "title": "Özel adlarda kesme işaretinin kullanılmadığı durumlar",
    "summary": "Özel adlara getirilen yapım ekleri, çokluk ekleri ve bunlardan sonra gelen diğer ekler kesmeyle ayrılmaz. Kurum ve kuruluş adlarının tam yazımına gelen ekler de kesmeyle ayrılmaz.",
    "examples": [
      "Türkçe, Türkçenin, İstanbullu",
      "Türk Dil Kurumuna başvurdu.",
      "Ahmetler, Ankaralı"
    ],
    "note": "Özel adın yalın hâline gelen çekim ekleri ile türemiş kelimeyi ayırt et."
  },
  {
    "id": "period",
    "category": "Noktalama işaretleri",
    "title": "Nokta (.)",
    "summary": "Tamamlanmış cümlelerin sonuna, bazı kısaltmalara ve sıra sayılarını gösteren rakamlardan sonra konur.",
    "examples": [
      "Ders bitti.",
      "Dr., Prof.",
      "5. soru, 2. kat"
    ],
    "note": "Saat ve tarih yazımında noktanın görevini bağlama göre belirle."
  },
  {
    "id": "comma",
    "category": "Noktalama işaretleri",
    "title": "Virgül (,)",
    "summary": "Eş görevli kelime ve kelime gruplarını ayırır; sıralı cümleleri ve ara sözleri belirginleştirir.",
    "examples": [
      "Kalem, silgi, defter aldım.",
      "Evet, seni dinliyorum.",
      "Ankara, Türkiye'nin başkentidir."
    ],
    "note": "Özne ile yüklem arasına yalnızca uzun olduğu için virgül konmaz; ve/veya bağlacından önce gelişigüzel virgül kullanılmaz."
  },
  {
    "id": "semicolon",
    "category": "Noktalama işaretleri",
    "title": "Noktalı virgül (;)",
    "summary": "Kendi içinde virgül bulunan grupları birbirinden ayırır veya anlamca bağlı sıralı cümleleri belirginleştirir.",
    "examples": [
      "Erkekler mavi; kızlar kırmızı forma giydi.",
      "İzmir, Aydın, Muğla; Ankara, Konya, Kayseri."
    ],
    "note": "Virgülden daha güçlü, noktadan daha zayıf bir ayırma işlevi vardır."
  },
  {
    "id": "colon",
    "category": "Noktalama işaretleri",
    "title": "İki nokta (:)",
    "summary": "Açıklama, örnek veya doğrudan alıntıdan önce kullanılır.",
    "examples": [
      "Şunu unutma: düzenli çalış.",
      "Çantamda üç şey var: kitap, kalem, defter.",
      "Öğretmen şöyle dedi: “Tekrar yapın.”"
    ],
    "note": "İki noktadan sonra gelen ifade tam cümleyse büyük harfle başlayabilir."
  },
  {
    "id": "ellipsis",
    "category": "Noktalama işaretleri",
    "title": "Üç nokta (…) ve tırnak işaretleri",
    "summary": "Üç nokta tamamlanmamış veya devamı okuyucuya bırakılmış cümlelerde; tırnak işareti doğrudan alıntı ve özel olarak belirtilen ifadelerde kullanılır.",
    "examples": [
      "Bir gün yine karşılaşırız…",
      "“Hayatta en hakiki mürşit ilimdir.”",
      "Bu söze “özgürlük” adını verdi."
    ],
    "note": "Üç nokta üç adet nokta karakteriyle veya tek üç nokta işaretiyle gösterilir; art arda gereksiz nokta koyma."
  },
  {
    "id": "apostrophe3",
    "category": "Noktalama işaretleri",
    "title": "Kesme işareti (’)",
    "summary": "Özel adlara gelen çekim eklerini ve rakamlarla yazılan sayılara gelen ekleri ayırır. Kurum adlarının tam yazımına gelen eklerde kullanılmaz.",
    "examples": [
      "İstanbul'a, Ece'nin",
      "2026'da, 3'üncü",
      "Türk Dil Kurumuna"
    ],
    "note": "Kesme işaretini bağlaç olan de/da'dan önce veya sonra kullanma."
  },
  {
    "id": "quote",
    "category": "Noktalama işaretleri",
    "title": "Tırnak, tek tırnak ve ayraç işaretleri",
    "summary": "Tırnak doğrudan alıntıyı, tek tırnak alıntı içindeki alıntıyı, yay ayraç ek bilgiyi; köşeli ayraç ise metin içi açıklama ve eklemeleri gösterir.",
    "examples": [
      "“Yarın gelirim.” dedi.",
      "“Şair, ‘Söz gümüşse sükût altındır.’ der.”",
      "Ankara (başkent) İç Anadolu'dadır."
    ],
    "note": "Tırnak içine alınan cümlenin noktalama işaretlerini alıntının bütünlüğüne göre yerleştir."
  },
  {
    "id": "slash",
    "category": "Noktalama işaretleri",
    "title": "Eğik çizgi (/), kısa çizgi (-) ve uzun çizgi (—)",
    "summary": "Eğik çizgi seçenek, tarih ve bazı adreslerde; kısa çizgi satır sonu, heceleme ve aralık belirtmede; uzun çizgi konuşma çizgisi olarak kullanılabilir.",
    "examples": [
      "2025/2026 eğitim yılı",
      "Türkçe-İngilizce sözlük",
      "— Bugün geliyor musun?",
      "Ankara-İzmir yolu"
    ],
    "note": "Tarih, aralık ve konuşma çizgilerinde aynı işareti her amaç için kullanma."
  },
  {
    "id": "abbrev2",
    "category": "Kısaltmalar",
    "title": "Kısaltmaların ekleri",
    "summary": "Büyük harfli kısaltmalara gelen ekler genellikle son harfin okunuşuna göre yazılır. Küçük harfli kısaltmalarda kelimenin okunuşu esas alınır.",
    "examples": [
      "TBMM'nin, TDK'nin",
      "kg'dan, cm'yi",
      "NATO'da"
    ],
    "note": "Kısaltmanın kendisi noktalı veya noktasız olabilir; TDK Kısaltmalar Dizini'nden biçimini kontrol et."
  }
];
const alphabetOrder = ["0-9", ..."ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ"];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC");
}
function normalizeSearch(value: string) {
  return normalize(value)
    .replace(/[âá]/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u")
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/\s+/g, " ")
    .trim();
}

function editDistanceAtMost(a: string, b: string, maximum = 2) {
  if (Math.abs(a.length - b.length) > maximum) return maximum + 1;
  let previousPrevious: number[] | null = null;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let rowMinimum = i;
    for (let j = 1; j <= b.length; j += 1) {
      let distance = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && previousPrevious) {
        distance = Math.min(distance, previousPrevious[j - 2] + 1);
      }
      current[j] = distance;
      rowMinimum = Math.min(rowMinimum, distance);
    }
    if (rowMinimum > maximum) return maximum + 1;
    previousPrevious = previous;
    previous = current;
  }
  return previous[b.length];
}

function searchScore(source: string, query: string) {
  const value = normalizeSearch(source);
  if (!value || !query) return Number.POSITIVE_INFINITY;
  if (value === query) return 0;
  const tokens = value.split(" ");
  if (tokens.includes(query)) return 1;
  if (value.startsWith(query)) return 2;
  if (tokens.some((token) => token.startsWith(query))) return 3;
  if (value.includes(query)) return 4;
  const queryTokens = query.split(" ").filter(Boolean);
  if (queryTokens.length > 1 && queryTokens.every((token) => value.includes(token))) return 5;
  const distances = tokens.map((token) => editDistanceAtMost(token, query, 2));
  if (query.length >= 4 && distances.some((distance) => distance === 1)) return 6;
  if (query.length >= 6 && distances.some((distance) => distance === 2)) return 7;
  return Number.POSITIVE_INFINITY;
}
function letterOf(value: string) {
  const first = normalize(value)[0] ?? "";
  const letter = first.replace("â", "a").replace("î", "i").replace("û", "u");
  return /[0-9]/.test(letter) ? "0-9" : letter.toLocaleUpperCase("tr-TR");
}

export function SpellingGuide({ initialQuery = "", initialView = "words" }: { initialQuery?: string; initialView?: ViewMode }) {
  const [view, setView] = useState<ViewMode>(initialView);
  const [globalSearch, setGlobalSearch] = useState("");
  // Keep the mobile text field DOM-owned while the user types. This avoids
  // Android IME composition/cursor resets caused by a controlled value.
  const globalSearchInputRef = useRef<HTMLInputElement>(null);
  const [tdkLookup, setTdkLookup] = useState<TdkLookupState>({ query: "", status: "idle", results: [] });
  const [lookupSequence, setLookupSequence] = useState(0);
  const [wordQuery, setWordQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("A");
  const [visibleCount, setVisibleCount] = useState(24);
  const [confusionQuery, setConfusionQuery] = useState("");
  const [confusionCategory, setConfusionCategory] = useState("Tümü");
  const [confusionVisibleCount, setConfusionVisibleCount] = useState(18);
  const [ruleQuery, setRuleQuery] = useState("");
  const [ruleCategory, setRuleCategory] = useState("Tüm kurallar");
  useEffect(() => {
    const query = initialQuery.trim();
    if (!query) return;
    if (globalSearchInputRef.current) globalSearchInputRef.current.value = query;
    setGlobalSearch(query);
    setView(initialView);
    if (initialView === "confusions") setConfusionQuery(query);
    else {
      setWordQuery(query);
      setSelectedLetter(letterOf(query));
    }
    setVisibleCount(24);
  }, [initialQuery, initialView]);

  const availableLetters = useMemo(
    () => alphabetOrder.filter((letter) => wordEntries.some((entry) => letterOf(entry.correct) === letter)),
    []
  );
  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of wordEntries) {
      const letter = letterOf(entry.correct);
      counts.set(letter, (counts.get(letter) ?? 0) + 1);
    }
    return counts;
  }, []);
  const filteredWords = useMemo(() => {
    const q = normalizeSearch(wordQuery.trim());
    if (!q) {
      return wordEntries
        .filter((entry) => letterOf(entry.correct) === selectedLetter)
        .sort((a, b) => normalize(a.correct).localeCompare(normalize(b.correct), "tr"));
    }
    return wordEntries
      .map((entry) => ({ entry, score: searchScore(entry.correct, q) }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) =>
        a.score - b.score ||
        Number(b.entry.priority) - Number(a.entry.priority) ||
        normalizeSearch(a.entry.correct).localeCompare(normalizeSearch(b.entry.correct), "tr")
      )
      .map((item) => item.entry);
  }, [wordQuery, selectedLetter]);
  const visibleWords = filteredWords.slice(0, visibleCount);

  const filteredConfusions = useMemo(() => {
    const q = normalize(confusionQuery.trim());
    return verifiedConfusions.filter((entry) => {
      const categoryMatch = confusionCategory === "Tümü" || entry.category === confusionCategory;
      const searchable = normalize([
        entry.category,
        ...(entry.wrongForms ?? []),
        entry.correctForm ?? "",
        ...(entry.relatedTerms ?? []),
        entry.sourceTitle,
        entry.note ?? ""
      ].join(" "));
      return categoryMatch && (!q || searchable.includes(q));
    });
  }, [confusionQuery, confusionCategory]);
  const visibleConfusions = filteredConfusions.slice(0, confusionVisibleCount);

  const ruleCategories = useMemo(() => ["Tüm kurallar", ...Array.from(new Set(ruleEntries.map((rule)=>rule.category)))], []);
  const filteredRules = useMemo(() => {
    const q = normalize(ruleQuery.trim());
    return ruleEntries.filter((rule) => {
      const categoryMatch = ruleCategory === "Tüm kurallar" || rule.category === ruleCategory;
      const text = normalize([rule.category,rule.title,rule.summary,rule.note,...rule.examples].join(" "));
      return categoryMatch && (!q || text.includes(q));
    });
  }, [ruleQuery, ruleCategory]);

  const globalSearchResults = useMemo(() => {
    const q = normalizeSearch(globalSearch);
    if (q.length < 2) return { words: [], confusions: [], rules: [], total: 0 };

    const words = wordEntries
      .map((entry) => ({ entry, score: searchScore(entry.correct, q) }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) =>
        a.score - b.score ||
        Number(b.entry.priority) - Number(a.entry.priority) ||
        normalizeSearch(a.entry.correct).localeCompare(normalizeSearch(b.entry.correct), "tr")
      )
      .map((item) => item.entry);

    const confusions = verifiedConfusions
      .map((entry) => ({
        entry,
        score: searchScore([
          ...(entry.wrongForms ?? []),
          entry.correctForm ?? "",
          ...(entry.relatedTerms ?? []),
          entry.sourceTitle,
          entry.note ?? ""
        ].join(" "), q)
      }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) => a.score - b.score)
      .map((item) => item.entry);

    const rules = ruleEntries
      .map((rule) => ({
        rule,
        score: searchScore([rule.category, rule.title, rule.summary, rule.note, ...rule.examples].join(" "), q)
      }))
      .filter((item) => Number.isFinite(item.score))
      .sort((a, b) => a.score - b.score)
      .map((item) => item.rule);

    return { words, confusions, rules, total: words.length + confusions.length + rules.length };
  }, [globalSearch]);

  useEffect(() => {
    const query = globalSearch.trim();
    if (query.length < 2) {
      setTdkLookup({ query, status: "idle", results: [] });
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setTdkLookup({ query, status: "loading", results: [] });
      try {
        const response = await fetch(`/api/spelling-lookup?q=${encodeURIComponent(query)}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("TDK lookup failed");
        const payload = await response.json() as { results?: TdkLookupResult[] };
        setTdkLookup({
          query,
          status: "ready",
          results: Array.isArray(payload.results) ? payload.results : []
        });
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
        setTdkLookup({ query, status: "error", results: [] });
      }
    }, 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [globalSearch, lookupSequence]);

  const tdkLookupIsCurrent = tdkLookup.query === globalSearch.trim();
  const tdkStatus = tdkLookupIsCurrent ? tdkLookup.status : (globalSearch.trim().length >= 2 ? "loading" : "idle");
  const tdkResults = tdkLookupIsCurrent ? tdkLookup.results : [];
  const localMeaningEntry = wordEntries.find((entry) => normalize(entry.correct) === normalize(globalSearch.trim()));
  const showArchivedMeaning = Boolean(localMeaningEntry?.meanings?.length) && !tdkResults.some((result) => normalize(result.word) === normalize(localMeaningEntry?.correct ?? ""));

  const openGlobalWordResult = (word: string) => {
    setView("words");
    setSelectedLetter(letterOf(word));
    setWordQuery(word);
    setVisibleCount(24);
  };
  const openGlobalConfusionResult = (entry: ConfusionEntry) => {
    setView("confusions");
    setConfusionCategory("Tümü");
    setConfusionQuery(entry.correctForm ?? entry.wrongForms?.[0] ?? entry.relatedTerms?.[0] ?? globalSearch.trim());
    setConfusionVisibleCount(18);
  };
  const openGlobalRuleResult = (title: string) => {
    setView("rules");
    setRuleCategory("Tüm kurallar");
    setRuleQuery(title);
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-900 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Türkçe yazım merkezi</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Doğru yazımı bul, kuralı öğren.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Harf dizininden bir harf seç veya 1.500 kelime ve ifadede ara. Aradığın kelimenin TDK anlamını da aynı ekranda gör; yazım hatalarında yakın eşleşmelerden yararlan.</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Doğru yazım arşivi</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{wordEntries.length}</p>
            <p className="text-xs text-slate-500">Kaynaklarda listelenen doğru yazımlar</p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Çok karıştırılan kayıtlar</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{verifiedConfusions.length}</p>
            <p className="text-xs text-slate-500">Yanlış/doğru örnekleri ve anlam ayrımları</p>
          </div>
          <div className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Yazım kuralları</p>
            <p className="mt-1 text-3xl font-black text-violet-700 dark:text-violet-300">{ruleEntries.length}</p>
            <p className="text-xs text-slate-500">TDK yazım kurallarına dayalı konu kartları</p>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-violet-200 bg-white p-4 shadow-sm dark:border-violet-900 dark:bg-slate-900 sm:p-5" aria-label="Genel yazım araması">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <label htmlFor="spelling-global-search" className="block text-sm font-extrabold text-slate-950 dark:text-white">Aradığın kelimeyi yaz</label>
            <p className="mt-1 text-xs text-slate-500">Önce kendi yazım arşivimizde ara; TDK’de bulunan anlamı da aynı sayfada görüntüle.</p>
          </div>
          <span className="rounded-full bg-violet-50 px-3 py-1.5 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">Yazım + anlam</span>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const query = globalSearch.trim();
            if (query.length < 2) return;
            setTdkLookup({ query, status: "loading", results: [] });
            setLookupSequence((sequence) => sequence + 1);
          }}
          className="mt-3 flex min-h-14 items-center gap-2 rounded-2xl border-2 border-violet-200 bg-violet-50/60 px-3 focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-violet-900 dark:bg-slate-950"
        >
          <Search className="h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300" aria-hidden="true" />
          <input
            id="spelling-global-search"
            ref={globalSearchInputRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            dir="ltr"
            defaultValue={globalSearch}
            onChange={(event) => setGlobalSearch(event.currentTarget.value)}
            placeholder="Örn. furya, müphem, hegemonya, laboratuvar..."
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent py-3 text-left text-base font-medium text-slate-950 outline-none placeholder:text-left placeholder:text-sm placeholder:font-normal placeholder:text-slate-400 dark:text-white"
          />
          {globalSearch && <button type="button" onClick={()=>{ if (globalSearchInputRef.current) globalSearchInputRef.current.value = ""; setGlobalSearch(""); globalSearchInputRef.current?.focus(); }} className="shrink-0 rounded-lg px-2 py-2 text-xs font-bold text-violet-700 hover:bg-violet-100 dark:text-violet-300 dark:hover:bg-violet-950">Temizle</button>}
          <button
            type="submit"
            disabled={globalSearch.trim().length < 2}
            className="shrink-0 rounded-xl bg-violet-700 px-3 py-3 text-xs font-bold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-45 sm:px-4"
          >
            {tdkStatus === "loading" ? "Aranıyor…" : "TDK anlamını getir"}
          </button>
        </form>
        {globalSearch.trim().length >= 2 && (
          <p className="mt-2 text-xs text-slate-500">
            TDK’nin kendi sayfasında da görmek için{" "}
            <a
              className="font-bold text-violet-700 underline underline-offset-2 dark:text-violet-300"
              href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(globalSearch.trim())}`}
              target="_blank"
              rel="noreferrer"
            >
              TDK’de ara
            </a>
          </p>
        )}

        {globalSearch.trim().length > 0 && globalSearch.trim().length < 2 && (
          <p className="mt-3 text-xs text-slate-500">Arama için en az iki harf yaz.</p>
        )}

        {globalSearch.trim().length >= 2 && (
          <div className="mt-4 space-y-4" aria-live="polite">
            {globalSearchResults.total > 0 && (
              <>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-300">{globalSearchResults.total} yerel eşleşme bulundu. Sonuçlar en yakın eşleşme önce gelecek şekilde sıralandı.</p>

                {globalSearchResults.words.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="text-xs font-black uppercase tracking-wide text-violet-700 dark:text-violet-300">Doğru yazım sözlüğü</h3>
                      <span className="text-[10px] text-slate-500">{globalSearchResults.words.length} eşleşme</span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {globalSearchResults.words.slice(0,4).map((entry)=>(
                        <button key={entry.correct} type="button" onClick={()=>openGlobalWordResult(entry.correct)} className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left hover:border-violet-400 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:hover:border-violet-700 dark:hover:bg-violet-950/30">
                          <span className="min-w-0">
                            <span className="block break-words text-sm font-extrabold text-slate-950 dark:text-white">{entry.correct}</span>
                            <span className="mt-0.5 block truncate text-[10px] text-slate-500">{entry.sources[0]}</span>
                          </span>
                          <span className="shrink-0 text-xs font-bold text-violet-700 dark:text-violet-300">Aç →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {globalSearchResults.confusions.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="text-xs font-black uppercase tracking-wide text-amber-700 dark:text-amber-300">Çok karıştırılanlar</h3>
                      <span className="text-[10px] text-slate-500">{globalSearchResults.confusions.length} eşleşme</span>
                    </div>
                    <div className="space-y-2">
                      {globalSearchResults.confusions.slice(0,3).map((entry)=>(
                        <button key={entry.id} type="button" onClick={()=>openGlobalConfusionResult(entry)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-left hover:border-amber-300 dark:border-slate-700 dark:bg-slate-950">
                          <span className="min-w-0">
                            <span className="block break-words text-sm font-bold text-slate-950 dark:text-white">{entry.correctForm ? `${entry.wrongForms?.join(" / ")} → ${entry.correctForm}` : entry.relatedTerms?.join(" ↔ ")}</span>
                            <span className="mt-0.5 block text-[10px] text-slate-500">{entry.sourceTitle}</span>
                          </span>
                          <span className="shrink-0 text-xs font-bold text-violet-700 dark:text-violet-300">Aç →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {globalSearchResults.rules.length > 0 && (
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <h3 className="text-xs font-black uppercase tracking-wide text-sky-700 dark:text-sky-300">Yazım kuralları</h3>
                      <span className="text-[10px] text-slate-500">{globalSearchResults.rules.length} eşleşme</span>
                    </div>
                    <div className="space-y-2">
                      {globalSearchResults.rules.slice(0,3).map((rule)=>(
                        <button key={rule.id} type="button" onClick={()=>openGlobalRuleResult(rule.title)} className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-left hover:border-sky-300 dark:border-slate-700 dark:bg-slate-950">
                          <span className="min-w-0">
                            <span className="block text-sm font-bold text-slate-950 dark:text-white">{rule.title}</span>
                            <span className="mt-0.5 block truncate text-[10px] text-slate-500">{rule.category}</span>
                          </span>
                          <span className="shrink-0 text-xs font-bold text-violet-700 dark:text-violet-300">Aç →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {showArchivedMeaning && localMeaningEntry && (
              <section className="space-y-2 rounded-xl border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900 dark:bg-sky-950/20" aria-label="Sözlük arşivi anlamı">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-black uppercase tracking-wide text-sky-800 dark:text-sky-300">Kelime anlamı · TDK arşivi</h3>
                  <span className="text-[10px] text-slate-500">Arşiv kaydı · canlı TDK sonucu önceliklidir</span>
                </div>
                <ol className="space-y-1.5 text-xs leading-5 text-slate-700 dark:text-slate-300">
                  {localMeaningEntry.meanings?.map((meaning, index) => (
                    <li key={index} className="flex gap-2"><span className="font-bold text-sky-700 dark:text-sky-300">{index + 1}.</span><span>{meaning}</span></li>
                  ))}
                </ol>
                <a className="inline-flex items-center gap-1 text-[10px] font-bold text-sky-800 underline dark:text-sky-300" href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(localMeaningEntry.correct)}`} target="_blank" rel="noreferrer">Güncel TDK kaydını aç <ExternalLink className="h-3 w-3" /></a>
              </section>
            )}

            {tdkStatus === "loading" && (
              <p className="rounded-xl bg-slate-50 px-3 py-3 text-xs text-slate-500 dark:bg-slate-950">TDK Güncel Türkçe Sözlük’te anlam ve madde bilgisi aranıyor…</p>
            )}

            {tdkStatus === "ready" && tdkResults.length > 0 && (
              <section className="space-y-2" aria-label="TDK anlam sonuçları">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Kelime anlamları · TDK</h3>
                  <span className="text-[10px] text-slate-500">Resmî sözlük sonucu</span>
                </div>
                {tdkResults.map((result, index) => (
                  <article key={`${result.word}-${index}`} className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900 dark:bg-emerald-950/20">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h4 className="text-sm font-extrabold text-slate-950 dark:text-white">{result.word}</h4>
                      {result.partOfSpeech && <span className="text-[10px] font-semibold text-slate-500">{result.partOfSpeech}</span>}
                    </div>
                    {result.meanings.length > 0 ? (
                      <ol className="mt-2 space-y-1.5 text-xs leading-5 text-slate-700 dark:text-slate-300">
                        {result.meanings.map((meaning, meaningIndex) => (
                          <li key={meaningIndex} className="flex gap-2">
                            <span className="font-bold text-emerald-700 dark:text-emerald-300">{meaningIndex + 1}.</span>
                            <span className="min-w-0">
                              <span className="block">{meaning.meaning}</span>
                              {meaning.example && (
                                <span className="mt-1 block text-[11px] italic text-slate-500 dark:text-slate-400">
                                  Örnek: “{meaning.example}”{meaning.exampleAuthor ? ` — ${meaning.exampleAuthor}` : ""}
                                </span>
                              )}
                            </span>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-2 text-xs text-slate-500">TDK kaydında bu madde için açıklama yayımlanmamış.</p>
                    )}
                    <a className="mt-2 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 hover:underline dark:text-emerald-300" href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(result.word)}`} target="_blank" rel="noreferrer">TDK kaydını aç <ExternalLink className="h-3 w-3" /></a>
                  </article>
                ))}
              </section>
            )}

            {tdkStatus === "ready" && tdkResults.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-100">TDK’de bu yazılışla bir madde bulunamadı.</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Kendi yazım arşivimizde eşleşme varsa yukarıda görürsün. Farklı bir yazılış deneyebilir veya TDK sözlük sayfasını açabilirsin.</p>
                <a className="mt-3 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-700" href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(globalSearch.trim())}`} target="_blank" rel="noreferrer">TDK sözlük ana sayfasında aç <ExternalLink className="h-3.5 w-3.5" /></a>
              </div>
            )}

            {tdkStatus === "error" && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-3 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/20 dark:text-amber-200">
                <p>TDK anlamı şu anda alınamadı. Kendi yazım arşivimizdeki sonuçlar kullanılmaya devam eder.</p>
                <a className="mt-2 inline-flex font-bold underline" href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(globalSearch.trim())}`} target="_blank" rel="noreferrer">Kelimeyi TDK sözlüğünde aç</a>
              </div>
            )}


          </div>
        )}
      </section>

      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-slate-100 p-1.5 dark:border-slate-800 dark:bg-slate-950" role="tablist" aria-label="Yazım merkezi bölümleri">
        <button type="button" role="tab" aria-selected={view === "words"} onClick={() => setView("words")} className={view === "words" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 text-sm font-bold text-slate-500"}>
          <BookText className="h-4 w-4" /> Kelimelerin doğru yazımı
        </button>
        <button type="button" role="tab" aria-selected={view === "confusions"} onClick={() => setView("confusions")} className={view === "confusions" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-2 text-xs font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 text-xs font-bold text-slate-500"}>
          <Sparkles className="h-4 w-4" /> Çok karıştırılanlar
        </button>
        <button type="button" role="tab" aria-selected={view === "rules"} onClick={() => setView("rules")} className={view === "rules" ? "flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-2 text-xs font-extrabold text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300" : "flex min-h-12 items-center justify-center gap-2 rounded-xl px-2 text-xs font-bold text-slate-500"}>
          <ListChecks className="h-4 w-4" /> Yazım kuralları
        </button>
      </div>

      {view === "words" ? (
        <section className="space-y-4" aria-label="Kelimelerin doğru yazımı">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-word-search" className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100">Kelime ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input
                id="spelling-word-search"
                value={wordQuery}
                onChange={(e)=>{setWordQuery(e.target.value);setVisibleCount(24);}}
                placeholder="Örn. antrenman, hiçbir, laboratuvar..."
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
              {wordQuery && <button type="button" onClick={()=>{setWordQuery("");setVisibleCount(24);}} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>

            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Harf dizini</p>
                <p className="text-xs text-slate-500">Bir harf seç</p>
              </div>
              <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-10 md:grid-cols-12" role="group" aria-label="Alfabetik harf dizini">
                {availableLetters.map((letter)=>(
                  <button
                    key={letter}
                    type="button"
                    onClick={()=>{setSelectedLetter(letter);setWordQuery("");setVisibleCount(24);}}
                    aria-pressed={!wordQuery && selectedLetter===letter}
                    className={!wordQuery && selectedLetter===letter
                      ? "flex min-h-12 flex-col items-center justify-center rounded-xl bg-violet-600 text-white shadow-sm"
                      : "flex min-h-12 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-violet-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"}
                  >
                    <span className="text-sm font-extrabold">{letter}</span>
                    <span className="text-[10px] opacity-75">{letterCounts.get(letter)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div>
                <h3 className="font-extrabold text-slate-950 dark:text-white">{wordQuery ? "Arama sonuçları" : `${selectedLetter} harfi`}</h3>
                <p className="text-xs text-slate-500">{filteredWords.length} madde · Bu bölüm tek harfi gösterir</p>
              </div>
              <span className="text-xs font-semibold text-slate-500">{Math.min(visibleCount,filteredWords.length)} / {filteredWords.length}</span>
            </div>

            {filteredWords.length ? (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {visibleWords.map((entry)=>(
                  <li key={entry.correct} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div className="min-w-0">
                      <p className="break-words text-sm font-bold text-slate-900 dark:text-slate-100">{entry.correct}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        {entry.priority && <span className="rounded bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">Ortak listelerde</span>}
                        <span className="text-[10px] text-slate-400">{entry.sources.join(" · ")}</span>
                      </div>
                    </div>
                    <a
                      href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(entry.correct)}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`TDK sözlükte ${entry.correct} ara`}
                      className="shrink-0 rounded-lg border border-slate-200 px-2.5 py-2 text-[11px] font-bold text-violet-700 hover:border-violet-300 dark:border-slate-700 dark:text-violet-300"
                    >TDK'de ara</a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-8 text-center text-sm text-slate-500">
                <p>Bu aramayla eşleşen madde bulunamadı.</p>
                <a className="mt-2 inline-flex items-center gap-1 font-bold text-violet-700 hover:underline dark:text-violet-300" href={`https://sozluk.gov.tr/?ara=${encodeURIComponent(wordQuery)}`} target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük'te ara <ExternalLink className="h-3 w-3" /></a>
              </div>
            )}

            {visibleCount < filteredWords.length && (
              <div className="border-t border-slate-100 p-3 text-center dark:border-slate-800">
                <button type="button" onClick={()=>setVisibleCount((count)=>count+24)} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:border-violet-300 dark:border-slate-700 dark:text-violet-300">
                  Daha fazla göster <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      ) : view === "confusions" ? (
        <section className="space-y-4" aria-label="Çok karıştırılan yazımlar ve sözcükler">
          <div className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-900 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-6">
            <p className="text-xs font-black uppercase tracking-[.14em] text-violet-700 dark:text-violet-300">Kaynağa bağlı öğrenme alanı</p>
            <h3 className="mt-1 text-xl font-black text-slate-950 dark:text-white">Yanlış biçimi tanı, doğru biçimi ayırt et.</h3>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">Yalnızca resmî kılavuzlarda, MEB materyallerinde veya yayımlanmış araştırmalarda açıkça geçen örnekler yer alır. Anlam karşılaştırmalarında iki sözcük de doğrudur; birbirlerinin yanlış yazımı değildir.</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">Toplam {verifiedConfusions.length} kayıt</span>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">Kaynak bağlantılı</span>
              <span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200">Araştırma verisi ayrı gösterilir</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <label htmlFor="spelling-confusion-search" className="mb-2 block text-sm font-bold text-slate-800 dark:text-slate-100">Karıştırılan biçim veya sözcük ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-confusion-search" value={confusionQuery} onChange={(e)=>{setConfusionQuery(e.target.value);setConfusionVisibleCount(18);}} placeholder="Örn. herşey, direk, ilgili, mülteci..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {confusionQuery && <button type="button" onClick={()=>{setConfusionQuery("");setConfusionVisibleCount(18);}} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kayıt türü">
              {["Tümü", "Yazım", "Anlam"].map((item)=><button key={item} type="button" onClick={()=>{setConfusionCategory(item);setConfusionVisibleCount(18);}} aria-pressed={confusionCategory===item} className={confusionCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 text-xs text-slate-500">{filteredConfusions.length} eşleşme · {Math.min(confusionVisibleCount, filteredConfusions.length)} gösteriliyor</p>
          </div>

          <div className="space-y-3">
            {visibleConfusions.map((entry)=>(
              <article key={entry.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={entry.category === "Anlam" ? "rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-sky-700 dark:bg-sky-400/10 dark:text-sky-300" : "rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wide text-amber-700 dark:bg-amber-400/10 dark:text-amber-300"}>{entry.category === "Anlam" ? "Anlam / kullanım ayrımı" : "Yazım yanlışı örneği"}</span>
                  {entry.sampleSize && <span className="text-[11px] font-bold tabular-nums text-slate-500">Araştırma örneklemi: {entry.sampleSize} kişi</span>}
                </div>
                {entry.correctForm ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                    <div className="rounded-xl bg-rose-50 p-3 dark:bg-rose-950/20">
                      <p className="text-[10px] font-black uppercase tracking-wide text-rose-700 dark:text-rose-300">Karıştırılan / yanlış biçim</p>
                      <p className="mt-1 break-words text-base font-bold text-slate-900 dark:text-slate-100">{entry.wrongForms?.join(" · ")}</p>
                    </div>
                    <div className="hidden text-lg font-black text-slate-400 sm:block">→</div>
                    <div className="rounded-xl bg-emerald-50 p-3 dark:bg-emerald-950/20">
                      <p className="text-[10px] font-black uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Doğru kullanım</p>
                      <p className="mt-1 break-words text-base font-extrabold text-slate-950 dark:text-white">{entry.correctForm}</p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 rounded-xl bg-sky-50 p-3 dark:bg-sky-950/20">
                    <p className="text-[10px] font-black uppercase tracking-wide text-sky-700 dark:text-sky-300">Birbirinden farklı sözcükler</p>
                    <p className="mt-1 break-words text-base font-extrabold text-slate-950 dark:text-white">{entry.relatedTerms?.join("  ↔  ")}</p>
                  </div>
                )}
                {entry.sampleSize && entry.correctCount !== undefined && entry.confusedCount !== undefined && (
                  <div className="mt-3 rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">Doğru yazımı seçen: <strong className="tabular-nums text-slate-950 dark:text-white">{entry.correctCount}/{entry.sampleSize}</strong></span>
                      <span className="font-semibold text-rose-700 dark:text-rose-300">Karıştıran: <strong className="tabular-nums">{entry.confusedCount}/{entry.sampleSize}</strong></span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div className="h-full rounded-full bg-rose-400" style={{ width: `${(entry.confusedCount / entry.sampleSize) * 100}%` }} />
                    </div>
                  </div>
                )}
                {entry.note && <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-300">{entry.note}</p>}
                <a className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300" href={entry.sourceUrl} target="_blank" rel="noreferrer">{entry.sourceTitle} <ExternalLink className="h-3 w-3" /></a>
              </article>
            ))}
            {!filteredConfusions.length && <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu aramayla eşleşen kayıt bulunamadı.</div>}
            {confusionVisibleCount < filteredConfusions.length && <div className="text-center"><button type="button" onClick={()=>setConfusionVisibleCount(n=>n+18)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-violet-700 hover:border-violet-300 dark:border-slate-700 dark:text-violet-300">Daha fazla göster <ChevronDown className="inline h-4 w-4" /></button></div>}
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-5 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
            Araştırma sayaçları 2018 tarihli tek bir çalışmanın 48 kişilik örneklemine aittir. Bu değerler Türkiye geneli kullanım sıklığı veya ÖSYM kelime sıralaması olarak yorumlanmamalıdır.
          </div>
        </section>
      ) : (
        <section className="space-y-4" aria-label="Yazım kuralları">
          <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
            <label htmlFor="spelling-rule-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Kural ara</label>
            <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
              <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
              <input id="spelling-rule-search" value={ruleQuery} onChange={(e)=>setRuleQuery(e.target.value)} placeholder="Örn. bağlaç olan de, büyük harf, sayı, virgül..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              {ruleQuery && <button type="button" onClick={()=>setRuleQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300">Temizle</button>}
            </div>
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Kural kategorisi">
              {ruleCategories.map((item)=><button key={item} type="button" onClick={()=>setRuleCategory(item)} aria-pressed={ruleCategory===item} className={ruleCategory===item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>)}
            </div>
            <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filteredRules.length}</strong> / {ruleEntries.length} kural başlığı</p>
          </div>
          {filteredRules.map((rule)=>(
            <article key={rule.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-violet-700 dark:text-violet-300">{rule.category}</p>
              <h3 className="mt-2 text-lg font-extrabold text-slate-950 dark:text-white">{rule.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.summary}</p>
              <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-950">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">Örnekler</p>
                <ul className="mt-2 space-y-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{rule.examples.map((example,i)=><li key={i} className="flex gap-2"><span className="font-bold text-violet-600">•</span><span>{example}</span></li>)}</ul>
              </div>
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100"><strong>Dikkat:</strong> {rule.note}</p>
            </article>
          ))}
          {!filteredRules.length && <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu aramayla eşleşen kural bulunamadı.</div>}
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"><Sparkles className="h-4 w-4 text-violet-600" /> Resmî kaynaklar</div>
        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">1.500 madde; ilk 1.000 kayıt MEB 2017/2020/2026 derlemeleri, Cumhurbaşkanlığı resmî yazışma kılavuzu ve TDK kaynaklarından tekilleştirilmiştir. 500 ek madde, TDK Güncel Türkçe Sözlük'ün resmî otomatik tamamlama dizininden alınmıştır. Arama sırasında kelime anlamları TDK sözlük servisinden alınır. Bu liste ÖSYM'nin yayımladığı bir kelime sıralaması veya çıkmış soru istatistiği değildir.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://yazim.tdk.gov.tr/content" target="_blank" rel="noreferrer">TDK 2026 Yazım Kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/tdk/uygulamalar/sikca-karistirilan-sozler/" target="_blank" rel="noreferrer">TDK Sıkça Karıştırılan Sözler <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://ataturk80.meb.k12.tr/meb_iys_dosyalar/80/01/745861/dosyalar/2026_05/6a0311b529337831376641_T%C3%9CRK%C3%87E_MEB%C4%B0_KONU_%C3%96ZETLER%C4%B0.pdf" target="_blank" rel="noreferrer">MEB 2026 Türkçe MEBİ listesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://hacihuriyetincortaokulu.meb.k12.tr/meb_iys_dosyalar/16/16/715492/dosyalar/2020_04/10172832_yazimi-karistirilan-sozcukler.pdf" target="_blank" rel="noreferrer">2020 eğitim derlemesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://gordesfatihoo.meb.k12.tr/meb_iys_dosyalar/45/07/725216/dosyalar/2017_12/13143713_YazYmY_KarYYtYrYlan_SYzcYkler_Tablosu.pdf" target="_blank" rel="noreferrer">2017 alfabetik derleme <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer">TDK Güncel Türkçe Sözlük <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/autocomplete.json" target="_blank" rel="noreferrer">TDK otomatik tamamlama dizini <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://github.com/Esat-Karakaya/Turkish_common_words" target="_blank" rel="noreferrer">Yaygın Türkçe kelime derlemesi <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://menderes.meb.gov.tr/meb_iys_dosyalar/2024_10/17162208_resmiyazismakurallari.pdf" target="_blank" rel="noreferrer">Cumhurbaşkanlığı 2022 kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://dhgm.meb.gov.tr/yayimlar/dergiler/Milli_Egitim_Dergisi/ozel_sayi_1.pdf#page=459" target="_blank" rel="noreferrer">MEB 2018 araştırması <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan de/da <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan ki <ExternalLink className="h-3 w-3" /></a>
        </div>
      </section>
    </div>
  );
}
