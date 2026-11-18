export type AuthorHighlight = {
  label: string;
  short: string;
  detail: string;
};

export const AUTHOR_HIGHLIGHTS: Record<string, AuthorHighlight> = {
  "yollug-tigin": {
    label: "Yazıtları taşa kazıyan",
    short: "Kül Tigin ve Bilge Kağan yazıtlarının taş üzerine kazınmasıyla görevlendirilen kişidir.",
    detail:
      "TDV İslâm Ansiklopedisi'ne göre Kül Tigin (732) ve Bilge Kağan (735) yazıtlarını taşa kazıyarak yazan kişi Yolluğ Tigin'dir. Bu, metinlerin mutlaka onun tarafından oluşturulduğu anlamına gelmez: Yazıtlar Bilge Kağan'ın ağzından anlatıldığı için metinlerin Bilge Kağan tarafından hazırlanıp Yolluğ Tigin'e kazıması için verilmiş olduğu düşünülür."
  }
};
