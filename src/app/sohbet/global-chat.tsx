"use client";
import { FormEvent, useEffect, useRef, useState, useTransition } from "react";
import { Eye, Loader2, MessageCircle, Send, Sparkles, Trash2, Wifi, WifiOff } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { deleteGlobalChatMessage, loadGlobalChatMessageViews, loadOlderGlobalChatMessages, markGlobalChatMessagesViewed, sendGlobalChatMessage, type ChatMessageView } from "./actions";

export type ChatMessage = { id: string; user_id: string; display_name: string; body: string; created_at: string };
type ConnectionState = "connecting" | "connected" | "reconnecting" | "offline";
function initials(name: string) { return (name || "Ü").trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("tr-TR"); }
function messageDay(value: string) {
  const date = new Date(value), today = new Date(), yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Bugün";
  if (date.toDateString() === yesterday.toDateString()) return "Dün";
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export function GlobalChat({ currentUserId, isAdmin, initialMessages, initialHasMore, initialViews }: { currentUserId: string; isAdmin: boolean; initialMessages: ChatMessage[]; initialHasMore: boolean; initialViews: ChatMessageView[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [connection, setConnection] = useState<ConnectionState>("connecting");
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [viewsByMessage, setViewsByMessage] = useState<Record<string, ChatMessageView[]>>(() => initialViews.reduce<Record<string, ChatMessageView[]>>((map, view) => { (map[view.message_id] ??= []).push(view); return map; }, {}));
  const [expandedViewersId, setExpandedViewersId] = useState<string | null>(null);
  const [loadingViewersId, setLoadingViewersId] = useState<string | null>(null);
  const [viewersError, setViewersError] = useState("");
  const viewedIdsRef = useRef(new Set(initialViews.filter((view) => view.user_id === currentUserId).map((view) => view.message_id)));
  const [isPending, startTransition] = useTransition();
  const scrollRef = useRef<HTMLDivElement>(null), textareaRef = useRef<HTMLTextAreaElement>(null);
  const stickToBottomRef = useRef(true), initialScrollRef = useRef(true);
  const previousHeightRef = useRef<number | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let active = true;
    const channel = supabase.channel("global-community-chat")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "global_chat_messages" }, (payload) => {
        const next = payload.new as ChatMessage;
        if (active) setMessages((current) => current.some((item) => item.id === next.id) ? current : [...current, next].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime() || a.id.localeCompare(b.id)));
      })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "global_chat_messages" }, (payload) => {
        const deleted = payload.old as Partial<ChatMessage>;
        if (active && deleted.id) setMessages((current) => current.filter((item) => item.id !== deleted.id));
      })
      .subscribe((status) => {
        if (!active) return;
        if (status === "SUBSCRIBED") setConnection("connected");
        else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") setConnection("reconnecting");
        else if (status === "CLOSED") setConnection("offline");
      });
    return () => { active = false; void supabase.removeChannel(channel); };
  }, []);

  useEffect(() => {
    const root = scrollRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const messageById = new Map(messages.map((message) => [message.id, message]));
    const observer = new IntersectionObserver((entries) => {
      const newlyViewed = entries
        .filter((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.6)
        .map((entry) => (entry.target as HTMLElement).dataset.chatMessageId)
        .filter((id): id is string => {
          const message = id ? messageById.get(id) : undefined;
          if (!id || !message || message.user_id === currentUserId || viewedIdsRef.current.has(id)) return false;
          viewedIdsRef.current.add(id);
          return true;
        });
      if (!newlyViewed.length) return;
      void markGlobalChatMessagesViewed(newlyViewed).then((result) => {
        if (!result.ok || !result.views.length) return;
        setViewsByMessage((current) => {
          const next = { ...current };
          for (const view of result.views) {
            const existing = next[view.message_id] ?? [];
            if (!existing.some((item) => item.user_id === view.user_id)) next[view.message_id] = [...existing, view];
          }
          return next;
        });
      }).catch((cause) => {
        console.error("Mesaj görüntüleme kaydı beklenmeyen hata verdi:", cause);
      });
    }, { root, threshold: [0.6] });
    root.querySelectorAll<HTMLElement>("[data-chat-message-id]").forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [messages, currentUserId]);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let active = true;
    const channel = supabase.channel("global-community-chat-views")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "global_chat_message_views" }, (payload) => {
        if (!active) return;
        const view = payload.new as ChatMessageView;
        if (!view?.message_id || !view?.user_id) return;
        if (view.user_id === currentUserId) viewedIdsRef.current.add(view.message_id);
        setViewsByMessage((current) => {
          const existing = current[view.message_id] ?? [];
          if (existing.some((item) => item.user_id === view.user_id)) return current;
          return { ...current, [view.message_id]: [...existing, view] };
        });
      })
      .subscribe();
    return () => { active = false; void supabase.removeChannel(channel); };
  }, [currentUserId]);

  async function toggleViewers(messageId: string) {
    if (expandedViewersId === messageId) { setExpandedViewersId(null); setViewersError(""); return; }
    setExpandedViewersId(messageId);
    setViewersError("");
    setLoadingViewersId(messageId);
    try {
      const result = await loadGlobalChatMessageViews(messageId);
      if (!result.ok) {
        setViewersError(result.reason === "not_configured"
          ? "Görüntülenme özelliği henüz etkinleştirilmedi. Sohbeti kullanmaya devam edebilirsin."
          : "Görüntüleyenler şu anda yüklenemiyor. Biraz sonra tekrar dene.");
      } else {
        setViewsByMessage((current) => ({ ...current, [messageId]: result.views }));
      }
    } catch (cause) {
      console.error("Görüntüleyen listesi açılamadı:", cause);
      setViewersError("Görüntüleyenler şu anda yüklenemiyor. Biraz sonra tekrar dene.");
    } finally {
      setLoadingViewersId(null);
    }
  }

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;
    if (previousHeightRef.current !== null) {
      element.scrollTop += element.scrollHeight - previousHeightRef.current;
      previousHeightRef.current = null;
    } else if (initialScrollRef.current || stickToBottomRef.current) {
      element.scrollTop = element.scrollHeight;
      initialScrollRef.current = false;
    }
  }, [messages]);

  function handleScroll() {
    const element = scrollRef.current;
    if (element) stickToBottomRef.current = element.scrollHeight - element.scrollTop - element.clientHeight < 100;
  }

  async function loadOlder() {
    if (loadingOlder || !hasMore || !messages.length || !scrollRef.current) return;
    setLoadingOlder(true); setError("");
    try {
      const oldest = messages[0], element = scrollRef.current;
      const result = await loadOlderGlobalChatMessages({ created_at: oldest.created_at, id: oldest.id });
      previousHeightRef.current = element.scrollHeight;
      setMessages((current) => {
        const existing = new Set(current.map((item) => item.id));
        return [...result.messages.filter((item) => !existing.has(item.id)), ...current];
      });
      setHasMore(result.hasMore);
      if (!result.messages.length) previousHeightRef.current = null;
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Eski mesajlar yüklenemedi."); }
    finally { setLoadingOlder(false); }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = body.trim();
    if (!value || isPending) return;
    setError("");
    stickToBottomRef.current = true;
    startTransition(async () => {
      try { await sendGlobalChatMessage(value); setBody(""); stickToBottomRef.current = true; textareaRef.current?.focus(); }
      catch (cause) { setError(cause instanceof Error ? cause.message : "Mesaj gönderilemedi. Tekrar deneyebilirsin."); }
    });
  }

  async function removeMessage(message: ChatMessage) {
    if (deletingId || !window.confirm("Bu mesajı sohbetten silmek istiyor musun?")) return;
    setDeletingId(message.id); setError("");
    try { await deleteGlobalChatMessage(message.id); setMessages((current) => current.filter((item) => item.id !== message.id)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Mesaj silinemedi."); }
    finally { setDeletingId(null); }
  }

  const connectionLabel = connection === "connected" ? "Canlı" : connection === "offline" ? "Bağlantı yok" : connection === "reconnecting" ? "Yeniden bağlanıyor" : "Bağlanıyor";
  const ConnectionIcon = connection === "connected" ? Wifi : WifiOff;

  return (
    <section className="overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-card shadow-xl shadow-violet-950/5 dark:border-violet-900/60">
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-900 px-5 py-5 text-white sm:px-6">
        <div className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-violet-400/15 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10"><MessageCircle className="size-6 text-violet-100" /></div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2"><h2 className="font-bold tracking-tight">Genel sohbet</h2>
              <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${connection === "connected" ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-200" : "border-amber-300/20 bg-amber-400/10 text-amber-100"}`}><ConnectionIcon className="size-3" /> {connectionLabel}</span>
            </div>
            <p className="mt-0.5 text-xs text-indigo-200">Tüm AYT Edebiyat üyeleri burada buluşabilir.</p>
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-2 text-[11px] text-indigo-200"><Sparkles className="size-3.5" /><span>Son {messages.length} yüklenmiş mesaj · Eski mesajlar da açılabilir</span></div>
      </div>

      <div ref={scrollRef} onScroll={handleScroll} className="max-h-[560px] min-h-72 space-y-4 overflow-y-auto bg-gradient-to-b from-violet-50/60 via-background to-background p-4 sm:p-5 dark:from-violet-950/10" aria-live="polite" aria-label="Genel sohbet mesajları">
        {hasMore ? <div className="flex justify-center pb-2"><button type="button" onClick={loadOlder} disabled={loadingOlder} className="rounded-full border bg-card px-4 py-2 text-xs font-semibold text-muted-foreground transition hover:border-violet-300 hover:text-violet-700 disabled:opacity-50">{loadingOlder ? <><Loader2 className="mr-1 inline size-3 animate-spin" /> Yükleniyor...</> : "Daha eski mesajları yükle"}</button></div> : null}
        {messages.length ? messages.map((message, index) => {
          const mine = message.user_id === currentUserId, previous = messages[index - 1];
          const showDay = !previous || messageDay(previous.created_at) !== messageDay(message.created_at);
          return <div key={message.id}>
            {showDay ? <div className="my-3 flex items-center gap-3"><span className="h-px flex-1 bg-border" /><span className="rounded-full border bg-background px-3 py-1 text-[10px] font-semibold text-muted-foreground">{messageDay(message.created_at)}</span><span className="h-px flex-1 bg-border" /></div> : null}
            <div data-chat-message-id={message.id} className={`flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}>
              {!mine ? <div className="mb-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-[10px] font-bold text-white">{initials(message.display_name)}</div> : null}
              <div className="relative mb-1 shrink-0">
                <button type="button" onClick={() => void toggleViewers(message.id)} aria-label={`${viewsByMessage[message.id]?.length ?? 0} kişi gördü; görüntüleyenleri aç`} aria-expanded={expandedViewersId === message.id} title="Mesajı görenleri göster" className={`flex size-7 items-center justify-center rounded-full border text-[10px] font-bold shadow-sm transition ${viewsByMessage[message.id]?.length ? "border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300" : "border-border bg-card text-muted-foreground hover:border-violet-300 hover:text-violet-700"}`}>
                  {loadingViewersId === message.id ? <Loader2 className="size-3 animate-spin" /> : viewsByMessage[message.id]?.length ? viewsByMessage[message.id].length : <Eye className="size-3" />}
                </button>
                {expandedViewersId === message.id ? <div className="absolute bottom-9 left-0 z-20 w-52 rounded-xl border bg-card p-3 text-left shadow-xl">
                  <p className="text-xs font-bold">Mesajı görenler</p>
                  {viewersError ? <p className="mt-2 text-[11px] leading-4 text-muted-foreground">{viewersError}</p> : (viewsByMessage[message.id] ?? []).length ? <ul className="mt-2 max-h-36 space-y-2 overflow-y-auto">{viewsByMessage[message.id].map((view) => <li key={view.user_id} className="flex items-center gap-2 text-xs"><span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">{initials(view.display_name)}</span><span className="min-w-0 flex-1 truncate">{view.display_name}</span><span className="text-[9px] text-muted-foreground">{new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" }).format(new Date(view.viewed_at))}</span></li>)}</ul> : <p className="mt-2 text-[11px] text-muted-foreground">Henüz görüntüleyen yok.</p>}
                  <button type="button" onClick={() => setExpandedViewersId(null)} className="mt-2 text-[10px] font-semibold text-violet-700 dark:text-violet-300">Kapat</button>
                </div> : null}
              </div>
              <div className={`flex max-w-[86%] flex-col sm:max-w-[76%] ${mine ? "items-end" : "items-start"}`}>
                <div className={`mb-1 flex items-center gap-2 px-1 text-[10px] font-semibold ${mine ? "text-violet-700 dark:text-violet-300" : "text-muted-foreground"}`}>
                  <span>{mine ? "Sen" : message.display_name}</span>
                  <time className="font-normal opacity-75" dateTime={message.created_at}>{new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" }).format(new Date(message.created_at))}</time>
                  {(mine || isAdmin) ? <button type="button" onClick={() => removeMessage(message)} disabled={deletingId === message.id} aria-label="Mesajı sil" title={isAdmin && !mine ? "Mesajı yönetici olarak sil" : "Mesajını sil"} className="rounded p-1 text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive disabled:opacity-40">{deletingId === message.id ? <Loader2 className="size-3 animate-spin" /> : <Trash2 className="size-3" />}</button> : null}
                </div>
                <div className={`rounded-2xl px-4 py-3 shadow-sm ${mine ? "rounded-br-md bg-gradient-to-br from-violet-700 to-indigo-700 text-white" : "rounded-bl-md border border-border/70 bg-card text-foreground"}`}><p className="whitespace-pre-wrap break-words text-[13px] leading-6">{message.body}</p></div>
              </div>
              {mine ? <div className="mb-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-700 text-[10px] font-bold text-white">Sen</div> : null}
            </div>
          </div>;
        }) : <div className="flex min-h-64 flex-col items-center justify-center px-4 text-center"><div className="flex size-16 items-center justify-center rounded-3xl border border-violet-200 bg-violet-100 text-violet-700 dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300"><MessageCircle className="size-7" /></div><p className="mt-4 font-bold">İlk mesajı sen gönder!</p><p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">Bir soru sor, çalışma hedefini paylaş veya topluluğa merhaba de.</p></div>}
      </div>

      <form onSubmit={submit} className="border-t bg-card p-3 sm:p-4">
        {error ? <p role="alert" className="mb-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p> : null}
        {connection !== "connected" ? <p className="mb-2 text-[11px] text-amber-600">Canlı bağlantı kurulana kadar yeni mesajlar anında görünmeyebilir.</p> : null}
        <div className="flex items-end gap-2 rounded-2xl border bg-background p-2 focus-within:ring-2 focus-within:ring-violet-500/40">
          <textarea ref={textareaRef} value={body} onChange={(event) => setBody(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); event.currentTarget.form?.requestSubmit(); } }} maxLength={1000} rows={1} placeholder="Topluluğa bir mesaj yaz..." aria-label="Mesajın" className="max-h-32 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground/70" />
          <button type="submit" disabled={isPending || !body.trim()} aria-label="Mesajı gönder" className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-700 text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">{isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}</button>
        </div>
        <div className="flex items-center justify-between gap-3 px-1 pt-2"><p className="text-[10px] text-muted-foreground">Enter ile gönder · Shift + Enter ile alt satır</p><p className={`text-[10px] tabular-nums ${body.length > 900 ? "text-amber-600" : "text-muted-foreground"}`}>{body.length}/1000</p></div>
        <p className="px-1 pt-1 text-[10px] leading-4 text-muted-foreground">Kişisel bilgilerini paylaşma; saygılı ve konuya uygun mesajlar yaz.</p>
      </form>
    </section>
  );
}
