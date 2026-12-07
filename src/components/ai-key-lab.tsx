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

type Provider = "openai" | "google" | "anthropic";
type Message = { role: "user" | "assistant"; content: string };
type ApiResult = {
  models?: string[];
  answer?: string;
  tested?: boolean;
  error?: string;
  modelUsed?: string;
  fallbackUsed?: boolean;
  retryUsed?: boolean;
  retryCount?: number;
  attempts?: number;
  notice?: string;
};

const PROVIDERS: Array<{
  id: Provider;
  name: string;
  detail: string;
  placeholder: string;
  keyUrl: string;
  keyLink: string;
}> = [
  {
    id: "openai",
    name: "OpenAI",
    detail: "GPT modelleri",
    placeholder: "sk-...",
    keyUrl: "https://platform.openai.com/api-keys",
    keyLink: "OpenAI Platform"
  },
  {
    id: "google",
    name: "Google Gemini",
    detail: "Google AI Studio",
    placeholder: "AIza...",
    keyUrl: "https://aistudio.google.com/app/apikey",
    keyLink: "Google AI Studio"
  },
  {
    id: "anthropic",
    name: "Anthropic Claude",
    detail: "Claude modelleri",
    placeholder: "sk-ant-...",
    keyUrl: "https://console.anthropic.com/settings/keys",
    keyLink: "Claude Console"
  }
];

async function callAiApi(payload: Record<string, unknown>): Promise<ApiResult> {
  const response = await fetch("/api/ai-laboratuvar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
    body: JSON.stringify(payload)
  });

  const result = await response.json().catch(() => ({})) as ApiResult;
  if (!response.ok) throw new Error(result.error || "İstek tamamlanamadı.");
  return result;
}

export function AiKeyLab() {
  const [provider, setProvider] = useState<Provider>("openai");
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [models, setModels] = useState<string[]>([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [connecting, setConnecting] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [connected, setConnected] = useState(false);
  const [modelTesting, setModelTesting] = useState(false);
  const [modelTestPassed, setModelTestPassed] = useState(false);

  const selectedProvider = PROVIDERS.find((item) => item.id === provider) ?? PROVIDERS[0];

  function reportModelResult(result: ApiResult) {
    if (result.fallbackUsed && result.modelUsed) {
      setSelectedModel(result.modelUsed);
      setNotice(result.notice ?? ("Google modeli yoğun olduğu için yanıt " + result.modelUsed + " ile üretildi."));
    } else if (result.retryUsed || (result.retryCount ?? 0) > 0) {
      setNotice(result.notice ?? ("Google modeli geçici olarak yoğun olduğu için aynı istek otomatik tekrarlandı. Deneme sayısı: " + (result.attempts ?? 2) + "."));
    } else {
      setNotice("");
    }
  }

  const canSend = useMemo(
    () => connected && Boolean(selectedModel.trim()) && Boolean(draft.trim()) && !sending && !modelTesting,
    [connected, selectedModel, draft, sending, modelTesting]
  );

  function changeProvider(nextProvider: Provider) {
    if (nextProvider === provider || connecting || sending || modelTesting) return;
    setProvider(nextProvider);
    setApiKey("");
    setShowKey(false);
    setModels([]);
    setSelectedModel("");
    setMessages([]);
    setDraft("");
    setConnected(false);
    setModelTestPassed(false);
    setError("");
    setNotice("");
  }

  async function connectKey(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    setError("");
    setNotice("");

    const candidate = apiKey.trim();
    if (candidate.length < 20) {
      setError("Önce seçtiğin sağlayıcıya ait geçerli bir API anahtarı gir.");
      return;
    }

    setConnecting(true);
    setConnected(false);
    setModels([]);
    setSelectedModel("");
    setModelTestPassed(false);
    try {
      const result = await callAiApi({ action: "models", provider, apiKey: candidate });
      const available = result.models ?? [];
      if (available.length === 0) {
        throw new Error("Bu anahtarla metin üretebilen bir model listelenemedi.");
      }

      setModels(available);
      const preferred =
        provider === "google"
          ? available.find((model) => /^gemini-3\.8-flash$/i.test(model))
            ?? available.find((model) => /^gemini-3\.5-flash-lite$/i.test(model))
            ?? available.find((model) => /flash/i.test(model))
          : provider === "anthropic"
            ? available.find((model) => /sonnet/i.test(model)) ?? available.find((model) => /haiku/i.test(model))
            : available.find((model) => /^gpt-/i.test(model));
      setSelectedModel(preferred ?? available[0]);
      setMessages([]);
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

  async function testSelectedModel() {
    const model = selectedModel.trim();
    if (!connected || !apiKey.trim() || !model || modelTesting || sending) return;

    setError("");
    setModelTestPassed(false);
    setModelTesting(true);
    try {
      const result = await callAiApi({
        action: "test",
        provider,
        apiKey: apiKey.trim(),
        model
      });
      if (!result.tested || !result.answer) {
        throw new Error("Seçilen model bağlantı testini tamamlayamadı.");
      }
      setModelTestPassed(true);
      reportModelResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Model testi başarısız oldu.");
    } finally {
      setModelTesting(false);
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
    setNotice("");
    setSending(true);
    const userMessage: Message = { role: "user", content: prompt };
    const conversation = [...messages.slice(-11), userMessage];

    try {
      const result = await callAiApi({
        action: "respond",
        provider,
        apiKey: apiKey.trim(),
        model: selectedModel.trim(),
        messages: conversation
      });
      if (!result.answer) throw new Error("Modelden yanıt alınamadı.");
      reportModelResult(result);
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
    setModelTestPassed(false);
    setError("");
    setNotice("");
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
              <Sparkles className="h-3 w-3" /> ÇOKLU MODEL DESTEĞİ
            </span>
            <h2 className="mt-2 text-xl font-black tracking-tight text-slate-950 dark:text-white">Kendi anahtarınla sohbet et</h2>
            <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Sağlayıcını seç, kendi API anahtarını güvenli bağlantıyla doğrula, erişebildiğin modellerden birini aç ve sohbete başla.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-violet-700 dark:text-violet-300" />
          <h2 className="font-black">1. Yapay zekâ sağlayıcını seç</h2>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3" role="group" aria-label="Yapay zekâ sağlayıcısı">
          {PROVIDERS.map((item) => {
            const active = provider === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => changeProvider(item.id)}
                disabled={connecting || sending}
                aria-pressed={active}
                className={
                  "flex min-h-[76px] items-center justify-between gap-3 rounded-xl border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 disabled:opacity-60 " +
                  (active
                    ? "border-violet-400 bg-violet-50 ring-1 ring-violet-300 dark:border-violet-400/50 dark:bg-violet-400/10"
                    : "border-slate-200 bg-slate-50 hover:border-violet-300 hover:bg-white dark:border-slate-700 dark:bg-slate-950 dark:hover:bg-slate-900")
                }
              >
                <span>
                  <span className="block text-sm font-black">{item.name}</span>
                  <span className="mt-1 block text-[11px] text-muted-foreground">{item.detail}</span>
                </span>
                {active ? <CheckCircle2 className="h-5 w-5 shrink-0 text-violet-700 dark:text-violet-300" /> : null}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-black">{selectedProvider.name} API anahtarı</h3>
            <p className="mt-1 text-xs text-muted-foreground">Anahtarın yalnızca bağlantı ve sohbet isteklerinde kullanılır.</p>
          </div>
          {connected ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" /> Sohbet modelleri hazır
            </span>
          ) : (
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300">
              Henüz bağlanmadı
            </span>
          )}
        </div>

        <form onSubmit={connectKey} className="mt-4 space-y-3">
          <label htmlFor="provider-api-key" className="block text-sm font-bold">Gizli API anahtarın</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <input
                id="provider-api-key"
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(event) => {
                  setApiKey(event.target.value);
                  setConnected(false);
                  setModels([]);
                  setSelectedModel("");
                  setModelTestPassed(false);
                  setMessages([]);
                }}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                placeholder={provider === "google" ? "AQ... veya AIza..." : selectedProvider.placeholder}
                maxLength={512}
                aria-label={selectedProvider.name + " API anahtarı"}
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
            Anahtar varsayılan olarak gizlenir; tarayıcıda localStorage, oturum deposu veya veritabanına kaydedilmez. İstek, NetRota'nın aynı kaynaklı sunucu uç noktasından seçtiğin sağlayıcıya iletilir. Sayfadan ayrıldığında uygulama belleğinden silinir.
          </p>
          <a href={selectedProvider.keyUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center text-xs font-bold text-violet-700 underline underline-offset-4 dark:text-violet-300">
            {selectedProvider.keyLink} üzerinden API anahtarı oluştur
          </a>
        </form>
      </section>

      {connected ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-black">2. Sohbet modelini seç</h2>
              <p className="mt-1 text-xs text-muted-foreground">Listede metin yanıtı üretmek için uygun modeller bulunur. Ses üretimi (TTS), görsel üretimi ve embedding modelleri otomatik olarak çıkarılır.</p>
            </div>
            <button
              type="button"
              onClick={disconnect}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-bold text-slate-500 transition hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-400/10 dark:hover:text-rose-200"
            >
              <Unplug className="h-3.5 w-3.5" /> Anahtarı unut
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="provider-model-select" className="mb-1.5 block text-xs font-bold">Sohbet modelleri ({models.length})</label>
              <select
                id="provider-model-select"
                value={models.includes(selectedModel) ? selectedModel : ""}
                onChange={(event) => {
                  setSelectedModel(event.target.value);
                  setModelTestPassed(false);
                  setError("");
                  setNotice("");
                }}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="">Bir model seç...</option>
                {models.map((model) => (
                  <option key={model} value={model}>
                    {model === "gemini-3.8-flash" && provider === "google" ? model + " · Önerilen" : model}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="provider-model-manual" className="mb-1.5 block text-xs font-bold">Model kimliğini elle gir</label>
              <input
                id="provider-model-manual"
                type="text"
                value={selectedModel}
                onChange={(event) => {
                  setSelectedModel(event.target.value);
                  setModelTestPassed(false);
                  setError("");
                  setNotice("");
                }}
                placeholder={provider === "google" ? "gemini-3.8-flash" : "Model kimliği"}
                maxLength={128}
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[11px] leading-5 text-muted-foreground">
              Google Gemini için <strong>gemini-...</strong> kimliğini kullan. TTS/ses modelleri metin sohbeti desteklemez; elle girilen model de test sırasında denetlenir.
            </p>
            <button
              type="button"
              onClick={testSelectedModel}
              disabled={!selectedModel.trim() || modelTesting || sending}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 text-xs font-extrabold text-violet-800 transition hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-200 dark:hover:bg-violet-400/15"
            >
              <ShieldCheck className="h-4 w-4" />
              {modelTesting ? "Yanıt testi yapılıyor..." : "Gerçek yanıtla test et"}
            </button>
          </div>

          {modelTestPassed ? (
            <p role="status" className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
              Bağlantı başarılı: {selectedModel}. Model metin yanıtı üretebiliyor.
            </p>
          ) : null}
        </section>
      ) : null}

      {error ? (
        <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">
          <p className="mb-1 text-xs font-black uppercase tracking-wide">İşlem tamamlanamadı</p>
          {error}
        </div>
      ) : null}

      {notice ? (
        <div role="status" className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
          <p className="mb-1 text-xs font-black uppercase tracking-wide">Otomatik kurtarma</p>
          {notice}
        </div>
      ) : null}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 dark:border-slate-800 sm:px-5">
          <div className="flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-violet-700 dark:text-violet-300" />
            <div>
              <h2 className="font-black">3. Yapay zekâ sohbeti</h2>
              <p className="text-[11px] text-muted-foreground">Sohbet geçmişi yalnızca bu sayfanın belleğinde kalır.</p>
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
                Önce API anahtarını doğrula. Ardından sohbet modelini seçip gerçek yanıt testi yap; hazır olduğunda sohbete başlayabilirsin.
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
                  {message.role === "user" ? "Sen" : selectedProvider.name}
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

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 p-4 dark:border-emerald-400/15 dark:bg-emerald-400/5">
          <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
          <div>
            <h3 className="text-sm font-black text-emerald-900 dark:text-emerald-100">Anahtar kalıcı olarak saklanmaz</h3>
            <p className="mt-1 text-xs leading-5 text-emerald-900/80 dark:text-emerald-100/75">Anahtar ve sohbet geçmişi veritabanına, localStorage'a veya oturum deposuna yazılmaz. İstediğin an bağlantıyı kesip anahtarı bellekten temizleyebilirsin.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 dark:border-amber-400/15 dark:bg-amber-400/5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-300" />
          <div>
            <h3 className="text-sm font-black text-amber-900 dark:text-amber-100">Kullanım ücretleri</h3>
            <p className="mt-1 text-xs leading-5 text-amber-900/80 dark:text-amber-100/75">API ücretleri seçtiğin sağlayıcının hesabına yazılır. Model ve token miktarına göre ücret oluşabilir; kullanımını ilgili sağlayıcı panelinden takip et.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
