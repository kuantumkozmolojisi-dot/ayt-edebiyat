import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, MessageCircle, ShieldCheck, Trash2 } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { deleteGlobalChatMessageAsAdmin } from "@/app/sohbet/actions";

export const metadata = { title: "Sohbet Denetimi" };
export const dynamic = "force-dynamic";
export const revalidate = 0;

function formatDate(value: string) {
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Istanbul"
  }).format(new Date(value));
}

export default async function AdminChatModerationPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris?next=/admin/sohbet");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const { data, error, count } = await supabase.from("global_chat_messages")
    .select("id, user_id, display_name, body, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .limit(100);

  const messages = data ?? [];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin" className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" /> Yönetim paneli</Link>
      <div>
        <p className="text-xs font-black tracking-[.16em] text-primary">TOPLULUK GÜVENLİĞİ</p>
        <h1 className="mt-2 flex items-center gap-2 text-3xl font-black"><MessageCircle className="size-7" /> Sohbet Denetimi</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Genel sohbetin son 100 mesajını gözden geçir. Uygunsuz veya kişisel bilgi içeren mesajları yönetici yetkisiyle kaldırabilirsin.</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">Toplam mesaj</p><p className="mt-1 text-2xl font-black tabular-nums">{count ?? "—"}</p></div>
        <div className="rounded-2xl border bg-card p-4"><p className="text-xs text-muted-foreground">İncelenen son kayıt</p><p className="mt-1 text-2xl font-black tabular-nums">{messages.length}</p></div>
      </div>
      {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">Sohbet mesajları yüklenemedi. RLS ve veritabanı bağlantısını kontrol et.</p> : null}
      {!error && messages.length === 0 ? <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">Henüz sohbet mesajı yok.</div> : null}
      <div className="space-y-3">
        {messages.map((message: any) => (
          <article key={message.id} className="rounded-2xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-extrabold">{message.display_name || "Üye"}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">{formatDate(message.created_at)} · {String(message.user_id).slice(0, 8)}</p>
              </div>
              <form action={deleteGlobalChatMessageAsAdmin}>
                <input type="hidden" name="message_id" value={message.id} />
                <button type="submit" className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"><Trash2 className="size-3.5" /> Mesajı kaldır</button>
              </form>
            </div>
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6">{message.body}</p>
          </article>
        ))}
      </div>
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4 shrink-0" /> Silme işlemi hem sunucuda yönetici rolünü hem de veritabanındaki RLS politikasını kontrol eder. Kullanıcıların kişisel hesap ve test verilerine erişim verilmez.</p>
    </div>
  );
}
