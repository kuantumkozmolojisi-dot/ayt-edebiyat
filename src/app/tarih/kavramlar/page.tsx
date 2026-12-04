import { HistoryConceptExplorer } from "@/components/history-concept-explorer";
import { getHistoryConcepts } from "@/lib/history-queries";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const metadata = {
  title: "Tarih Kavramları",
  description: "Tarih kavramlarını dönemlerine göre keşfet; tanımlarını, tarihsel bağlamlarını ve ilişkili konu anlatımlarını incele."
};

export default async function HistoryConceptsPage() {
  const concepts = await getHistoryConcepts();
  return <HistoryConceptExplorer concepts={concepts} />;
}
