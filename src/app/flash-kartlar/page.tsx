import { FlashCards } from "@/components/flash-cards";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = {
  title: "Yazar-Eser Flash Kartları",
  description: "AYT Edebiyat yazar-eser flash kartlarıyla aktif hatırlama yap, öğrendiklerini pekiştir."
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
        <p className="text-sm font-semibold tracking-wider text-primary">AKILLI TEKRAR ALANI</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Yazar–Eser Flash Kartları</h1>
        <p className="max-w-2xl text-muted-foreground">Kısa turlarla bilgini aktif hatırlama yöntemiyle pekiştir. Kartları çevir, bildiklerini ayır, zorlandıklarını yeniden çalış.</p>
      </header>
      <FlashCards pairs={pairs} />
    </div>
  );
}
