"use client";

import { useEffect, useRef, useState } from "react";
import { ID, Query } from "appwrite";
import { appwriteAccount, appwriteTables } from "@/lib/appwrite/client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ChevronDown, Dna, Menu, X } from "lucide-react";
import { GlobalSearch } from "@/components/global-search";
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
  { href: "/fizik", label: "Fizik Öğrenme Alanı" },
  { href: "/biyoloji", label: "Biyoloji Öğrenme Alanı" },
  { href: "/ozetler", label: "Konu Özetleri" },
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Edebî akımlar" },
  { href: "/sozluk", label: "Edebiyat sözlüğü" },
  { href: "/yazim-rehberi", label: "Doğru Yazım" },
  { href: "/oyunlar", label: "Tüm oyunlar" },
  { href: "/oyunlar/yazar-eser", label: "Yazar–eser eşleştirme" },
  { href: "/oyunlar/eser-dedektifi", label: "Eser Dedektifi" },
  { href: "/oyunlar/duello", label: "Canlı Düello" },
  { href: "/flash-kartlar", label: "Flash kartlar" },
  { href: "/notlarim", label: "Notlarım" },
  { href: "/cevrimdisi", label: "Çevrimdışı içerikler" },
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
  const mobileSections = [
    {
      title: "ANA",
      links: [
        { href: "/", label: "Ana Sayfa" },
        { href: "/testler", label: "Test Modülü" },
        { href: "/oyunlar/duello", label: "Canlı Düello" },
        { href: "/siralamalar", label: "Sıralamalar" }
      ]
    },
    {
      title: "ÇALIŞMA",
      links: [
        { href: "/fizik", label: "Fizik Öğrenme Alanı" },
        { href: "/biyoloji", label: "Biyoloji Öğrenme Alanı" },
        { href: "/konular", label: "Konular" },
        { href: "/ozetler", label: "Konu Özetleri" },
        { href: "/donemler", label: "Edebiyat Dönemleri" },
        { href: "/yazarlar", label: "Yazarlar" },
        { href: "/eserler", label: "Eserler" },
        { href: "/akimlar", label: "Edebî Akımlar" },
        { href: "/sozluk", label: "Kavramlar" },
        { href: "/yazim-rehberi", label: "Doğru Yazım" },
        { href: "/yanlislarim", label: "Hatalarım" },
        { href: "/notlarim", label: "Notlarım" }
      ]
    },
    {
      title: "ARAÇLAR",
      links: [
        { href: "/flash-kartlar", label: "Bilgi Kartları" },
        { href: "/oyunlar", label: "Tüm oyunlar" },
        { href: "/oyunlar/yazar-eser", label: "Yazar–Eser Oyunu" },
        { href: "/oyunlar/eser-dedektifi", label: "Eser Dedektifi" },
        { href: "/istatistikler", label: "İstatistikler" },
        { href: "/cevrimdisi", label: "Çevrimdışı içerikler" },
        { href: "/topluluk", label: "Topluluk" }
      ]
    }
  ];
  const studyActive = studyLinks.some((link) => pathname === link.href || pathname.startsWith(link.href + "/"));
  const accountActive = accountLinks.some((link) => pathname === link.href || pathname.startsWith(link.href + "/")) ||
    (isAdmin && pathname.startsWith("/admin"));

  useEffect(() => {
    let active = true;

    void appwriteAccount.get().then(async (user) => {
      try {
        const profile = await appwriteTables.getRow({
          databaseId: "netrota-main",
          tableId: "profiles",
          rowId: user.$id,
        });
        if (active) setIsAdmin(profile.role === "admin");
      } catch {
        if (active) setIsAdmin(false);
      }
    }).catch(() => {
      if (active) setIsAdmin(false);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const getLocalDate = () => new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());

    const recordToday = async (userId: string) => {
      const activityDate = getLocalDate();
      const recordKey = userId + ":" + activityDate;
      if (recordedDate.current === recordKey) return;

      try {
        const existing = await appwriteTables.listRows({
          databaseId: "netrota-main",
          tableId: "activity_days",
          queries: [
            Query.equal("user_id", userId),
            Query.equal("activity_date", activityDate),
            Query.limit(1),
          ],
        });

        if ((existing.rows ?? []).length === 0) {
          await appwriteTables.createRow({
            databaseId: "netrota-main",
            tableId: "activity_days",
            rowId: ID.unique(),
            data: { user_id: userId, activity_date: activityDate, minutes: 0 },
          });
        }
        recordedDate.current = recordKey;
      } catch (error) {
        console.warn("Günlük çalışma kaydı oluşturulamadı:", error);
      }
    };

    let activeUserId: string | null = null;
    let active = true;

    void appwriteAccount.get().then((user) => {
      if (!active) return;
      activeUserId = user.$id;
      return recordToday(user.$id);
    }).catch(() => {
      activeUserId = null;
    });

    const refreshActivity = () => {
      if (document.visibilityState === "visible" && activeUserId) void recordToday(activeUserId);
    };
    window.addEventListener("focus", refreshActivity);
    document.addEventListener("visibilitychange", refreshActivity);

    return () => {
      active = false;
      window.removeEventListener("focus", refreshActivity);
      document.removeEventListener("visibilitychange", refreshActivity);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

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
    <>
      <header className="site-glass sticky top-0 z-40 border-b border-violet-200/50 shadow-sm shadow-slate-900/[0.04] dark:border-slate-700/80">
        <div className="container flex h-16 min-w-0 items-center justify-between gap-2 sm:gap-3">
          <Link href="/" onClick={closeMenu} className="group flex min-w-0 shrink items-center gap-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-violet-600/20 ring-4 ring-violet-500/[0.06] transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-extrabold tracking-tight text-foreground">NetRota</span>
              <span className="hidden text-[10px] font-medium tracking-wide text-muted-foreground sm:block">TYT · AYT · ÇALIŞMA ARAÇLARI</span>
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
                {studyLinks.map((link) => {
                  const className = linkClass(link.href);
                  const offlineRoute = link.href === "/flash-kartlar" || link.href === "/notlarim" || link.href === "/cevrimdisi";
                  return offlineRoute
                    ? <a key={link.href} href={link.href} className={className}>{link.label}</a>
                    : <Link key={link.href} href={link.href} className={className}>{link.label}</Link>;
                })}
              </div>
            </details>
            <details className="group relative">
              <summary className={"flex cursor-pointer list-none items-center gap-1 rounded-xl border border-transparent px-3 py-2 text-sm font-semibold transition-all hover:border-violet-200/80 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-violet-300/15 dark:hover:bg-violet-400/10 " + (accountActive ? "border-violet-200/80 bg-violet-50 text-violet-800 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100" : "text-muted-foreground")}>
                Hesap <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className={dropdownClass.replace("w-60", "w-48")}>
                {visibleAccountLinks.map((link) => (
                  <Link key={link.href} href={link.href} className={linkClass(link.href)}>{link.label}</Link>
                ))}
              </div>
            </details>
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <GlobalSearch />
            <Link href="/testler" className={buttonVariants({ size: "sm", className: "hidden h-10 rounded-xl px-4 shadow-md shadow-violet-600/15 sm:inline-flex" })}>
              Test çöz
            </Link>
            <div className="xl:hidden shrink-0">
              <button
                type="button"
                aria-label={menuOpen ? "Gezinme menüsünü kapat" : "Gezinme menüsünü aç"}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMenuOpen((open) => !open)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 shadow-sm transition-all hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-violet-400/40 dark:hover:bg-violet-400/10 dark:hover:text-violet-100"
              >
                {menuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[100] w-screen xl:hidden">
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={closeMenu}
            className="fixed inset-0 h-full w-full bg-slate-950/45 backdrop-blur-[2px]"
          />
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="NetRota menüsü"
            className="absolute left-0 top-0 flex h-[100dvh] max-h-[100dvh] w-[min(88vw,380px)] flex-col overflow-hidden rounded-r-[1.75rem] border-r border-white/60 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 px-5 py-5 dark:from-violet-950/70 dark:via-indigo-950/60 dark:to-slate-900">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-lg font-black tracking-tight">NetRota</p>
                  <p className="text-[10px] font-bold tracking-[.15em] text-violet-600 dark:text-violet-300">ÇALIŞMA MENÜSÜ</p>
                </div>
              </div>
              <button type="button" onClick={closeMenu} aria-label="Menüyü kapat" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-sm transition hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-5">
              {mobileSections.map((section) => (
                <section key={section.title}>
                  <h2 className="mb-2 px-1 text-[10px] font-black tracking-[.2em] text-violet-600 dark:text-violet-300">{section.title}</h2>
                  <div className="grid grid-cols-2 gap-2">
                    {section.links.map((link) => {
                      const className = "flex min-h-11 items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-[13px] font-bold transition " + (pathname === link.href || pathname.startsWith(link.href + "/") ? "border-violet-200 bg-violet-50 text-violet-800 dark:border-violet-400/30 dark:bg-violet-400/10 dark:text-violet-100" : "border-slate-100 bg-slate-50/80 text-slate-700 hover:border-violet-200 hover:bg-violet-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-violet-400/30");
                      const offlineRoute = link.href === "/flash-kartlar" || link.href === "/notlarim" || link.href === "/cevrimdisi";
                      const content = <><span className="min-w-0 truncate">{link.label}</span><span aria-hidden="true" className="text-violet-400">›</span></>;
                      return offlineRoute
                        ? <a key={link.href} href={link.href} onClick={closeMenu} className={className}>{content}</a>
                        : <Link key={link.href} href={link.href} onClick={closeMenu} className={className}>{content}</Link>;
                    })}
                  </div>
                </section>
              ))}

              <section>
                <h2 className="mb-2 px-1 text-[10px] font-black tracking-[.2em] text-violet-600 dark:text-violet-300">HESAP</h2>
                <div className="grid grid-cols-2 gap-2">
                  {visibleAccountLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={closeMenu} className={linkClass(link.href)}>{link.label}</Link>
                  ))}
                </div>
              </section>
            </div>

            <div className="border-t border-slate-100 bg-slate-50/80 px-5 py-3 text-center text-[11px] font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              Öğren · Tekrar et · Başar
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
