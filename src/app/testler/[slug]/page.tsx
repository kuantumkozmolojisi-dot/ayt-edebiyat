import { notFound, permanentRedirect } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getBiologyQuiz, getQuiz } from "@/lib/queries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const quiz = (await getQuiz(params.slug)) ?? (await getBiologyQuiz(params.slug));
  return {
    title: quiz?.title ?? "Test bulunamadı",
    description: quiz?.description,
  };
}

export default async function QuizPage({ params }: { params: { slug: string } }) {
  const quiz = await getQuiz(params.slug);
  if (!quiz) {
    // Geçmiş, arama ve eski bağlantılar biyoloji testlerine bu adresten gelebilir.
    const biologyQuiz = await getBiologyQuiz(params.slug);
    if (biologyQuiz) permanentRedirect(`/tyt-biyoloji/testler/${biologyQuiz.slug}`);
    notFound();
  }

  return (
    <div className="quiz-page-shell mx-auto max-w-5xl">
      <QuizEngine quiz={quiz} />
    </div>
  );
}
