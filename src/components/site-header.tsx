"use client";

import { useEffect, useRef, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Atom, BookOpen, ChevronDown, Compass, Menu, ShieldCheck, X } from "lucide-react";
import { GlobalSearch } from "@/components/global-search";
import { BRAND } from "@/lib/brand";
import { buttonVariants } from "@/components/ui/button";

const primaryLinks = [
  { href: "/edebiyat", label: "Edebiyat" },
  { href: "/konular", label: "Konular" },
  { href: "/donemler", label: "Dönemler" },
  { href: "/yazarlar", label: "Yazarlar" },
  { href: "/testler", label: "Testler" },
  { href: "/siralamalar", label: "Sıralama" },
  { href: "/topluluk", label: "Topluluk" },
  { href: "/sohbet", label: "Genel Sohbet" }
];

const historyPrimaryLinks = [
  { href: "/", label: "Ana sayfa" },
  { href: "/tarih", label: "Genel bakış" },
  { href: "/tarih/konular", label: "Konular" },
  { href: "/tarih/kavramlar", label: "Kavramlar" },
  { href: "/tarih/kronoloji", label: "Kronoloji" },
  { href: "/tarih/haritalar", label: "Haritalar" },
  { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
];
const biologyPrimaryLinks = [
  { href: "/", label: "Ana sayfa" },
  { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
  { href: "/tyt-biyoloji", label: "Genel bakış" },
  { href: "/tyt-biyoloji/testler", label: "Konu testleri" },
  { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
];
const physicsPrimaryLinks = [
  { href: "/", label: "Ana sayfa" },
  { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
  { href: "/fizik", label: "Genel bakış" },
  { href: "/fizik#konular", label: "Konu haritası" },
  { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
];
const scienceLabPrimaryLinks = [
  { href: "/", label: "Ana sayfa" },
  { href: "/laboratuvar", label: "Laboratuvar merkezi" },
  { href: "/fizik/simulasyon", label: "Fizik simülasyonları" },
  { href: "/fizik", label: "Fizik öğrenme alanı" },
  { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
];

const studyLinks = [
  { href: "/tyt-biyoloji", label: "TYT Biyoloji Çalışma Merkezi" },
  { href: "/fizik", label: "Fizik Öğrenme Alanı" },
  { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
  { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" },
  { href: "/", label: "Ana sayfa" },
  { href: "/ozetler", label: "Konu Özetleri" },
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Edebî akımlar" },
  { href: "/sozluk", label: "Edebiyat sözlüğü" },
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
  const isHistorySection = pathname === "/tarih" || pathname.startsWith("/tarih/");
  const isBiologySection = pathname === "/tyt-biyoloji" || pathname.startsWith("/tyt-biyoloji/");
  const isPhysicsSection = pathname === "/fizik" || pathname.startsWith("/fizik/");
  const isScienceLabSection = pathname === "/laboratuvar" || pathname.startsWith("/laboratuvar/");
  const isSubjectPicker = pathname === "/";
  const visiblePrimaryLinks = isScienceLabSection ? scienceLabPrimaryLinks : isHistorySection ? historyPrimaryLinks : isBiologySection ? biologyPrimaryLinks : isPhysicsSection ? physicsPrimaryLinks : isSubjectPicker ? [] : primaryLinks;
  const visibleStudyLinks = isHistorySection || isBiologySection || isPhysicsSection || isScienceLabSection || isSubjectPicker ? [] : studyLinks;
  const visibleAccountLinks = isAdmin
    ? [...accountLinks, { href: "/admin", label: "Yönetim Paneli" }]
    : accountLinks;

  const mobileSections = isScienceLabSection
    ? [
        {
          title: "LABORATUVAR",
          links: [
            { href: "/", label: "Ana sayfa" },
            { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
            { href: "/fizik/simulasyon", label: "Fizik simülasyonları" },
            { href: "/fizik", label: "Fizik öğrenme alanı" },
            { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
          ]
        }
      ]
    : isHistorySection
    ? [
        {
          title: "DERSLER",
          links: [{ href: "/", label: "Ana sayfa" }, { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }]
        },
        {
          title: "TARİH",
          links: [
            { href: "/tarih", label: "Genel bakış" },
            { href: "/tarih/konular", label: "Konu anlatımları" },
            { href: "/tarih/kavramlar", label: "Kavramlar" },
            { href: "/tarih/kronoloji", label: "Kronoloji" },
            { href: "/tarih/haritalar", label: "Haritalar" }
          ]
        }
      ]
    : isBiologySection
      ? [
          {
            title: "DERSLER",
            links: [
              { href: "/", label: "Ana sayfa" },
              { href: "/edebiyat", label: "Edebiyat" },
              { href: "/tarih", label: "Tarih" },
              { href: "/fizik", label: "Fizik" },
              { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
              { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
            ]
          },
          {
            title: "BİYOLOJİ",
            links: [
              { href: "/tyt-biyoloji", label: "Genel bakış" },
              { href: "/tyt-biyoloji/testler", label: "Konu testleri" }
            ]
          }
        ]
      : isPhysicsSection
        ? [
            {
              title: "DERSLER",
              links: [
                { href: "/", label: "Ana sayfa" },
                { href: "/edebiyat", label: "Edebiyat" },
                { href: "/tarih", label: "Tarih" },
                { href: "/tyt-biyoloji", label: "TYT Biyoloji" },
                { href: "/laboratuvar", label: "Bilim Laboratuvarı" },
                { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
              ]
            },
            {
              title: "FİZİK",
              links: [
                { href: "/fizik", label: "Genel bakış" },
                { href: "/fizik#siniflar", label: "Sınıf seçimi" },
                { href: "/fizik#konular", label: "Konu haritası" }
              ]
            }
          ]
      : isSubjectPicker
      ? [{
          title: "DERSLER",
          links: [
            { href: "/edebiyat", label: "Edebiyat" },
            { href: "/tarih", label: "Tarih" },
            { href: "/tyt-biyoloji", label: "TYT Biyoloji" },
            { href: "/fizik", label: "Fizik" },
            { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" }
          ]
        }]
      : [
          {
            title: "DERS SEÇİMİ",
            links: [
              { href: "/", label: "Ana sayfa" },
              { href: "/edebiyat", label: "Edebiyat ana sayfası" },
              { href: "/tyt-biyoloji", label: "TYT Biyoloji" },
              { href: "/fizik", label: "Fizik" }
            ]
          },
          {
            title: "ÇALIŞMA",
            links: [
              { href: "/konular", label: "Konular" },
              { href: "/ozetler", label: "Konu Özetleri" },
              { href: "/donemler", label: "Edebiyat Dönemleri" },
              { href: "/yazarlar", label: "Yazarlar" },
              { href: "/eserler", label: "Eserler" },
              { href: "/akimlar", label: "Edebî Akımlar" },
              { href: "/sozluk", label: "Edebiyat sözlüğü" },
              { href: "/yanlislarim", label: "Hatalarım" },
              { href: "/notlarim", label: "Notlarım" }
            ]
          },
          {
            title: "ARAÇLAR",
            links: [
              { href: "/testler", label: "Testler" },
              { href: "/ai-laboratuvar", label: "Yapay Zekâ Laboratuvarı" },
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
  const studyActive = visibleStudyLinks.some((link) => pathname === link.href || pathname.startsWith(link.href + "/"));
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
        <div className="container flex h-16 items-center justify-between gap-3">
          <Link href="/" onClick={closeMenu} className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-white shadow-lg shadow-violet-600/20 ring-4 ring-violet-500/[0.06] transition-transform duration-200 group-hover:-rotate-3 group-hover:scale-105">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[15px] font-extrabold tracking-tight text-foreground">{BRAND.name}</span>
              <span className="block text-[10px] font-semibold tracking-[0.13em] text-muted-foreground">{isSubjectPicker ? BRAND.subjects.toLocaleUpperCase("tr-TR") : isHistorySection ? "TARİH" : isBiologySection ? "BİYOLOJİ" : isPhysicsSection ? "FİZİK" : "YKS PLATFORMU"}</span>
            </span>
          </Link>

          <nav aria-label="Ana gezinme" className={isSubjectPicker ? "hidden" : "hidden items-center gap-0.5 xl:flex"}>
            {visiblePrimaryLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
            {visibleStudyLinks.length > 0 ? <details className="group relative">
              <summary className={"flex cursor-pointer list-none items-center gap-1 rounded-xl border border-transparent px-3 py-2 text-sm font-semibold transition-all hover:border-violet-200/80 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:hover:border-violet-300/15 dark:hover:bg-violet-400/10 " + (studyActive ? "border-violet-200/80 bg-violet-50 text-violet-800 dark:border-violet-300/15 dark:bg-violet-400/10 dark:text-violet-100" : "text-muted-foreground")}>
                Çalışma araçları <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              </summary>
              <div className={dropdownClass}>
                {visibleStudyLinks.map((link) => {
                  const className = linkClass(link.href);
                  const offlineRoute = link.href === "/flash-kartlar" || link.href === "/notlarim" || link.href === "/cevrimdisi";
                  return offlineRoute
                    ? <a key={link.href} href={link.href} className={className}>{link.label}</a>
                    : <Link key={link.href} href={link.href} className={className}>{link.label}</Link>;
                })}
              </div>
            </details> : null}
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

          <div className="flex shrink-0 items-center gap-2">
            {!isHistorySection && !isSubjectPicker ? <GlobalSearch /> : null}
            {!isHistorySection && !isPhysicsSection && !isSubjectPicker ? <Link href={isBiologySection ? "/testler?ders=biyoloji" : "/testler"} className={buttonVariants({ size: "sm", className: "h-10 rounded-xl px-4 shadow-md shadow-violet-600/15" })}>Test çöz</Link> : null}
            {isAdmin ? <Link href="/admin" aria-label="Yönetim paneli" title="Yönetim paneli" className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200"><ShieldCheck aria-hidden="true" className="h-5 w-5" /></Link> : null}
            {!isSubjectPicker ? <div className="xl:hidden">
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
            </div> : null}
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[70] xl:hidden">
          <button
            type="button"
            aria-label="Menüyü kapat"
            onClick={closeMenu}
            className="absolute inset-0 h-full w-full bg-slate-950/45 backdrop-blur-[2px]"
          />
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Çalışma menüsü"
            className="relative flex h-full w-[min(88vw,380px)] flex-col overflow-hidden rounded-r-[1.75rem] border-r border-white/60 bg-white text-slate-900 shadow-2xl dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-violet-50 via-indigo-50 to-sky-50 px-5 py-5 dark:from-violet-950/70 dark:via-indigo-950/60 dark:to-slate-900">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/20">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-lg font-black tracking-tight">{BRAND.name}</p>
                  <p className="text-[10px] font-bold tracking-[.15em] text-violet-600 dark:text-violet-300">ÇALIŞMA MENÜSÜ</p>
                </div>
              </div>
              <button type="button" onClick={closeMenu} aria-label="Menüyü kapat" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-sm transition hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-5">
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
