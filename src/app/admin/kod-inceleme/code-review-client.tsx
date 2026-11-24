"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type CodeReviewClientProps = {
  enabled: boolean;
};

const languages = ["TypeScript", "JavaScript", "Python", "HTML/CSS", "SQL", "PHP", "Diğer"];

export function CodeReviewClient({ enabled }: CodeReviewClientProps) {
  const [language, setLanguage] = useState("TypeScript");
  const [code, setCode] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult("");

    if (!enabled) {
      setError("Asistan henüz etkinleştirilmedi.");
      return;
    }
    if (!code.trim()) {
      setError("Önce incelenecek kodu yapıştır.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/admin/code-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ language, code })
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(typeof payload.error === "string" ? payload.error : "İnceleme tamamlanamadı. Tekrar deneyebilirsin.");
        return;
      }

      setResult(typeof payload.result === "string" ? payload.result : "Asistan yanıt üretemedi.");
    } catch {
      setError("Sunucuya bağlanılamadı. Bağlantını kontrol edip tekrar dene.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border bg-card p-4 sm:p-6">
        <div className="space-y-2">
          <label htmlFor="code-language" className="text-sm font-medium">Kod dili</label>
          <select
            id="code-language"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="h-11 w-full rounded-md border bg-background px-3 text-sm"
          >
            {languages.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <label htmlFor="code-snippet" className="text-sm font-medium">İncelenecek kod</label>
            <span className="text-xs tabular-nums text-muted-foreground">{code.length.toLocaleString("tr-TR")} / 12.000</span>
          </div>
          <textarea
            id="code-snippet"
            value={code}
            onChange={(event) => setCode(event.target.value.slice(0, 12000))}
            maxLength={12000}
            rows={16}
            spellCheck={false}
            autoCapitalize="off"
            autoCorrect="off"
            placeholder="İncelemek istediğin kod parçasını buraya yapıştır..."
            className="w-full resize-y rounded-md border bg-background p-3 font-mono text-xs leading-6 outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-describedby="code-snippet-help"
          />
          <p id="code-snippet-help" className="text-xs text-muted-foreground">
            Tek seferde en fazla 12.000 karakter. Gerçek sırları ve erişim anahtarlarını önce kaldır.
          </p>
        </div>

        <button
          type="submit"
          disabled={!enabled || loading || !code.trim()}
          className="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
        >
          {loading ? "Kod inceleniyor..." : "Kodu incele"}
        </button>

        {error ? <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">{error}</p> : null}
      </form>

      {result ? (
        <section className="rounded-xl border bg-card p-4 sm:p-6" aria-labelledby="code-review-result-title">
          <h2 id="code-review-result-title" className="mb-3 text-lg font-semibold">İnceleme sonucu</h2>
          <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-6">{result}</pre>
          <p className="mt-4 border-t pt-3 text-xs text-muted-foreground">
            Önerileri uygulamadan önce kodu ve etkilerini kendin doğrula.
          </p>
        </section>
      ) : null}
    </div>
  );
}
