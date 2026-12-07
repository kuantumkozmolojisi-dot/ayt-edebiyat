"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

const FALLBACK_ROUTES: Array<{ matches: RegExp; href: string }> = [
  { matches: /^\/fizik\/simulasyon$/, href: "/fizik" },
  { matches: /^\/fizik\/[^/]+\/[^/]+\/[^/]+$/, href: "/fizik" },
  { matches: /^\/tyt-biyoloji\/[^/]+\/[^/]+$/, href: "/tyt-biyoloji" },
  { matches: /^\/konular\/[^/]+$/, href: "/konular" },
  { matches: /^\/tarih\/konular\/[^/]+$/, href: "/tarih/konular" },
  { matches: /^\/donemler\/[^/]+$/, href: "/donemler" },
  { matches: /^\/testler\/[^/]+$/, href: "/testler" }
];

export function BackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  const routeFallback = FALLBACK_ROUTES.find((item) => item.matches.test(pathname))?.href;
  const fallbackHref = routeFallback ?? (segments.length > 1 ? `/${segments.slice(0, -1).join("/")}` : "/");

  function handleBack() {
    // Replace the closed detail entry so browser back does not revisit it.
    router.replace(fallbackHref);
  }

  return (
    <div className="mb-6">
      <button
        type="button"
        onClick={handleBack}
        aria-label="Önceki bölüme dön"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
        Geri dön
      </button>
    </div>
  );
}
