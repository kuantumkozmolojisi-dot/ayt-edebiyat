"use client";

import { FormEvent, useEffect, useRef, useState, useTransition } from "react";
import { MessageCircle, Send, Loader2 } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { sendStudyGroupMessage } from "../actions";

type ChatMessage = {
  id: string;
  user_id: string;
  display_name: string;
  body: string;
  created_at: string;
};

export function StudyGroupChat({
  groupId,
  currentUserId,
  initialMessages
}: {
  groupId: string;
  currentUserId: string;
  initialMessages: ChatMessage[];
}) {
  const [messages, setMessages] = useState(initialMessages);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let active = true;
    const channel = supabase
      .channel(`study-group-chat-${groupId}`)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "study_group_messages",
        filter: `group_id=eq.${groupId}`
      }, (payload) => {
        const next = payload.new as ChatMessage;
        if (!active) return;
        setMessages((current) => current.some((item) => item.id === next.id)
          ? current
          : [...current, next].slice(-100));
      })
      .subscribe(async (status) => {
        if (status === "SUBSCRIBED") {
          const { data } = await supabase
            .from("study_group_messages")
            .select("id, user_id, display_name, body, created_at")
            .eq("group_id", groupId)
            .order("created_at", { ascending: false })
            .limit(100);
          if (active && data) {
            setMessages((current) => {
              const merged = new Map<string, ChatMessage>();
              for (const message of current) merged.set(message.id, message);
              for (const message of data as ChatMessage[]) merged.set(message.id, message);
              return [...merged.values()]
                .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
                .slice(-100);
            });
          }
        }
      });

    return () => {
      active = false;
      void supabase.removeChannel(channel);
    };
  }, [groupId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = body.trim();
    if (!value || isPending) return;
    setError("");
    startTransition(async () => {
      try {
        await sendStudyGroupMessage(groupId, value);
        setBody("");
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Mesaj gönderilemedi.");
      }
    });
  }

  return (
    <section className="overflow-hidden rounded-2xl border bg-card">
      <div className="flex items-center gap-3 border-b p-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700"><MessageCircle className="h-5 w-5" /></span>
        <div><h2 className="font-bold">Grup sohbeti</h2><p className="text-sm text-muted-foreground">Yalnızca bu grubun üyeleri mesajları görebilir.</p></div>
        <span className="ml-auto rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">{messages.length} mesaj</span>
      </div>
      <div className="max-h-[420px] min-h-52 space-y-3 overflow-y-auto p-4" aria-live="polite" aria-label="Grup mesajları">
        {messages.length ? messages.map((message) => {
          const mine = message.user_id === currentUserId;
          return (
            <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 sm:max-w-[75%] ${mine ? "rounded-br-md bg-violet-700 text-white" : "rounded-bl-md bg-muted text-foreground"}`}>
                <p className={`mb-1 text-[11px] font-bold ${mine ? "text-violet-100" : "text-muted-foreground"}`}>{mine ? "Sen" : message.display_name}</p>
                <p className="whitespace-pre-wrap break-words text-sm leading-6">{message.body}</p>
                <time className={`mt-1 block text-right text-[10px] ${mine ? "text-violet-100" : "text-muted-foreground"}`} dateTime={message.created_at}>
                  {new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" }).format(new Date(message.created_at))}
                </time>
              </div>
            </div>
          );
        }) : <div className="flex min-h-44 flex-col items-center justify-center text-center"><MessageCircle className="h-8 w-8 text-muted-foreground" /><p className="mt-2 text-sm font-semibold">Sohbet henüz başlamadı</p><p className="mt-1 text-xs text-muted-foreground">Grubuna ilk mesajı sen yaz.</p></div>}
        <div ref={bottomRef} />
      </div>
      <form onSubmit={submit} className="border-t p-3 sm:p-4">
        {error ? <p role="alert" className="mb-2 text-xs text-red-600">{error}</p> : null}
        <div className="flex items-end gap-2">
          <label className="sr-only" htmlFor={`group-message-${groupId}`}>Mesajın</label>
          <textarea id={`group-message-${groupId}`} value={body} onChange={(event) => setBody(event.target.value)} maxLength={1000} rows={2} placeholder="Grubuna mesaj yaz..." className="min-h-11 max-h-28 flex-1 resize-y rounded-xl border bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500" />
          <button type="submit" disabled={isPending || !body.trim()} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-bold text-white transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-50">
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}<span className="hidden sm:inline">Gönder</span>
          </button>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">En fazla 1000 karakter. Kişisel bilgilerini ve şifrelerini paylaşma.</p>
      </form>
    </section>
  );
}
