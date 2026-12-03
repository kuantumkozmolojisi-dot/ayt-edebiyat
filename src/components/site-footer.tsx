import Link from "next/link";
import { Compass } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { PrivacyPreferencesTrigger } from "@/components/privacy-preferences-trigger";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/55 pb-24 dark:border-slate-800 dark:bg-slate-950/30 sm:pb-0">
      <div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="group flex items-center gap-2.5 font-bold tracking-tight text-foreground">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-md shadow-violet-600/15 transition-transform group-hover:-rotate-3">
            <Compass className="size-5" />
          </span>
          <span>{BRAND.name}</span>
        </Link>
        <nav aria-label="Alt gezinme" className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Link href="/" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Ana sayfa</Link>
          <Link href="/edebiyat" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Edebiyat</Link>
          <Link href="/tarih" className="rounded-full px-3 py-1.5 transition-colors hover:bg-amber-50 hover:text-amber-900 dark:hover:bg-amber-400/10 dark:hover:text-amber-200">Tarih</Link>
          <Link href="/hakkinda" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Hakkında</Link>
          <Link href="/tyt-biyoloji" className="rounded-full px-3 py-1.5 transition-colors hover:bg-emerald-50 hover:text-emerald-900 dark:hover:bg-emerald-400/10 dark:hover:text-emerald-200">Biyoloji</Link>
          <Link href="/fizik" className="rounded-full px-3 py-1.5 transition-colors hover:bg-sky-50 hover:text-sky-900 dark:hover:bg-sky-400/10 dark:hover:text-sky-200">Fizik</Link>
          <PrivacyPreferencesTrigger />
        </nav>
        <p className="text-xs leading-5 text-muted-foreground sm:max-w-48 sm:text-right">{BRAND.subjects} için bağımsız YKS çalışma platformu.</p>
      </div>
    </footer>
  );
}
