import { HistoryLeaderExplorer } from "@/components/history-leader-explorer";

export const dynamic = "force-static";
export const metadata = {
  title: "Tarihî Liderler",
  description: "Türk ve dünya tarihinden hükümdarları, devlet adamlarını ve kurucu liderleri kaynaklarıyla tanı."
};

export default function HistoryLeadersPage() {
  return <HistoryLeaderExplorer />;
}
