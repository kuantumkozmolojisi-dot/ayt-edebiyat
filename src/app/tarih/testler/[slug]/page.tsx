import { notFound } from "next/navigation";
import { QuizEngine } from "@/components/quiz-engine";
import { HISTORY_EXAM_PREVIEW_20 } from "@/lib/history-question-bank";
import { isAssessmentQuestionBankPublished } from "@/lib/assessment-question";
import { gradeHistoryAssessmentPreview } from "../actions";

const TEST_SLUG = "ayt-tarih-20-soru";

export function generateStaticParams() {
  return [{ slug: TEST_SLUG }];
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  return params.slug === TEST_SLUG
    ? { title: "AYT Tarih · 20 Özgün Soru", description: "Kaynaklı, özgün 20 soruluk AYT Tarih denemesi." }
    : { title: "Test bulunamadı" };
}

export default function HistoryAssessmentPage({ params }: { params: { slug: string } }) {
  if (!isAssessmentQuestionBankPublished(HISTORY_EXAM_PREVIEW_20) || params.slug !== TEST_SLUG) notFound();

  const quiz = {
    id: "history-preview-ayt-20",
    title: "AYT Tarih · 20 Özgün Soru",
    description: "Osmanlı kuruluşundan Millî Mücadele ve Lozan'a uzanan karma deneme.",
    duration_minutes: 30,
    subject: "ayt_tarih",
    questions: HISTORY_EXAM_PREVIEW_20.map((question) => ({
      id: question.id,
      body: question.body,
      option_a: question.options[0],
      option_b: question.options[1],
      option_c: question.options[2],
      option_d: question.options[3],
      option_e: question.options[4],
      explanation: "Yanıt açıklaması test tamamlandığında gösterilir.",
      source_title: question.sourceTitle,
      source_url: question.sourceUrl
    }))
  };

  return (
    <div className="mx-auto max-w-5xl pb-8">
      <QuizEngine
        quiz={quiz}
        returnHref="/testler?ders=tarih"
        previewOnly
        showPreviewNotice={false}
        previewGrader={gradeHistoryAssessmentPreview}
      />
    </div>
  );
}
