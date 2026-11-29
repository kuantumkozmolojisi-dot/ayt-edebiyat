import Link from "next/link";
import { BookOpen, ClipboardList, Dna, Target } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getQuizzes } from "@/lib/queries";

export const metadata = { title: "Testler ve Denemeler" };

type QuizItem = {
  id: string;
  title: string;
  slug: string;
  description: string;
  duration_minutes: number;
  kind: string;
  subject?: string | null;
  quiz_questions?: { count: number }[];
};

function QuizCards({ quizzes }: { quizzes: QuizItem[] }) {
  if (quizzes.length === 0) {
    return <p className="rounded-2xl border border-dashed p-5 text-sm text-muted-foreground">Bu derste henüz yayımlanmış test bulunmuyor.</p>;
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {quizzes.map((quiz) => (
        <Card key={quiz.id} className="study-directory-card group">
          <CardHeader>
            <CardTitle><Link href={quiz.subject === "tyt_biyoloji" ? `/tyt-biyoloji/testler/${quiz.slug}` : `/testler/${quiz.slug}`}>{quiz.title}</Link></CardTitle>
            <CardDescription>
              {quiz.kind === "deneme" ? "Deneme sınavı" : "Konu testi"} · {quiz.quiz_questions?.[0]?.count ?? 0} soru · {quiz.duration_minutes} dakika
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10 mt-1 p-0">
            <p className="text-sm leading-6 text-muted-foreground">{quiz.description}</p>
            <Link className="directory-link inline-flex items-center gap-2" href={`/testler/${quiz.slug}`}>Teste başla <Target className="h-4 w-4"/></Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default async function QuizzesPage() {
  const quizzes = await getQuizzes() as QuizItem[];
  const literature = quizzes.filter((quiz) => !quiz.subject || quiz.subject === "ayt_edebiyat");
  const biology = quizzes.filter((quiz) => quiz.subject === "tyt_biyoloji");
  const totalQuestions = quizzes.reduce((sum, quiz) => sum + (quiz.quiz_questions?.[0]?.count ?? 0), 0);

  return (
    <div className="space-y-8">
      <PageHeading
        eyebrow="DERS SEÇİMİ"
        title="Testler ve Denemeler"
        description="Önce dersini seç; AYT Edebiyat ve TYT Biyoloji testleri ayrı bölümlerde listelenir."
        icon={<ClipboardList />}
        meta={`${quizzes.length} yayımlanmış test · ${totalQuestions} soru`}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Link href="#ayt-edebiyat" className="group rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-400 dark:border-violet-400/20 dark:from-violet-400/10 dark:to-slate-900">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><BookOpen className="h-6 w-6"/></span>
            <div><p className="text-lg font-extrabold">AYT Edebiyat</p><p className="text-xs text-muted-foreground">{literature.length} yayımlanmış test</p></div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Edebiyat dönemleri, yazarlar, eserler ve şiir bilgisi testleri.</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-violet-700 dark:text-violet-200">Edebiyat testlerine git <Target className="h-4 w-4"/></span>
        </Link>

        <Link href="#tyt-biyoloji" className="group rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 dark:border-emerald-400/20 dark:from-emerald-400/10 dark:to-slate-900">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-200"><Dna className="h-6 w-6"/></span>
            <div><p className="text-lg font-extrabold">TYT Biyoloji</p><p className="text-xs text-muted-foreground">{biology.length} yayımlanmış test</p></div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Yaşam Bilimi Biyoloji, temel bileşikler ve diğer biyoloji konuları.</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700 dark:text-emerald-200">Biyoloji testlerine git <Target className="h-4 w-4"/></span>
        </Link>
      </div>

      <section id="ayt-edebiyat" className="scroll-mt-24 space-y-4">
        <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-extrabold">AYT Edebiyat testleri</h2><span className="text-xs text-muted-foreground">{literature.length} test</span></div>
        <QuizCards quizzes={literature}/>
      </section>

      <section id="tyt-biyoloji" className="scroll-mt-24 space-y-4">
        <div className="flex items-center justify-between gap-3"><h2 className="text-xl font-extrabold">TYT Biyoloji testleri</h2><span className="text-xs text-muted-foreground">{biology.length} test</span></div>
        <QuizCards quizzes={biology}/>
      </section>
    </div>
  );
}
