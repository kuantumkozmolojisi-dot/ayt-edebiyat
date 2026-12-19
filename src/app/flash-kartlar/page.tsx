import { FlashCards, type FlashcardPeriod } from "@/components/flash-cards";
import { OfflineFlashcardSaver } from "@/components/offline-flashcard-saver";
import { periodKnowledgeCards } from "@/lib/flashcard-content";
import { getPeriods, getWorks } from "@/lib/queries";

export const metadata = {
  title: "Dönemlere Göre Bilgi Kartları",
  description: "Dönemlere göre doğrulanmış edebiyat konu kartlarını ve yazar-eser eşleştirmelerini çalış."
};

export default async function FlashCardsPage() {
  const [periodRows, works] = await Promise.all([getPeriods(), getWorks()]);

  const pairRows = works.map((item: any) => {
    const period = periodRows.find((row: any) => row.name === item.authors?.period);
    return {
      id: item.id,
      author: item.authors?.name ?? "",
      work: item.title ?? "",
      genre: item.genre ?? null,
      periodId: period?.id ?? null
    };
  }).filter((item: any) => item.author && item.work && item.periodId);

  const periodRows = periods ?? [];
  const pairRows = (works ?? []).map((item: any) => {
    const author = Array.isArray(item.authors) ? item.authors[0] : item.authors;
    return {
      id: item.id,
      author: author?.name ?? "",
      work: item.title ?? "",
      genre: item.genre ?? null,
      periodId: author?.period_id ?? null
    };
  }).filter((item: any) => item.author && item.work && item.periodId);

  const decks: FlashcardPeriod[] = periodRows.map((period: any) => ({
    id: period.id,
    name: period.name,
    slug: period.slug,
    startYear: null,
    endYear: null,
    pairs: pairRows
      .filter((pair: any) => pair.periodId === period.id)
      .map(({ periodId: _periodId, ...pair }: any) => pair),
    cards: getPeriodKnowledgeCards(period.slug, period.name)
  }));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="overflow-hidden rounded-[2rem] border border-violet-100 bg-gradient-to-br from-white via-violet-50 to-sky-50 p-5 shadow-sm sm:p-8 dark:border-violet-400/15 dark:from-slate-900 dark:via-violet-950/30 dark:to-sky-950/20">
        <p className="text-[10px] font-black tracking-[.2em] text-violet-600 dark:text-violet-300">AYT EDEBİYAT · AKILLI TEKRAR</p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">Dönemlere Göre Bilgi Kartları</h1>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
          Çalışmak istediğin edebiyat dönemini seç. İslamiyet Öncesi ve Halk Edebiyatı destelerinde konu anlatımlı, kaynak bağlantılı kartlar; diğer dönemlerde yazar–eser eşleştirmeleri seni bekliyor. Bildiklerini işaretle, zorlandıkların tekrar karşına çıksın.
        </p>
      </header>
      <OfflineFlashcardSaver periods={decks} />
      <FlashCards periods={decks} />
    </div>
  );
}


function getPeriodKnowledgeCards(slug: string, name: string) {
  const key = `${slug} ${name}`
    .toLocaleLowerCase("tr-TR")
    .replace(/[ıİ]/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ");
  if (key.includes("islamiyet oncesi")) return periodKnowledgeCards["islamiyet-oncesi"];
  if (key.includes("halk edebiyati")) return periodKnowledgeCards["halk-edebiyati"];
  return [];
}
