import { BookText } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { GlossaryDirectory } from "@/components/glossary-directory";
import { getGlossary } from "@/lib/queries";

export const metadata = { title: "Edebiyat Sözlüğü" };

export default async function GlossaryPage({ searchParams }: { searchParams?: { ara?: string } }) {
  const terms = await getGlossary();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading eyebrow="KAVRAM ATLASI" title="Edebiyat Sözlüğü" description="500 yeni terim dâhil edebiyat kavramlarını konu başlıklarına, harflere ve arama sonuçlarına göre keşfet." icon={<BookText />} meta={`${terms.length} kavram · alfabetik arşiv`} />
      <GlossaryDirectory initialQuery={searchParams?.ara ?? ""} terms={terms.map((term: any) => ({id:term.id,term:term.term,definition:term.definition,example:term.example ?? null,category:term.category ?? null}))} />
    </div>
  );
}
