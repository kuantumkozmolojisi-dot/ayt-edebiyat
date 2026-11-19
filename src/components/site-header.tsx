"use client";

import { useEffect, useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronDown, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

const primaryLinks = [
  { href: "/konular", label: "Konular" },
  { href: "/donemler", label: "Dönemler" },
  { href: "/yazarlar", label: "Yazarlar" },
  { href: "/testler", label: "Testler" },
  { href: "/siralamalar", label: "Sıralama" },
  { href: "/topluluk", label: "Topluluk" },
  { href: "/sohbet", label: "Genel Sohbet" }
];

const studyLinks = [
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Edebî akımlar" },
  { href: "/sozluk", label: "Edebiyat sözlüğü" },
  { href: "/oyunlar/yazar-eser", label: "Yazar–eser eşleştirme" },
  { href: "/oyunlar/eser-dedektifi", label: "Eser Dedektifi" },
  { href: "/oyunlar/duello", label: "Canlı Düello" },
  { href: "/flash-kartlar", label: "Flash kartlar" },
  { href: "/istatistikler", label: "İstatistikler" },
  { href: "/yanlislarim", label: "Yanlışlarım" }
];

const accountLinks = [
  { href: "/panel", label: "Hesabım" },
  { href: "/ayarlar", label: "Ayarlar" }
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const pathname = usePathname();
  const recordedDate = useRef<string | null>(null);
  const visibleAccountLinks = isAdmin
    ? [...accountLinks, { href: "/admin/uyeler", label: "Üye Yönetimi" }]
    : accountLinks;
  const studyActive = studyLinks.some((link) => pathname === link.href || pathname.startsWith(link.href + "/"));
  const accountActive = accountLinks.some((link) => pathname === link.href || pathname.startsWith(link.href + "/")) ||
    (isAdmin && pathname.startsWith("/admin"));

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    let active = true;

    const loadAdminStatus = async (userId: string | null) => {
      if (!userId) {
        if (active) setIsAdmin(false);
        return;
      }

      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (active) setIsAdmin(data?.role === "admin");
    };

    void supabase.auth.getUser().then(({ data: { user } }) => {
      void loadAdminStatus(user?.id ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      const userId = session?.user?.id ?? null;
      queueMicrotask(() => {
        void loadAdminStatus(userId);
      });
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    const getLocalDate = () => new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());

    const recordToday = async (userId: string) => {
      const activityDate = getLocalDate();
      if (recordedDate.current === userId + ":" + activityDate) return;
      const { error } = await supabase.from("user_activity_days").upsert(
        { user_id: userId, activity_date: activityDate },
        { onConflict: "user_id,activity_date", ignoreDuplicates: true }
      );
      if (!error) recordedDate.current = userId + ":" + activityDate;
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

  const linkClass = (href: string) => {
    const active = pathname === href || pathname.startsWith(href + "/");
    return [
      "rounded-xl border border-transparent px-3 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
      "hover:border-violet-200/80 hover:bg-violet-50 hover:text-violet-800 dark:hover:border-violet-300/15 dark:hover:bg-violet-400/10 dark:hover:text-violet-100",
      active
        ? "border-violet-200/80 bg-violet-50 text-violet-800 shadow-sm dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100"
        : "text-muted-foreground"
    ].join(" ");
  };

  const dropdownClass = "absolute right-0 top-full z-50 mt-2 grid w-60 gap-1 rounded-2xl border border-slate-200/80 bg-white/95 p-2 text-slate-800 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-100";

  return (
    <header className="site-glass sticky top-0 z-40 border-b border-violet-200/50 shadow-sm shadow-slate-900/[0.04] dark:border-slate-700/80">
      <div className="container flex h-16 items-center justify-between gap-3">
        <Link href="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-violet-600/20 ring-4 ring-violet-500/[0.06] transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-extrabold tracking-tight text-foreground">AYT Edebiyat</span>
            <span className="hidden text-[10px] font-semibold tracking-[0.13em] text-muted-foreground sm:block">ÖĞREN · TEKRAR ET · BAŞAR</span>
          </span>
        </Link>

        <nav aria-label="Ana gezinme" className="hidden items-center gap-0.5 xl:flex">
          {primaryLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={linkClass(link.href)}>
              {link.label}
            </Link>
          ))}
          <details className="group relative">
            <summary className={"flex cursor-pointer list-none items-center gap-1 rounded-xl border border-transparent px-3 py-2 text-sm font-semibold transition-all hover:border-violet-200/80 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-violet-300/15 dark:hover:bg-violet-400/10 " + (studyActive ? "border-violet-200/80 bg-violet-50 text-violet-800 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100" : "text-muted-foreground")}>
              Çalışma araçları <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className={dropdownClass}>
              {studyLinks.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
          <details className="group relative">
            <summary className={"flex cursor-pointer list-none items-center gap-1 rounded-xl border border-transparent px-3 py-2 text-sm font-semibold transition-all hover:border-violet-200/80 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-violet-300/15 dark:hover:bg-violet-400/10 " + (accountActive ? "border-violet-200/80 bg-violet-50 text-violet-800 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100" : "text-muted-foreground")}>
              Hesap <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className={dropdownClass.replace("w-60", "w-48")}>
              {visibleAccountLinks.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/testler" className={buttonVariants({ size: "sm", className: "h-10 rounded-xl px-4 shadow-md shadow-violet-600/15" })}>
            Test çöz
          </Link>
          <div className="xl:hidden">
            <button
              type="button"
              aria-label={menuOpen ? "Gezinme menüsünü kapat" : "Gezinme menüsünü aç"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
              onKeyDown={(event) => { if (event.key === "Escape") closeMenu(); }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-100"
            >
              {menuOpen ? <X aria-hidden="true" className="h-4 w-4" /> : <Menu aria-hidden="true" className="h-4 w-4" />}
              <span className="hidden sm:inline">Menü</span>
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobil gezinme" className="border-t border-violet-100 bg-white/95 text-foreground shadow-lg shadow-slate-900/[0.06] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95 xl:hidden">
          <div className="container max-h-[calc(100dvh-8rem)] overflow-y-auto py-4">
            <p className="px-2 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">Ana bölümler</p>
            <div className="grid grid-cols-2 gap-1.5">
              {primaryLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenu} className={linkClass(link.href)}>{link.label}</Link>
              ))}
            </div>
            <div className="my-4 border-t border-slate-100 dark:border-slate-800" />
            <p className="px-2 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">Çalışma araçları</p>
            <div className="grid grid-cols-2 gap-1.5">
              {studyLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenu} className={linkClass(link.href)}>{link.label}</Link>
              ))}
            </div>
            <div className="my-4 border-t border-slate-100 dark:border-slate-800" />
            <p className="px-2 pb-2 text-xs font-extrabold uppercase tracking-[0.14em] text-violet-700 dark:text-violet-300">Hesap</p>
            <div className="grid grid-cols-2 gap-1.5">
              {visibleAccountLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={closeMenu} className={linkClass(link.href)}>{link.label}</Link>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}