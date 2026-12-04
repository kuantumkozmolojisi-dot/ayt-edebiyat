import { HistoryRulerExplorer } from "@/components/history-ruler-explorer";

export const dynamic = "force-static";
export const revalidate = 3600;

export const metadata = {
  title: "Devletler ve Hükümdarlar",
  description: "Bir tarih seçerek Türk devletlerinde hangi hükümdarın veya Osmanlı padişahının tahta olduğunu bul."
};

export default function HistoryRulersPage() {
  return <HistoryRulerExplorer />;
}
