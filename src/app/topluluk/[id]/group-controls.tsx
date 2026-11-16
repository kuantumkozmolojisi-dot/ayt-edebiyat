"use client";

import { useState } from "react";
import { Check, Copy, LoaderCircle } from "lucide-react";

export function CopyInviteCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setFailed(true);
    }
  }

  return (
    <button type="button" onClick={copyCode}
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-bold text-white transition hover:bg-white/20">
      {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Kopyalandı" : failed ? "Kodu seçip kopyala" : "Kodu kopyala"}
    </button>
  );
}

export function ConfirmActionForm({
  action,
  label,
  message,
  danger = false
}: {
  action: (formData: FormData) => void | Promise<void>;
  label: string;
  message: string;
  danger?: boolean;
}) {
  const [pending, setPending] = useState(false);
  return (
    <form action={action} onSubmit={(event) => {
      if (!window.confirm(message)) event.preventDefault();
      else setPending(true);
    }}>
      <button disabled={pending}
        className={`inline-flex h-9 items-center justify-center rounded-lg border px-3 text-xs font-semibold transition disabled:opacity-60 ${danger ? "border-red-200 text-red-600 hover:bg-red-50" : "hover:bg-muted"}`}>
        {pending ? <LoaderCircle className="mr-2 h-3.5 w-3.5 animate-spin" /> : null}
        {label}
      </button>
    </form>
  );
}
