"use client";

import { FormEvent, useEffect, useRef, useState, useTransition } from "react";
import { MessageCircle, Send, Loader2, Sparkles, Users } from "lucide-react";
import { subscribeToAppwriteTable } from "@/lib/appwrite/realtime";
import { sendStudyGroupMessage } from "../actions";

type ChatMessage = {
  id: string;
  user_id: string;
  display_name: string;
  body: string;
  created_at: string;
};

function initials(name: string) {
  return (name || "Ü").trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toLocaleUpperCase("tr-TR");
}

function messageDay(value: string) {
  const date = new Date(value);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (date.toDateString() === today.toDateString()) return "Bugün";
  if (date.toDateString() === yesterday.toDateString()) return "Dün";
  return new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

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
  const [connection, setConnection] = useState<"connecting" | "connected" | "reconnecting">("connecting");
  const [isPending, startTransition] = useTransition();
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => Promise<void>) | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const stop = async () => { const current = unsubscribe; unsubscribe = null; if (current) await current(); };
    const connect = async () => {
      if (!active) return;
      try {
        unsubscribe = await subscribeToAppwriteTable("study_group_messages", (event) => {
          if (!active || !event.events.some((name) => name.endsWith(".create"))) return;
          const row = event.payload;
          if (String(row.group_id ?? "") !== groupId) return;
          const next: ChatMessage = { id: String(row.$id ?? ""), user_id: String(row.user_id ?? ""), display_name: String(row.display_name ?? "Öğrenci"), body: String(row.body ?? ""), created_at: String(row.created_at ?? new Date().toISOString()) };
          if (!next.id) return;
          setMessages((current) => current.some((item) => item.id === next.id) ? current : [...current, next].slice(-100));
        });
        if (!active) { await stop(); return; }
        setConnection("connected");
        timer = setTimeout(() => { setConnection("reconnecting"); void rotate(); }, 10 * 60 * 1000);
      } catch { if (active) { setConnection("reconnecting"); timer = setTimeout(() => void connect(), 5000); } }
    };
    const rotate = async () => { await stop(); if (active) void connect(); };
    void connect();
    return () => { active = false; if (timer) clearTimeout(timer); void stop(); };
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
        textareaRef.current?.focus();
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Mesaj gönderilemedi.");
      }
    });
  }

  return (
    <section className="overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-card shadow-xl shadow-violet-950/5 dark:border-violet-900/60">
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-indigo-950 to-violet-900 px-5 py-5 text-white sm:px-6">
        <div className="pointer-events-none absolute -right-10 -top-16 size-48 rounded-full bg-violet-400/15 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner">
            <MessageCircle className="size-6 text-violet-100" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-bold tracking-tight">Çalışma odası</h2>
              <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${connection === "connected" ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-200" : "border-amber-300/20 bg-amber-400/10 text-amber-100"}`}>
                <span className={`size-1.5 rounded-full ${connection === "connected" ? "bg-emerald-300" : "bg-amber-300"}`} /> {connection === "connected" ? "Canlı" : connection === "connecting" ? "Bağlanıyor" : "Yeniden bağlanıyor"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-indigo-200">Grubunla konuş, sorularını paylaş ve birlikte ilerle.</p>
          </div>
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-medium text-indigo-100 sm:flex">
            <Users className="size-4" /> Özel grup
          </div>
        </div>
        <div className="relative mt-4 flex items-center gap-2 text-[11px] text-indigo-200">
          <Sparkles className="size-3.5" />
          <span>{messages.length} mesaj · Son 100 mesaj bu ekranda gösterilir</span>
        </div>
      </div>

      <div className="max-h-[520px] min-h-64 space-y-4 overflow-y-auto bg-gradient-to-b from-violet-50/60 via-background to-background p-4 sm:p-5 dark:from-violet-950/10" aria-live="polite" aria-label="Grup mesajları">
        {messages.length ? messages.map((message, index) => {
          const mine = message.user_id === currentUserId;
          const previous = messages[index - 1];
          const showDay = !previous || messageDay(previous.created_at) !== messageDay(message.created_at);
          return (
            <div key={message.id}>
              {showDay ? (
                <div className="my-3 flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="rounded-full border bg-background px-3 py-1 text-[10px] font-semibold text-muted-foreground">{messageDay(message.created_at)}</span>
                  <span className="h-px flex-1 bg-border" />
                </div>
              ) : null}
              <div className={`flex items-end gap-2.5 ${mine ? "justify-end" : "justify-start"}`}>
                {!mine ? (
                  <div className="mb-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-[10px] font-bold text-white shadow-sm">
                    {initials(message.display_name)}
                  </div>
                ) : null}
                <div className={`max-w-[86%] sm:max-w-[76%] ${mine ? "items-end" : "items-start"} flex flex-col`}>
                  <div className={`mb-1 flex items-center gap-2 px-1 text-[10px] font-semibold ${mine ? "text-violet-700 dark:text-violet-300" : "text-muted-foreground"}`}>
                    <span>{mine ? "Sen" : message.display_name}</span>
                    <time className="font-normal opacity-75" dateTime={message.created_at}>
                      {new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit" }).format(new Date(message.created_at))}
                    </time>
                  </div>
                  <div className={`rounded-2xl px-4 py-3 shadow-sm ${mine
                    ? "rounded-br-md bg-gradient-to-br from-violet-700 to-indigo-700 text-white shadow-violet-900/10"
                    : "rounded-bl-md border border-border/70 bg-card text-foreground"}`}>
                    <p className="whitespace-pre-wrap break-words text-[13px] leading-6">{message.body}</p>
                  </div>
                </div>
                {mine ? (
                  <div className="mb-1 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-700 text-[10px] font-bold text-white shadow-sm">Sen</div>
                ) : null}
              </div>
            </div>
          );
        }) : (
          <div className="flex min-h-56 flex-col items-center justify-center px-4 text-center">
            <div className="flex size-16 items-center justify-center rounded-3xl border border-violet-200 bg-violet-100 text-violet-700 shadow-sm dark:border-violet-900 dark:bg-violet-950/50 dark:text-violet-300">
              <MessageCircle className="size-7" />
            </div>
            <p className="mt-4 font-bold">Sohbeti sen başlat!</p>
            <p className="mt-1 max-w-xs text-xs leading-5 text-muted-foreground">Bir soru sor, çalışma hedefini paylaş veya grubuna merhaba de.</p>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={submit} className="border-t bg-card p-3 sm:p-4">
        {error ? <p role="alert" className="mb-2 rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p> : null}
        <div className="flex items-end gap-2 rounded-2xl border bg-background p-2 shadow-inner transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-500/15">
          <label className="sr-only" htmlFor={`group-message-${groupId}`}>Mesajın</label>
          <textarea
            ref={textareaRef}
            id={`group-message-${groupId}`}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                event.currentTarget.form?.requestSubmit();
              }
            }}
            maxLength={1000}
            rows={1}
            placeholder="Grubuna bir mesaj yaz..."
            className="max-h-32 min-h-10 flex-1 resize-y bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground/70"
          />
          <button type="submit" disabled={isPending || !body.trim()} aria-label="Mesajı gönder" className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-indigo-700 text-white shadow-md shadow-violet-900/15 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40">
            {isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          </button>
        </div>
        <div className="flex items-center justify-between gap-3 px-1 pt-2">
          <p className="text-[10px] text-muted-foreground">Enter ile gönder · Shift + Enter ile alt satır</p>
          <p className={`text-[10px] tabular-nums ${body.length > 900 ? "text-amber-600" : "text-muted-foreground"}`}>{body.length}/1000</p>
        </div>
      </form>
    </section>
  );
}
