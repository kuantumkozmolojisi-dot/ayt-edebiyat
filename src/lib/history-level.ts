// TYT/AYT etiketleri anlatımın pedagojik derinliğini gösterir; kesin ÖSYM konu listesi anlamına gelmez.
export type HistoryLevel = "tyt" | "ayt";

export const HISTORY_LEVELS: { id: HistoryLevel; label: string; caption: string }[] = [
  { id: "tyt", label: "TYT Tarih", caption: "Temel anlatım ve neden-sonuç" },
  { id: "ayt", label: "AYT Tarih", caption: "Derinleştirme ve yorum" }
];

export function parseHistoryLevel(value?: string | string[] | null): HistoryLevel {
  return value === "ayt" ? "ayt" : "tyt";
}

/** "AYT" ile başlayan bölümler AYT derinleştirmesidir; diğer tüm bölümler TYT temelini oluşturur. */
export function isAytHeading(title: string) {
  return /^AYT(\s|·|:|-)/.test(title.trim());
}
