import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getBiologyQuiz } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = await getBiologyQuiz(params.slug);
  return {
    title: quiz?.title ?? "Biyoloji testi bulunamadı",
    description: quiz?.description
  };
}

export default async function BiologyQuizPage({ params }: { params: { slug: string } }) {
  const quiz = await getBiologyQuiz(params.slug);
  if (!quiz) notFound();

  return (
    <div className="quiz-page-shell mx-auto max-w-5xl">
      <QuizEngine quiz={quiz} returnHref="/tyt-biyoloji/testler" />
    </div>
  );
}
