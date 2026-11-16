"use client";

import { useEffect, useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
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
  { href: "/istatistikler", label: "İstatistikler" },
  { href: "/yanlislarim", label: "Yanlışlarım" },
  { href: "/ayarlar", label: "Ayarlar" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const recordedDate = useRef<string | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const getLocalDate = () => new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());

    const recordToday = async (userId: string) => {
      const activityDate = getLocalDate();
      if (recordedDate.current === `${userId}:${activityDate}`) return;
      const { error } = await supabase.from("user_activity_days").upsert(
        { user_id: userId, activity_date: activityDate },
        { onConflict: "user_id,activity_date", ignoreDuplicates: true }
      );
      if (!error) recordedDate.current = `${userId}:${activityDate}`;
      else console.warn("Günlük çalışma kaydı oluşturulamadı:", error.message);
    };

    let activeUserId: string | null = null;
    void supabase.auth.getUser().then(({ data: { user } }) => {
      activeUserId = user?.id ?? null;
      if (activeUserId) void recordToday(activeUserId);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      activeUserId = session?.user?.id ?? null;
      if (activeUserId) void recordToday(activeUserId);
      else recordedDate.current = null;
    });

    const refreshActivity = () => {
      if (document.visibilityState === "visible" && activeUserId) void recordToday(activeUserId);
    };
    window.addEventListener("focus", refreshActivity);
    document.addEventListener("visibilitychange", refreshActivity);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("focus", refreshActivity);
      document.removeEventListener("visibilitychange", refreshActivity);
    };
  }, []);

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
