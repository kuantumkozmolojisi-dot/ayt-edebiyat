import { HISTORY_PREVIEW_LESSONS_PART_1 } from "@/lib/history-preview-lessons-part-1";
import { HISTORY_PREVIEW_LESSONS_PART_2 } from "@/lib/history-preview-lessons-part-2";

// Preview-only educational catalogue. It never updates Supabase or changes publication flags.
export const HISTORY_PREVIEW_LESSONS = [
  ...HISTORY_PREVIEW_LESSONS_PART_1,
  ...HISTORY_PREVIEW_LESSONS_PART_2
] as const;

const PERIOD_SUMMARIES: Record<string, string> = {
  "tarih-ve-zaman": "Tarihsel düşünme, kaynak kullanımı, kronoloji ve zaman ölçme yöntemleri.",
  "insanligin-ilk-donemleri": "İnsanlığın erken dönemlerinden yerleşik yaşama ve ilk medeniyetlere uzanan dönüşüm.",
  "orta-cagda-dunya": "Orta Çağ toplumlarının siyasi yapıları, ekonomileri, savaşları ve kültürel etkileşimleri.",
  "ilk-ve-orta-caglarda-turk-dunyasi": "Avrasya Türk toplulukları, bozkır kültürü ve erken Türk devletleri.",
  "islam-medeniyetinin-dogusu": "İslamiyet'in doğuşu, ilk siyasi örgütlenme ve İslam dünyasında yönetim.",
  "ilk-turk-islam-devletleri": "Türk topluluklarının İslam dünyasıyla ilişkileri ve ilk Türk-İslam devletleri.",
  "selcuklu-turkiyesi": "Anadolu'da Türk siyasi teşekkülleri, Selçuklu yönetimi ve ticaret hayatı.",
  "beylikten-devlete-osmanli": "Osmanlı Beyliği'nin kuruluşu, devletleşmesi ve Bizans-Balkan ilişkileri.",
  "dunya-gucu-osmanli": "Klasik dönem Osmanlı genişlemesi, merkez teşkilatı ve toplum yapısı.",
  "degisen-dunya-dengeleri-osmanli": "Osmanlı'nın 17. ve 18. yüzyıllarda değişen güç dengelerine verdiği cevaplar.",
  "degisim-caginda-avrupa-ve-osmanli": "Avrupa'daki düşünsel, bilimsel, ekonomik ve siyasi dönüşümlerin etkileri.",
  "uluslararasi-iliskilerde-denge": "Osmanlı diplomasisi, Doğu Sorunu ve 19. yüzyıl reformları.",
  "devrimler-caginda-devlet-toplum": "Milliyetçilik, anayasal hareketler ve sanayi toplumunun dönüşümü.",
  "sermaye-emek-gundelik-hayat": "Modern ekonomide sermaye, emek, ulaşım, iletişim ve gündelik yaşam.",
  "yirminci-yuzyil-baslarinda-osmanli": "Osmanlı'nın son dönemindeki siyasi krizler, savaşlar ve dünya savaşı.",
  "milli-mucadele": "Mondros sonrasındaki direniş, TBMM, cepheler ve Cumhuriyet'e geçiş.",
  "ataturkculuk-ve-turk-inkilabi": "Cumhuriyet'in ilk döneminde ilkeler, kurumlar ve toplumsal dönüşüm.",
  "ataturk-donemi-dis-politika": "1923-1938 döneminde Türkiye'nin diplomatik hedefleri ve bölgesel ilişkileri.",
  "ikinci-dunya-savasi-ve-turkiye": "II. Dünya Savaşı, Türkiye'nin politikası ve savaş sonrası iki kutuplu düzen."
};

const periodRows = new Map<string, (typeof HISTORY_PREVIEW_LESSONS)[number]>();
for (const lesson of HISTORY_PREVIEW_LESSONS) {
  if (!periodRows.has(lesson.period_slug)) periodRows.set(lesson.period_slug, lesson);
}

export const HISTORY_PREVIEW_PERIODS = Array.from(periodRows.entries())
  .map(([slug, lesson]) => ({
    slug,
    title: lesson.period_title,
    summary: PERIOD_SUMMARIES[slug] ?? lesson.period_title,
    sort_order: lesson.period_sort_order
  }))
  .sort((a, b) => a.sort_order - b.sort_order);
