import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getWork } from "@/lib/queries";
import { expandedWorkSummaries } from "@/lib/expanded-work-summaries";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const work = await getWork(params.slug);
  return { title: work?.title ?? "Eser bulunamadı", description: work?.summary };
}

export default async function WorkPage({ params }: { params: { slug: string } }) {
  const work = await getWork(params.slug);
  if (!work) notFound();

  const expanded = expandedWorkSummaries[work.slug];
  const sections = expanded
    ? [
        { title: "Genişletilmiş özet", content: expanded.overview },
        { title: "Olay örgüsü ve içerik", content: expanded.plot }
      ]
    : [];

  return (
    <article className="mx-auto max-w-4xl space-y-6">
      <header className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">Eser kütüphanesi</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{work.title}</h1>
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          {work.authors && (
            <span>Yazar: <Link className="font-medium text-primary underline underline-offset-4" href={`/yazarlar/${work.authors.slug}`}>{work.authors.name}</Link></span>
          )}
          {work.genre && <span className="rounded-full border px-3 py-1">{work.genre}</span>}
          {work.publish_year && <span className="rounded-full border px-3 py-1">{work.publish_year}</span>}
        </div>
      </header>

      <Card className="border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-xl">
            {expanded ? "Eserin kısa tanıtımı" : "Eser özeti"}
          </CardTitle>
        </CardHeader>
        <CardContent className="leading-7 text-foreground/90">
          {work.summary || "Bu eser için kısa tanıtım henüz eklenmemiş."}
        </CardContent>
      </Card>

      {work.editorialReviewPending && (
        <p className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm leading-6 text-muted-foreground">
          Bu eserin bazı bibliyografik ayrıntıları kaynak kontrolünden geçiriliyor. İçerik notu bu nedenle kesin bilgi olarak sunulmamalıdır.
        </p>
      )}

      {expanded ? (
        <>
          {sections.map((section) => (
            <Card key={section.title}>
              <CardHeader className="pb-2"><CardTitle className="text-lg">{section.title}</CardTitle></CardHeader>
              <CardContent className="whitespace-pre-line leading-7 text-foreground/90">{section.content}</CardContent>
            </Card>
          ))}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-lg">Önemli kişiler</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm leading-6">
                  {expanded.people.map((person) => <li key={person} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /><span>{person}</span></li>)}
                </ul>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2"><CardTitle className="text-lg">Temalar</CardTitle></CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {expanded.themes.map((theme) => <span key={theme} className="rounded-full bg-muted px-3 py-1.5 text-sm">{theme}</span>)}
              </CardContent>
            </Card>
          </div>
          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2"><CardTitle className="text-lg">AYT'de hatırlaman gerekenler</CardTitle></CardHeader>
            <CardContent className="leading-7 text-foreground/90">{expanded.examNote}</CardContent>
          </Card>
        </>
      ) : (
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-lg">Çalışma notu</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm leading-6 text-muted-foreground">
            <p>Bu eser için ayrıntılı konu, karakter ve AYT hatırlatma notu editoryal olarak hazırlanma aşamasında.</p>
            <p>Şimdilik katalog bilgisi ve eser türünü kullanabilirsin. Yeni genişletilmiş notlar doğrulama yapılarak sırayla eklenecek.</p>
          </CardContent>
        </Card>
      )}
      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/eserler" className="rounded-md border px-4 py-2 hover:bg-accent">← Eser listesine dön</Link>
        {work.authors && <Link href={`/yazarlar/${work.authors.slug}`} className="rounded-md border px-4 py-2 hover:bg-accent">Yazarın diğer eserleri</Link>}
      </div>
    </article>
  );
}
