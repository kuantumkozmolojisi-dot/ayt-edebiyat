import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAuthor } from "@/lib/queries";
import { AUTHOR_HIGHLIGHTS } from "@/lib/author-highlights";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const author = await getAuthor(params.slug);
  return { title: author?.name ?? "Yazar bulunamadı", description: author?.bio };
}

export default async function AuthorPage({ params }: { params: { slug: string } }) {
  const author = await getAuthor(params.slug);
  if (!author) notFound();
  const highlight = AUTHOR_HIGHLIGHTS[author.slug];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-wider text-violet-700">Yazar / şair bilgisi</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{author.name}</h1>
        <p className="mt-3 text-sm text-slate-600">
          {[author.birth_year, author.death_year].filter(Boolean).join("–") || "Yaşam tarihleri kesin değil"}
          {author.periods?.name ? " · " + author.periods.name : ""}
          {author.movements?.name ? " · " + author.movements.name : ""}
        </p>
        {highlight && (
          <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <span className="inline-flex rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-amber-950">{highlight.label}</span>
            <h2 className="mt-3 font-bold text-amber-950">Kül Tigin ve Bilge Kağan yazıtları</h2>
            <p className="mt-2 text-sm leading-6 text-amber-950">{highlight.detail}</p>
            <a href="https://islamansiklopedisi.org.tr/orhon-yazitlari" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-bold text-amber-900 underline underline-offset-4">Kaynak: TDV İslâm Ansiklopedisi · Orhon Yazıtları</a>
          </div>
        )}
      </header>

      <Card>
        <CardHeader><CardTitle>Biyografi</CardTitle></CardHeader>
        <CardContent className="whitespace-pre-line leading-7 text-slate-700">{author.bio}</CardContent>
      </Card>

      <section className="space-y-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Yazar – eser</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">Eserleri</h2>
        </div>
        {author.works.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {author.works.map((work: any) => (
              <Card key={work.id}>
                <CardHeader>
                  <CardTitle><Link href={"/eserler/" + work.slug} className="hover:text-violet-700 hover:underline">{work.title}</Link></CardTitle>
                </CardHeader>
                <CardContent>
                  {work.genre && <span className="inline-flex rounded-full bg-violet-50 px-2.5 py-1 text-xs font-semibold text-violet-800">{work.genre}</span>}
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{work.summary}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
            Bu yazar için henüz eser kaydı eklenmemiş.
          </p>
        )}
      </section>
    </div>
  );
}
