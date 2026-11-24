import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PrivacyPreferencesTrigger } from "@/components/privacy-preferences-trigger";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-violet-100/80 bg-white/55 pb-24 dark:border-slate-800 dark:bg-slate-950/30 sm:pb-0">
      <div className="container flex flex-col gap-6 py-9 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="group flex items-center gap-2.5 font-bold tracking-tight text-foreground">
          <span className="flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-md shadow-violet-600/15 transition-transform group-hover:-rotate-3">
            <BookOpen className="size-5" />
          </span>
          <span>Edebiyat & Tarih</span>
        </Link>
        <nav aria-label="Alt gezinme" className="flex flex-wrap gap-2 text-sm text-muted-foreground">
          <Link href="/hakkinda" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Hakkında</Link>
          <Link href="/konular" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Konular</Link>
          <Link href="/yazarlar" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Yazarlar</Link>
          <Link href="/eserler" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Eserler</Link>
          <Link href="/oyunlar/eser-dedektifi" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Eser Dedektifi</Link>
          <Link href="/oyunlar/duello" className="rounded-full px-3 py-1.5 transition-colors hover:bg-violet-50 hover:text-violet-800 dark:hover:bg-violet-400/10 dark:hover:text-violet-200">Canlı Düello</Link>
          <PrivacyPreferencesTrigger />
        </nav>
        <p className="text-xs leading-5 text-muted-foreground sm:max-w-48 sm:text-right">Edebiyat ve Tarih için bağımsız YKS çalışma platformu.</p>
      </div>
    </footer>
  );
}