import Link from "next/link";
import { BookOpen } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t bg-card/60">
      <div className="container flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary"><BookOpen className="size-5" /></span>
          <span>AYT Edebiyat</span>
        </Link>
        <nav aria-label="Alt gezinme" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link href="/hakkinda" className="hover:text-foreground">Hakkında</Link>
          <Link href="/konular" className="hover:text-foreground">Konular</Link>
          <Link href="/yazarlar" className="hover:text-foreground">Yazarlar</Link>
          <Link href="/eserler" className="hover:text-foreground">Eserler</Link>
          <Link href="/oyunlar/eser-dedektifi" className="hover:text-foreground">Eser Dedektifi</Link>
        </nav>
        <p className="text-xs text-muted-foreground">Bağımsız AYT Edebiyat çalışma platformu.</p>
      </div>
    </footer>
  );
}
