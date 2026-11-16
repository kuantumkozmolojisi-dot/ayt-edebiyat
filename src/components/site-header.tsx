import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/konular", label: "Konular" },
  { href: "/donemler", label: "Dönemler" },
  { href: "/yazarlar", label: "Yazarlar" },
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Akımlar" },
  { href: "/sozluk", label: "Sözlük" },
  { href: "/testler", label: "Testler" },
  { href: "/oyunlar/yazar-eser", label: "Eşleştirme Oyunu" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" className="shrink-0 text-lg font-bold">AYT Edebiyat</Link>

        <nav aria-label="Ana gezinme" className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={buttonVariants({ variant: "ghost" })}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/testler" className={buttonVariants({ size: "sm" })}>
            Test Çöz
          </Link>
          <details className="relative md:hidden">
            <summary
              aria-label="Gezinme menüsünü aç"
              className="flex min-h-10 cursor-pointer list-none items-center rounded-md border px-3 text-sm font-medium [&::-webkit-details-marker]:hidden"
            >
              Menü
            </summary>
            <nav
              aria-label="Mobil gezinme"
              className="absolute right-0 top-12 z-50 grid min-w-44 gap-1 rounded-lg border bg-background p-2 shadow-lg"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
