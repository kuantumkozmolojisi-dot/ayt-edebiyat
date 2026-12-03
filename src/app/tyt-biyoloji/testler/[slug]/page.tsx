import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getBiologyQuiz } from "@/lib/queries";
import biologyCellDivisionPreview from "@/lib/biology-cell-division-preview.json";

const PREVIEW_SLUG = "hucre-bolunmeleri-20-soru-onizleme";

const previewQuiz = {
  id: "netrota-cell-division-preview",
  title: "Hücre Bölünmeleri – 20 Soru",
  description: "Mitoz, mayoz I–II, crossing-over, kromozom sayısı ve hücre döngüsü konularını kapsayan yayın öncesi deneme. Bu önizlemede cevaplar ve sonuçlar kaydedilmez.",
  duration_minutes: 20,
  subject: "tyt_biyoloji",
  questions: biologyCellDivisionPreview.map((question) => ({
    ...question,
    optionExplanations: question.option_explanations
  }))
};

export async function generateMetadata({ params }: { params: { slug: string } }) {
  if (params.slug === PREVIEW_SLUG) {
    return {
      title: "Hücre Bölünmeleri – 20 Soru Önizlemesi | NetRota",
      description: "TYT Biyoloji Hücre Bölünmeleri için yayın öncesi 20 soruluk deneme önizlemesi."
    };
  }

  const quiz = await getBiologyQuiz(params.slug);
  return {
    title: quiz?.title ?? "Biyoloji testi bulunamadı",
    description: quiz?.description
  };
}

export default async function BiologyQuizPage({ params }: { params: { slug: string } }) {
  if (params.slug === PREVIEW_SLUG) {
    return (
      <div className="quiz-page-shell mx-auto max-w-5xl">
        <QuizEngine quiz={previewQuiz} returnHref="/tyt-biyoloji/testler" previewOnly />
      </div>
    );
  }

  const quiz = await getBiologyQuiz(params.slug);
  if (!quiz) notFound();

  return (
    <div className="quiz-page-shell mx-auto max-w-5xl">
      <QuizEngine quiz={quiz} returnHref="/tyt-biyoloji/testler" />
    </div>
  );
}
