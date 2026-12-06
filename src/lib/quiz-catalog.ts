// Test kataloğunun tek yerden yönetilen adres ve gruplama kuralları.

export type CatalogQuiz = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration_minutes: number;
  kind: string;
  subject?: string | null;
  quiz_questions?: { count: number }[];
};

export function quizHref(quiz: { slug: string; subject?: string | null }) {
  return quiz.subject === "tyt_biyoloji" ? `/tyt-biyoloji/testler/${quiz.slug}` : `/testler/${quiz.slug}`;
}

export function questionCount(quiz: CatalogQuiz) {
  return quiz.quiz_questions?.[0]?.count ?? 0;
}

export type QuizGroup = { id: string; title: string; description: string; quizzes: CatalogQuiz[] };

const periodTestSlugs = new Set([
  "ilk-turk-edebiyati-gecis-10-soru",
  "halk-divan-edebiyati-10-soru",
  "tanzimat-servetifun-fecriati-10-soru",
  "milli-cumhuriyet-edebiyati-10-soru"
]);

function literatureGroupId(quiz: CatalogQuiz) {
  if (quiz.kind === "deneme") return "deneme";
  if (periodTestSlugs.has(quiz.slug)) return "donem";
  if (/soru-bankasi|-bolum$/.test(quiz.slug)) return "banka";
  return "karma";
}

export function groupLiteratureQuizzes(quizzes: CatalogQuiz[]): QuizGroup[] {
  const definitions = [
    { id: "donem", title: "Dönem testleri", description: "Konuyu bitirdikten sonra, dönem sırasına göre çöz." },
    { id: "karma", title: "Karma ve beceri testleri", description: "Farklı dönemleri ve metin yorumlamayı birlikte tekrar et." },
    { id: "banka", title: "Soru bankası", description: "Daha fazla soru çözmek istediğinde buradan devam et." },
    { id: "deneme", title: "Denemeler", description: "Sınav süresiyle kendini genel olarak ölç." }
  ];

  return definitions
    .map((group) => ({ ...group, quizzes: quizzes.filter((quiz) => literatureGroupId(quiz) === group.id) }))
    .filter((group) => group.quizzes.length > 0);
}
