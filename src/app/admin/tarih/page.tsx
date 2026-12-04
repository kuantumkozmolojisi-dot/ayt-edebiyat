import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, BookOpenText, Clock3, Crown, Landmark, Map as MapIcon, ScrollText, Users } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Tarih İçerik Yönetimi" };

const resources = [
  { table: "history_leaders", href: "/admin/tarih/liderler", title: "Tarihî liderler", text: "Hükümdarlar, devlet adamları ve kurucu liderler için kaynaklı profiller.", icon: Users },
  { table: "history_rulers", href: "/admin/tarih/hukumdarlar", title: "Devletler ve hükümdarlar", text: "Öne çıkan hükümdarlar, devletlerin zirve dönemleri ve kaynaklı hükümdar kronolojisi.", icon: Crown },
  { table: "history_periods", href: "/admin/tarih/history_periods", title: "Dönemler ve üniteler", text: "YKS çalışma haritasındaki ana bölümler.", icon: Landmark },
  { table: "history_topics", href: "/admin/tarih/history_topics", title: "Konu anlatımları", text: "Konu, alt konu, özet ve sınav notları.", icon: BookOpenText },
  { table: "history_concepts", href: "/admin/tarih/history_concepts", title: "Kavram sözlüğü", text: "Terimler, tanımlar ve tarihsel bağlam.", icon: ScrollText },
  { table: "history_events", href: "/admin/tarih/history_events", title: "Kronoloji olayları", text: "Tarih etiketi ve sıralı olay kayıtları.", icon: Clock3 },
  { table: "history_maps", href: "/admin/tarih/history_maps", title: "Tarih haritaları", text: "Kaynaklı haritalar, lejant ve alternatif metin.", icon: MapIcon }
] as const;

export default async function HistoryAdminPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const db = createSupabaseServerClient();
  const databaseResources = resources.filter((resource) => resource.table !== "history_rulers" && resource.table !== "history_leaders");
  const counts = await Promise.all(databaseResources.map(async (resource) => {
    const { count, error } = await db.from(resource.table).select("id", { count: "exact", head: true });
    return { table: resource.table, count: error ? 0 : count ?? 0 };
  }));
  const countByTable = new Map(counts.map((item) => [item.table, item.count]));

  return <div className="mx-auto max-w-6xl space-y-6 pb-8">
    <header className="rounded-3xl border border-slate-800 bg-gradient-to-br from-[#101b2a] via-[#1b2a3b] to-[#49341e] p-6 text-white sm:p-8">
      <p className="text-[10px] font-black uppercase tracking-[.16em] text-amber-200">Yönetim alanı · Tarih</p>
      <h1 className="mt-2 text-2xl font-black sm:text-3xl">Tarih içerik stüdyosu</h1>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-200">Dönemleri, konu anlatımlarını, kavramları, olayları, haritaları ve kaynaklı hükümdar kronolojisini tek yerden incele. Yeni kayıtlar inceleme bekleyen taslak olarak başlar; doğrulanmadan ziyaretçilere açılmaz.</p>
    </header>
    <section className="grid gap-3 sm:grid-cols-2">
      {resources.map((resource) => {
        const Icon = resource.icon;
        return <Link key={resource.table} href={resource.href} className="group flex min-h-32 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-amber-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200"><Icon className="h-5 w-5" /></span>
          <span className="min-w-0 flex-1"><span className="flex items-center justify-between gap-3 font-black">{resource.title}<ArrowRight className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" /></span><span className="mt-1 block text-sm leading-6 text-slate-600 dark:text-slate-400">{resource.text}</span><span className="mt-3 block text-xs font-bold text-amber-800 dark:text-amber-300">{resource.table === "history_rulers" || resource.table === "history_leaders" ? "Kaynaklı, sürümlenen katalog" : (countByTable.get(resource.table) ?? 0) + " kayıt"}</span></span>
        </Link>;
      })}
    </section>
    <p className="text-xs leading-6 text-slate-500">Güvenlik: tüm yazma işlemleri sunucu tarafında yönetici rolünü yeniden kontrol eder. Veritabanı RLS politikaları ikinci koruma katmanıdır.</p>
  </div>;
}
