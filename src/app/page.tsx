import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getHomeData } from "@/lib/queries";

export const revalidate = 300;

export default async function HomePage() {
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

  return (
    <div className="space-y-12">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">AYT Edebiyat</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Dönemler, konular, yazarlar, eserler, edebi akımlar ve çözümlü testlerle AYT hazırlık platformu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/konular" className={buttonVariants()}>Konulara Başla</Link>
          <Link href="/testler" className={buttonVariants({ variant: "outline" })}>Test Çöz</Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Konu" value={stats.topics} />
        <StatCard title="Yazar" value={stats.authors} />
        <StatCard title="Eser" value={stats.works} />
        <StatCard title="Soru" value={stats.questions} />
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Son Eklenen Konular</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {latestTopics.map((topic: any) => (
            <Card key={topic.id}>
              <CardHeader>
                <CardTitle>
                  <Link href={`/konular/${topic.slug}`}>{topic.title}</Link>
                </CardTitle>
                <CardDescription>{topic.periods?.name ?? "Genel"}</CardDescription>
              </CardHeader>
              <CardContent className="line-clamp-3 text-sm text-muted-foreground">{topic.summary}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">Öne Çıkan Testler</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {featuredQuizzes.map((quiz: any) => (
            <Card key={quiz.id}>
              <CardHeader>
                <CardTitle>
                  <Link href={`/testler/${quiz.slug}`}>{quiz.title}</Link>
                </CardTitle>
                <CardDescription>{quiz.duration_minutes} dakika · {quiz.kind === "deneme" ? "Deneme" : "Konu Testi"}</CardDescription>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{quiz.description}</CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: number }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl">{value}</CardTitle>
      </CardHeader>
    </Card>
  );
}
