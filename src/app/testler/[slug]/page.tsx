import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getQuiz } from "@/lib/queries";
import { ClipboardList } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  return { title: quiz?.title ?? "Test bulunamadı", description: quiz?.description };
}

export default async function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  if (!quiz) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeading eyebrow={quiz.kind === "deneme" ? "AYT DENEMESİ" : "KONU TESTİ"} title={quiz.title} description={quiz.description || "Süreyi takip ederek soruları cevapla; testi bitirdiğinde sonuçlarını ve çözümleri incele."} icon={<ClipboardList />} meta={`${quiz.duration_minutes} dakika · ${quiz.questions.length} soru`} />
      <QuizEngine quiz={quiz} />
    </div>
  );
}
