import { redirect } from "next/navigation";
import { MessageCircle, ShieldCheck, Users } from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { GlobalChat, type ChatMessage } from "./global-chat";
import type { ChatMessageView } from "./actions";

export const metadata = { title: "Genel Sohbet" };

export default async function GeneralChatPage() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/giris?next=/sohbet");

  const [{ data, error }, { data: profile }] = await Promise.all([
    supabase.from("global_chat_messages").select("id, user_id, display_name, body, created_at").order("created_at", { ascending: false }).order("id", { ascending: false }).limit(50),
    supabase.from("profiles").select("role").eq("id", user.id).maybeSingle()
  ]);
  const messages = ((data ?? []) as ChatMessage[]).reverse();
  const messageIds = messages.map((message) => message.id);
  const { data: initialViews } = messageIds.length
    ? await supabase.from("global_chat_message_views").select("message_id, user_id, display_name, viewed_at").in("message_id", messageIds)
    : { data: [] as ChatMessageView[] };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm font-semibold text-violet-700 dark:text-violet-300"><Users className="h-4 w-4" /> AYT Edebiyat topluluğu</div>
        <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Herkes burada buluşuyor.</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Özel bir çalışma grubuna katılmadan diğer öğrencilerle konuş, soru sor ve çalışma motivasyonunu paylaş.</p>
      </div>
      {error ? <div role="alert" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">Genel sohbet verileri şu anda yüklenemedi. Lütfen sayfayı yenileyip tekrar dene.</div> : null}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-2xl border bg-card p-4"><span className="flex size-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-300"><MessageCircle className="size-5" /></span><div><p className="text-sm font-bold">Tek ortak oda</p><p className="text-xs text-muted-foreground">Herkes aynı sohbeti görür.</p></div></div>
        <div className="flex items-center gap-3 rounded-2xl border bg-card p-4"><span className="flex size-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"><ShieldCheck className="size-5" /></span><div><p className="text-sm font-bold">Üyelere özel</p><p className="text-xs text-muted-foreground">Mesajları yalnızca giriş yapanlar görür.</p></div></div>
      </div>
      {!error ? <GlobalChat currentUserId={user.id} isAdmin={profile?.role === "admin"} initialMessages={messages} initialHasMore={messages.length === 50} initialViews={(initialViews ?? []) as ChatMessageView[]} /> : null}
    </div>
  );
}
