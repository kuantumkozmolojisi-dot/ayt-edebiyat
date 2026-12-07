"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Bot,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  MessageSquareText,
  RefreshCw,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Unplug
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type ApiResult = {
  models?: string[];
  answer?: string;
  error?: string;
};

async function callAiApi(payload: Record<string, unknown>): Promise<ApiResult> {
  const response = await fetch("/api/ai-laboratuvar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({})) as ApiResult;
  if (!response.ok) {
    throw new Error(result.error || "İstek tamamlanamadı.");
  }
  return result;
}

export function AiKeyLab() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [connected, setConnected] = useState(false);

  const canSend = useMemo(
    () => connected && Boolean(selectedModel) && Boolean(draft.trim()) && !sending,
    [connected, selectedModel, draft, sending]
  );

  async function connectKey(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setError("");

    const candidate = apiKey.trim();
    if (candidate.length < 20) {
      setError("Önce geçerli bir OpenAI API anahtarı gir.");
      return;
    }

    setConnecting(true);
    try {
      const result = await callAiApi({ action: "models", apiKey: candidate });
      const available = result.models ?? [];
      if (available.length === 0) {
        throw new Error("Bu anahtarla kullanılabilir bir metin modeli bulunamadı.");
      }

      setModels(available);
      setSelectedModel(
        available.find((model) => model === "gpt-6.2-sol") ??
        available.find((model) => model.startsWith("gpt-")) ??
        available[0]
      );
      setConnected(true);
      setError("");
    } catch (err) {
      setConnected(false);
      setModels([]);
      setSelectedModel("");
      setError(err instanceof Error ? err.message : "API anahtarı doğrulanamadı.");
    } finally {
      setConnecting(false);
    }
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const prompt = draft.trim();
    if (!prompt || !canSend) return;
    if (prompt.length > 6000) {
      setError("Mesaj en fazla 6.000 karakter olabilir.");
      return;
    }

    setError("");
    setSending(true);
    const userMessage: Message = { role: "user", content: prompt };
    const conversation = [...messages.slice(-11), userMessage];

    try {
      const result = await callAiApi({
        action: "respond",
        apiKey: apiKey.trim(),
        model: selectedModel,
        messages: conversation
      });
      if (!result.answer) throw new Error("Modelden yanıt alınamadı.");
      setMessages((current) => [...current, userMessage, { role: "assistant", content: result.answer ?? "" }]);
      setDraft("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Yanıt alınamadı.");
    } finally {
      setSending(false);
    }
  }

  function disconnect() {
    setApiKey("");
    setShowKey(false);
    setModels([]);
    setSelectedModel("");
    setMessages([]);
    setDraft("");
    setConnected(false);
    setError("");
  }

  return (
    <div className="space-y-5">
      <section className="overflow-hidden rounded-3xl border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 shadow-sm dark:border-violet-400/15 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/20">
            <Bot className="h-6 w-6" />
          </span>
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-200 bg-white/80 px-2.5 py-1 text-[10px] font-black tracking-[.12em] text-violet-800 dark:border-violet-400/20 dark:bg-slate-900/80 dark:text-violet-200">
              <Sparkles className="h-3 w-3" /> KENDİ API ANAHTARINLA
            </span>
            <h2 className="mt-2 text-xl font-black tracking-tight text-slate-950 dark:text-white">Modelini bağla ve sohbete başla</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              OpenAI anahtarını gir, hesabının erişebildiği modellerden birini seç ve kendi API kullanımınla denemeler yap.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-violet-700 dark:text-violet-300" />
            <h2 className="font-black">1. OpenAI API anahtarı</h2>
          </div>
          {connected ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" /> Bağlantı doğrulandı
            </span>
          ) : (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              Henüz bağlanmadı
            </span>
          )}
        </div>

        <form onSubmit={connectKey} className="mt-4 space-y-3">
          <label htmlFor="openai-api-key" className="block text-sm font-bold">Gizli API anahtarın</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <input
                id="openai-api-key"
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(event) => {
                  setApiKey(event.target.value);
                  if (connected) setConnected(false);
                }}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder="sk-..."
                maxLength={512}
                aria-label="OpenAI API anahtarı"
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 pr-12 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
              />
              <button
                type="button"
                onClick={() => setShowKey((value) => !value)}
                aria-label={showKey ? "API anahtarını gizle" : "API anahtarını göster"}
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-white dark:hover:bg-slate-800"
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <button
              type="submit"
              disabled={connecting || apiKey.trim().length < 20}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white shadow-sm transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ShieldCheck className="h-4 w-4" />
              {connecting ? "Kontrol ediliyor..." : connected ? "Model listesini yenile" : "Anahtarı doğrula"}
            </button>
          </div>
          <p className="text-xs leading-5 text-muted-foreground">
            Anahtar yalnızca bu sayfa açıkken bellekte tutulur. Uygulama tarafından veritabanına veya tarayıcı kalıcı depolamasına kaydedilmez. İstek sırasında NetRota sunucusuna iletilir ve oradan OpenAI API'ye gönderilir.
          </p>
          <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center text-xs font-bold text-violet-700 underline underline-offset-4 dark:text-violet-300">
            OpenAI Platform'da API anahtarı oluştur
          </a>
        </form>
      </section>

      {connected ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-black">2. Modelini seç</h2>
              <p className="mt-1 text-xs text-muted-foreground">Anahtarının erişebildiği metin modelleri listelenir. İstersen model kimliğini elle de yazabilirsin.</p>
            </div>
            <button
              type="button"
              onClick={disconnect}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-400/10 dark:hover:text-rose-200"
            >
              <Unplug className="h-3.5 w-3.5" /> Anahtarı unut
            </button>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
            <input
              list="openai-model-list"
              value={selectedModel}
              onChange={(event) => setSelectedModel(event.target.value)}
              placeholder="Örn. gpt-6.2-sol"
              maxLength={128}
              className="h-12 min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
              aria-label="Kullanılacak model"
            />
            <datalist id="openai-model-list">
              {models.map((model) => <option key={model} value={model} />)}
            </datalist>
            <span className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 text-xs font-bold text-emerald-800 dark:border-emerald-400/10 dark:bg-emerald-400/5 dark:text-emerald-200">
              <CheckCircle2 className="h-4 w-4" /> {models.length} model bulundu
            </span>
          </div>
        </section>
      ) : null}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 dark:border-slate-800 sm:px-5">
          <div className="flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-violet-700 dark:text-violet-300" />
            <div>
              <h2 className="font-black">3. Yapay zekâ sohbeti</h2>
              <p className="text-[11px] text-muted-foreground">Sohbet geçmişi bu sayfanın belleğinde kalır.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => { setMessages([]); setError(""); }}
            disabled={messages.length === 0 || sending}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Trash2 className="h-3.5 w-3.5" /> Sohbeti temizle
          </button>
        </div>

        <div className="max-h-[min(58vh,620px)] min-h-64 space-y-3 overflow-y-auto bg-slate-50/70 p-4 dark:bg-slate-950/50 sm:p-5">
          {messages.length === 0 ? (
            <div className="flex min-h-56 flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/10 dark:text-violet-200">
                <Bot className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-black">Henüz mesaj yok</h3>
              <p className="mt-1 max-w-sm text-sm leading-6 text-muted-foreground">
                Önce API anahtarını doğrula, sonra merak ettiğin soruyu aşağıya yaz.
              </p>
            </div>
          ) : (
            messages.map((message, index) => (
              <article
                key={index}
                className={"max-w-[94%] rounded-2xl px-4 py-3 text-sm leading-7 sm:max-w-[88%] " + (
                  message.role === "user"
                    ? "ml-auto rounded-br-md bg-violet-700 text-white"
                    : "mr-auto rounded-bl-md border border-slate-200 bg-white text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                )}
              >
                <p className="mb-1 text-[10px] font-black uppercase tracking-[.14em] opacity-65">
                  {message.role === "user" ? "Sen" : "OpenAI"}
                </p>
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
              </article>
            ))
          )}
          {sending ? (
            <div role="status" className="mr-auto flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <RefreshCw className="h-4 w-4 animate-spin" /> Model yanıt hazırlıyor...
            </div>
          ) : null}
        </div>

        <form onSubmit={sendMessage} className="space-y-3 border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
          <label htmlFor="ai-prompt" className="block text-sm font-bold">Mesajın</label>
          <textarea
            id="ai-prompt"
            rows={3}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={6000}
            placeholder={connected ? "Bir soru yaz veya bir konu hakkında yardım iste..." : "Önce API anahtarını doğrula..."}
            disabled={!connected || sending}
            className="min-h-28 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-muted-foreground">{draft.length.toLocaleString("tr-TR")} / 6.000 karakter</span>
            <button
              type="submit"
              disabled={!canSend}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-5 text-sm font-extrabold text-white shadow-sm transition hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" /> {sending ? "Gönderiliyor..." : "Gönder"}
            </button>
          </div>
        </form>
      </section>

      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">
          {error}
        </div>
      ) : null}

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 dark:border-emerald-400/15 dark:bg-emerald-400/5">
          <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
          <div>
            <h3 className="text-sm font-black text-emerald-900 dark:text-emerald-100">Anahtar saklanmaz</h3>
            <p className="mt-1 text-xs leading-5 text-emerald-900/80 dark:text-emerald-100/75">Anahtar veritabanına veya localStorage'a yazılmaz. Sayfadan ayrılınca uygulama belleğinden silinir.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 dark:border-amber-400/15 dark:bg-amber-400/5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
          <div>
            <h3 className="text-sm font-black text-amber-900 dark:text-amber-100">Kullanım ücretleri</h3>
            <p className="mt-1 text-xs leading-5 text-amber-900/80 dark:text-amber-100/75">API kullanımı OpenAI hesabına yazılır. Model ve token miktarına göre ücret oluşabilir; kullanımını OpenAI Platform'dan takip et.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
