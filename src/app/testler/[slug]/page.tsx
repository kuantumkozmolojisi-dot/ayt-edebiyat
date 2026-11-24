import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getQuiz } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  return {
    title: quiz?.title ?? "Test bulunamadı",
    description: quiz?.description,
  };
}

export default async function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  if (!quiz) notFound();

  return (
    <div className="quiz-page-shell mx-auto max-w-5xl">
      <QuizEngine quiz={quiz} />
    </div>
  );
}
