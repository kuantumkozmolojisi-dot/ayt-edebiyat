import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { getBiologyQuiz } from "@/lib/queries";
import biologyCellDivisionPreview from "@/lib/biology-cell-division-preview.json";
import { BRAND } from "@/lib/brand";

const PREVIEW_SLUG = "hucre-bolunmeleri-20-soru-onizleme";

const previewQuiz = {
  id: "netrota-cell-division-preview",
  title: "Hücre Bölünmeleri – 20 Soru",
  description: "Mitoz, mayoz I–II, crossing-over, kromozom sayısı ve hücre döngüsü. Bu yayın öncesi denemede sonuçların öğrenci geçmişine kaydedilmez.",
  duration_minutes: 20,
  subject: "tyt_biyoloji",
  questions: biologyCellDivisionPreview.map((question) => ({
    id: question.id,
    body: question.body,
    option_a: question.option_a,
    option_b: question.option_b,
    option_c: question.option_c,
    option_d: question.option_d,
    option_e: question.option_e,
    explanation: "",
    source_title: null,
    source_url: null
  }))
};

export async function generateMetadata({ params }: { params: { slug: string } }) {
  if (params.slug === PREVIEW_SLUG) {
    return {
      title: "Hücre Bölünmeleri – 20 Soru | " + BRAND.name,
      description: "NetRota için hazırlanmış 20 özgün TYT Biyoloji Hücre Bölünmeleri sorusunun yayın öncesi önizlemesi."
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
