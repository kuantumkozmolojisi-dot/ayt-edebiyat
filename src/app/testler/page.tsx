import { ClipboardList } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { TestDirectory } from "@/components/test-directory";
import { getQuizzes } from "@/lib/queries";

export const metadata = { title: "Testler ve Denemeler" };

export default async function QuizzesPage() {
  const quizzes = await getQuizzes();

  return (
    <div className="space-y-6">
      <PageHeading
        eyebrow="SORU BANKASI"
        title="Testler ve Denemeler"
        description="Dersini seç, konu testlerini çöz, süreli denemelerle gelişimini takip et. Yayındaki testlerin tamamı aynı güvenli sınav motorunu kullanır."
        icon={<ClipboardList />}
        meta={`${quizzes.length} yayındaki test ve deneme · yeni dersler inceleme aşamasında`}
      />
      <TestDirectory quizzes={quizzes as any[]} />
    </div>
  );
}
