import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { GlossaryDirectory } from "@/components/glossary-directory";
import { getGlossary } from "@/lib/queries";

export const metadata = { title: "Edebiyat Sözlüğü" };

export default async function GlossaryPage({ searchParams: searchParamsPromise }: { searchParams?: Promise<{ ara?: string }> }) {
  const searchParams = searchParamsPromise ? await searchParamsPromise : undefined;
  const terms = await getGlossary();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading eyebrow="KAVRAM ATLASI" title="Edebiyat Sözlüğü" description="Edebiyat terimlerini tanımları ve örnekleriyle keşfet. Arama kutusunu veya harf filtresini kullanarak aradığın kavrama hızlıca ulaş." icon={<BookText />} meta={`${terms.length} kavram · alfabetik arşiv`} />
      <GlossaryDirectory initialQuery={searchParams?.ara ?? ""} terms={terms.map((term: any) => ({id:term.id,term:term.term,definition:term.definition,example:term.example ?? null}))} />
    </div>
  );
}
