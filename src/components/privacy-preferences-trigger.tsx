"use client";

export function PrivacyPreferencesTrigger() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("ayt:open-privacy-preferences"))}
      className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200"
    >
      Gizlilik tercihleri
    </button>
  );
}
