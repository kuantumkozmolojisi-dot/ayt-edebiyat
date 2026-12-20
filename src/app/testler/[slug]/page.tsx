import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getQuiz } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = await getQuiz(slug);
  return {
    title: quiz?.title ?? "Test bulunamadı",
    description: quiz?.description,
  };
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = await getQuiz(slug);
  if (!quiz) notFound();

  return (
    <div className="quiz-page-shell mx-auto max-w-5xl">
      <QuizEngine quiz={quiz} />
    </div>
  );
}
