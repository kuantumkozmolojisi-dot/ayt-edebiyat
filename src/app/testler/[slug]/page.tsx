import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getQuiz } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  return { title: quiz?.title ?? "Test bulunamadı", description: quiz?.description };
}

export default async function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  if (!quiz) notFound();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">{quiz.title}</h1>
        <p className="text-muted-foreground">{quiz.duration_minutes} dakika · {quiz.questions.length} soru</p>
      </div>
      <QuizEngine quiz={quiz} />
    </div>
  );
}
