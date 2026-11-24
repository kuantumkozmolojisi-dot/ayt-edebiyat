import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { HistoryAdminForm, type HistoryAdminField } from "@/app/admin/tarih/history-admin-form";
import type { HistoryResource } from "@/app/admin/tarih/actions";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Tarih İçerik Düzenleyicisi" };

const titles: Record<HistoryResource, string> = {
  history_periods: "Dönemler ve üniteler",
  history_topics: "Konu anlatımları",
  history_concepts: "Kavram sözlüğü",
  history_events: "Kronoloji olayları",
  history_maps: "Tarih haritaları"
};

export default async function HistoryResourcePage({ params }: { params: { resource: string } }) {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const resource = params.resource as HistoryResource;
  if (!Object.prototype.hasOwnProperty.call(titles, resource)) notFound();

  const db = createSupabaseServerClient();
  const [{ data: rows, error }, { data: periods }, { data: topics }] = await Promise.all([
    db.from(resource).select("*").order("sort_order", { ascending: true }).limit(100),
    db.from("history_periods").select("id,title").order("sort_order"),
    db.from("history_topics").select("id,title").order("sort_order")
  ]);

  if (error) throw new Error("Tarih içerikleri okunamadı: " + error.message);
  const periodOptions = (periods ?? []).map((item) => ({ value: item.id, label: item.title }));
  const topicOptions = (topics ?? []).map((item) => ({ value: item.id, label: item.title }));

  const relationFields: HistoryAdminField[] = [
    { name: "period_id", label: "Bağlı olduğu dönem / ünite", type: "select", options: periodOptions, required: resource === "history_topics" },
    { name: "parent_topic_id", label: "Üst konu (isteğe bağlı)", type: "select", options: topicOptions },
    { name: "topic_id", label: "İlişkili konu (isteğe bağlı)", type: "select", options: topicOptions }
  ];

  let fields: HistoryAdminField[] = [];
  if (resource === "history_periods") {
    fields = [
      { name: "title", label: "Dönem / ünite adı", required: true },
      { name: "slug", label: "URL slug" },
      { name: "summary", label: "Kısa açıklama", multiline: true },
      { name: "start_year", label: "Başlangıç yılı (MÖ için negatif)", type: "number" },
      { name: "end_year", label: "Bitiş yılı (MÖ için negatif)", type: "number" },
      { name: "sort_order", label: "Sıralama", type: "number" },
      { name: "sources", label: "Kaynaklar (JSON)", multiline: true, placeholder: "[{\"title\":\"OGM Materyal\",\"url\":\"https://...\"}]" },
      { name: "source_verified", label: "Kaynaklar kontrol edildi", type: "checkbox" },
      { name: "needs_review", label: "İkinci inceleme gerekiyor", type: "checkbox", defaultChecked: true },
      { name: "published", label: "Ziyaretçilere yayımla", type: "checkbox" }
    ];
  } else if (resource === "history_topics") {
    fields = [
      relationFields[0], relationFields[1],
      { name: "title", label: "Konu başlığı", required: true },
      { name: "slug", label: "URL slug" },
      { name: "summary", label: "Konu özeti", multiline: true },
      { name: "lesson_content", label: "Ayrıntılı konu anlatımı (## başlıkları ve - maddeleri kullan)", multiline: true, placeholder: "## Tarihsel arka plan\n\n## Nedenler ve sonuçlar\n\n## Değişim ve süreklilik" },
      { name: "exam_notes", label: "Sınavda dikkat edilecek noktalar (her satıra bir madde)", multiline: true },
      { name: "sort_order", label: "Sıralama", type: "number" },
      { name: "sources", label: "Kaynaklar (JSON)", multiline: true, placeholder: "[{\"title\":\"OGM Materyal\",\"url\":\"https://...\"}]" },
      { name: "source_verified", label: "Kaynaklar kontrol edildi", type: "checkbox" },
      { name: "needs_review", label: "İkinci inceleme gerekiyor", type: "checkbox", defaultChecked: true },
      { name: "published", label: "Ziyaretçilere yayımla", type: "checkbox" }
    ];
  } else if (resource === "history_concepts") {
    fields = [
      relationFields[0], relationFields[2],
      { name: "term", label: "Kavram / terim", required: true },
      { name: "slug", label: "URL slug" },
      { name: "definition", label: "Tanım", multiline: true, required: true },
      { name: "context_note", label: "Tarihsel bağlam notu", multiline: true },
      { name: "alternate_terms", label: "Alternatif yazımlar (her satıra bir terim)", multiline: true },
      { name: "sort_order", label: "Sıralama", type: "number" },
      { name: "sources", label: "Kaynaklar (JSON)", multiline: true },
      { name: "source_verified", label: "Kaynaklar kontrol edildi", type: "checkbox" },
      { name: "needs_review", label: "İkinci inceleme gerekiyor", type: "checkbox", defaultChecked: true },
      { name: "published", label: "Ziyaretçilere yayımla", type: "checkbox" }
    ];
  } else if (resource === "history_events") {
    fields = [
      relationFields[0], relationFields[2],
      { name: "title", label: "Olay başlığı", required: true },
      { name: "slug", label: "URL slug" },
      { name: "date_label", label: "Görünen tarih (örn. MÖ 3200 / 1071)", required: true },
      { name: "event_year", label: "Sıralama yılı (MÖ negatif, MS pozitif)", type: "number" },
      { name: "summary", label: "Olay açıklaması", multiline: true },
      { name: "sort_order", label: "Aynı yıl içindeki sıralama", type: "number" },
      { name: "sources", label: "Kaynaklar (JSON)", multiline: true },
      { name: "source_verified", label: "Kaynaklar kontrol edildi", type: "checkbox" },
      { name: "needs_review", label: "İkinci inceleme gerekiyor", type: "checkbox", defaultChecked: true },
      { name: "published", label: "Ziyaretçilere yayımla", type: "checkbox" }
    ];
  } else {
    fields = [
      relationFields[0], relationFields[2],
      { name: "title", label: "Harita başlığı", required: true },
      { name: "slug", label: "URL slug" },
      { name: "summary", label: "Açıklama", multiline: true },
      { name: "image_url", label: "Görsel bağlantısı (HTTPS)", type: "url" },
      { name: "image_alt", label: "Alternatif metin", required: false },
      { name: "caption", label: "Lejant / görsel altı not", multiline: true },
      { name: "sort_order", label: "Sıralama", type: "number" },
      { name: "sources", label: "Kaynaklar ve kullanım hakkı bilgisi (JSON)", multiline: true },
      { name: "source_verified", label: "Kaynak ve kullanım hakkı kontrol edildi", type: "checkbox" },
      { name: "needs_review", label: "İkinci inceleme gerekiyor", type: "checkbox", defaultChecked: true },
      { name: "published", label: "Ziyaretçilere yayımla", type: "checkbox" }
    ];
  }

  return <div className="mx-auto max-w-6xl space-y-6 pb-8">
    <Link href="/admin/tarih" className="inline-flex min-h-10 items-center gap-2 rounded-xl px-2 text-sm font-bold text-slate-600 hover:bg-amber-50 hover:text-amber-900 dark:text-slate-300 dark:hover:bg-amber-400/10"><ArrowLeft className="h-4 w-4" /> Tarih içerik stüdyosu</Link>
    <header>
      <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-800 dark:text-amber-300">Tarih içerik yönetimi</p>
      <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">{titles[resource]}</h1>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">{(rows ?? []).length} kayıt listeleniyor · Yeni içerikler varsayılan olarak taslaktır.</p>
    </header>
    <section className="rounded-2xl border border-amber-200 bg-amber-50/60 p-4 dark:border-amber-900 dark:bg-amber-950/20 sm:p-5">
      <h2 className="mb-3 font-black">Yeni kayıt oluştur</h2>
      <HistoryAdminForm resource={resource} fields={fields} />
    </section>
    <section className="space-y-3">
      <h2 className="font-black">Mevcut kayıtlar</h2>
      {(rows ?? []).length ? (rows ?? []).map((row: any) => {
        const label = row.title ?? row.term ?? "Başlıksız kayıt";
        return <details key={row.id} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <summary className="flex cursor-pointer list-none items-center gap-3">
            <span className="min-w-0 flex-1"><span className="block truncate font-bold">{label}</span><span className="mt-1 block text-xs text-slate-500">{row.slug ?? "slug yok"}</span></span>
            <span className={"shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold " + (row.published ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300" : "bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200")}>{row.published ? "Yayında" : "Taslak"}</span>
            <span className="text-xs text-slate-400">{row.needs_review ? "İnceleme bekliyor" : "İnceleme tamam"}</span>
          </summary>
          <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
            <HistoryAdminForm resource={resource} fields={fields} initial={row} />
          </div>
        </details>;
      }) : <p className="rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-500 dark:border-slate-700">Henüz kayıt yok. Üstteki formdan ilk içeriği oluşturabilirsin.</p>}
    </section>
  </div>;
}
