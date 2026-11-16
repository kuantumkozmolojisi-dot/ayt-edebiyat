"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/konular", label: "Konular" },
  { href: "/donemler", label: "Dönemler" },
  { href: "/yazarlar", label: "Yazarlar" },
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Akımlar" },
  { href: "/sozluk", label: "Sözlük" },
  { href: "/testler", label: "Testler" },
  { href: "/oyunlar/yazar-eser", label: "Yazar-Eser" },
  { href: "/flash-kartlar", label: "Flash Kartlar" },
  { href: "/panel", label: "Hesabım" },
  { href: "/ayarlar", label: "Ayarlar" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" onClick={closeMenu} className="shrink-0 text-lg font-bold">
          AYT Edebiyat
        </Link>

        <nav aria-label="Ana gezinme" className="hidden items-center gap-1 xl:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={buttonVariants({ variant: pathname === link.href ? "secondary" : "ghost" })}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/testler" onClick={closeMenu} className={buttonVariants({ size: "sm" })}>
            Test Çöz
          </Link>

          <div className="relative xl:hidden" onKeyDown={(event) => {
            if (event.key === "Escape") closeMenu();
          }}>
            <button
              type="button"
              aria-label={menuOpen ? "Gezinme menüsünü kapat" : "Gezinme menüsünü aç"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {menuOpen ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
              Menü
            </button>

            {menuOpen && (
              <nav
                id="mobile-navigation"
                aria-label="Mobil gezinme"
                className="absolute right-0 top-12 z-50 grid min-w-52 gap-1 rounded-lg border bg-background p-2 shadow-lg"
              >
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    onClick={closeMenu}
                    className={`rounded-md px-3 py-2 text-sm transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${pathname === link.href ? "bg-accent font-semibold" : ""}`}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
