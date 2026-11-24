"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BookOpen, LoaderCircle, MessageCircle, Send, Sparkles } from "lucide-react";

type Source = {
  title: string;
  category: string;
  href: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
};

const starterMessage: ChatMessage = {
  role: "assistant",
  content: "Merhaba! Ben AYT Edebiyat çalışma asistanınım. Bir konuyu açıklayabilir, yazar–eser ilişkilerini karşılaştırabilir veya çözemediğin bir soruyu birlikte inceleyebiliriz. Nereden başlayalım?"
};

const examplePrompts = [
  "Tanzimat I. ve II. dönem edebiyatını karşılaştır.",
  "Halk edebiyatında koşma ile semai arasındaki farkları anlat.",
  "Servetifünun sanatçılarının özelliklerini özetle.",
  "Özgün, orta zorlukta bir yazar–eser sorusu hazırla."
];

export function AILiteratureChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([starterMessage]);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, sending]);

  async function sendMessage(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const content = draft.trim();

    if (!content || sending || content.length > 1600) return;

    const updated = [...messages, { role: "user" as const, content }].slice(-8);
    setMessages(updated);
    setDraft("");
    setSending(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updated.map(({ role, content: messageContent }) => ({
            role,
            content: messageContent
          }))
        })
      });

      const data = await response.json() as {
        reply?: string;
        sources?: Source[];
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Yanıt alınamadı. Lütfen tekrar dene.");
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply as string,
          sources: Array.isArray(data.sources) ? data.sources : []
        }
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: error instanceof Error
            ? error.message
            : "Bir bağlantı sorunu oluştu. Lütfen tekrar dene."
        }
      ]);
    } finally {
      setSending(false);
    }
  }

  function resetChat() {
    if (sending) return;
    setMessages([starterMessage]);
    setDraft("");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <section className="relative overflow-hidden rounded-[1.75rem] border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 shadow-[0_18px_55px_-38px_rgba(91,65,180,.4)] dark:border-violet-400/15 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/40 sm:p-7">
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-56 w-56 rounded-full border border-violet-300/50 shadow-[0_0_0_20px_rgba(139,92,246,.04),0_0_0_42px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
        <div className="relative flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-violet-700/20">
            <Sparkles className="h-7 w-7" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[10px] font-black tracking-[.18em] text-violet-700 dark:text-violet-300">AYT EDEBİYAT ASİSTANI</p>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">Ücretsiz beta</span>
            </div>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Sor, öğren, pekiştir.</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300">
              Edebiyat konularını birlikte çalış, yazar ve eserleri karşılaştır, çözemediğin noktaları adım adım öğren.
            </p>
          </div>
        </div>
        <div className="relative mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
          <span className="rounded-xl border border-white/80 bg-white/75 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">Kaynaklı site içeriği</span>
          <span className="rounded-xl border border-white/80 bg-white/75 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">Günlük ücretsiz kota</span>
          <span className="rounded-xl border border-white/80 bg-white/75 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/70">Kayıt olmadan dene</span>
        </div>
      </section>

      <section className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 dark:border-slate-800 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">
              <MessageCircle className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">Sohbet</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-400">Konuşmalar bu oturumda tutulur.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={resetChat}
            disabled={sending}
            className="min-h-10 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:border-violet-400/30 dark:hover:bg-violet-400/10"
          >
            Yeni sohbet
          </button>
        </div>

        <div className="max-h-[58vh] min-h-[360px] space-y-4 overflow-y-auto bg-slate-50/70 p-3 dark:bg-slate-950/30 sm:p-5" aria-live="polite" aria-label="Sohbet mesajları">
          {messages.map((message, index) => (
            <div key={index} className={"flex " + (message.role === "user" ? "justify-end" : "justify-start")}>
              <div className={"max-w-[92%] space-y-2 sm:max-w-[84%] " + (message.role === "user" ? "items-end" : "items-start")}>
                <div className={
                  "rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm " +
                  (message.role === "user"
                    ? "rounded-br-md bg-violet-600 text-white"
                    : "rounded-bl-md border border-slate-200 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100")
                }>
                  <p className="whitespace-pre-wrap break-words">{message.content}</p>
                </div>
                {message.sources && message.sources.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {message.sources.map((source, sourceIndex) => (
                      <Link
                        key={source.href + sourceIndex}
                        href={source.href}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-violet-200/80 bg-violet-50/80 px-2.5 py-1 text-[10px] font-bold text-violet-800 transition hover:bg-violet-100 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200 dark:hover:bg-violet-400/15"
                      >
                        <BookOpen className="h-3 w-3 shrink-0" />
                        <span>{source.category}: {source.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {sending && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
                <LoaderCircle className="h-4 w-4 animate-spin text-violet-600" />
                Yanıt hazırlanıyor…
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-slate-100 p-3 dark:border-slate-800 sm:p-5">
          {messages.length === 1 && (
            <div className="mb-4">
              <p className="mb-2 text-[10px] font-black tracking-[.14em] text-slate-500 dark:text-slate-400">BAŞLAMAK İÇİN BİRİNİ SEÇ</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setDraft(prompt)}
                    className="min-h-10 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs font-semibold text-slate-600 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-200"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={sendMessage} className="space-y-2">
            <label htmlFor="ai-chat-message" className="sr-only">Edebiyat sorun</label>
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm transition focus-within:border-violet-400 focus-within:ring-2 focus-within:ring-violet-100 dark:border-slate-700 dark:bg-slate-950 dark:focus-within:ring-violet-400/10">
              <textarea
                id="ai-chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Örneğin: Millî Edebiyat'ın temel özellikleri nelerdir?"
                rows={2}
                maxLength={1600}
                disabled={sending}
                className="max-h-36 min-h-[52px] flex-1 resize-y bg-transparent px-2 py-2 text-sm leading-6 text-slate-900 outline-none placeholder:text-slate-400 disabled:opacity-60 dark:text-white dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                disabled={sending || draft.trim().length < 2 || draft.length > 1600}
                aria-label="Mesajı gönder"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-700/20 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {sending ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] text-slate-400">
              <span>{draft.length}/1600 karakter</span>
              <span>Yapay zekâ hata yapabilir; kritik bilgileri kaynaklardan kontrol et.</span>
            </div>
          </form>
        </div>
      </section>

      <p className="px-1 text-center text-[11px] leading-5 text-slate-500 dark:text-slate-400">
        Ücretsiz beta, günlük sağlayıcı ve site kullanım limitleriyle çalışır. Sohbet geçmişi hesabına kaydedilmez. Kişisel bilgilerini veya şifrelerini paylaşma.
      </p>
    </div>
  );
}
