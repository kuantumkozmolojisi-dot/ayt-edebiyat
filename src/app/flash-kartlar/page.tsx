import { FlashCards } from "@/components/flash-cards";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Bilgi Kartları",
  description: "AYT Edebiyat bilgi kartlarıyla yazar-eser eşleşmelerini aktif hatırlama yöntemiyle tekrar et."
};

export default async function FlashCardsPage() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("works")
    .select("id, title, genre, authors!inner(id, name)")
    .eq("published", true)
    .eq("authors.published", true)
    .order("title");

  const pairs = (data ?? [])
    .map((item: any) => {
      const author = Array.isArray(item.authors) ? item.authors[0] : item.authors;
      return {
        id: item.id,
        author: author?.name ?? "",
        work: item.title ?? "",
        genre: item.genre ?? null
      };
    })
    .filter((item: any) => item.author && item.work);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-black tracking-[.2em] text-violet-600 dark:text-violet-300">AKILLI TEKRAR ALANI</p>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Bilgi Kartları</h1>
        <p className="max-w-2xl text-muted-foreground">Yazar ve eser eşleşmelerini kısa turlarla tekrar et. Kartı çevir, öğrendiklerini işaretle; zorlandıkların yeniden karşına çıksın.</p>
      </header>
      <FlashCards pairs={pairs} />
    </div>
  );
}
