"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertCircle, Atom, BookOpen, ClipboardList, Gamepad2, Home, Landmark, Dna, Microscope, Swords, Sparkles, MessageSquareText } from "lucide-react";

const literatureItems = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/edebiyat", label: "Edebiyat", icon: BookOpen },
  { href: "/konular", label: "Konular", icon: BookOpen },
  { href: "/yanlislarim", label: "Hatalar", icon: AlertCircle },
  { href: "/testler", label: "Testler", icon: ClipboardList },
  { href: "/oyunlar", label: "Oyunlar", icon: Gamepad2 }
];

const historyItems = [
  { href: "/tarih", label: "Ana Sayfa", icon: Home },
  { href: "/tarih/konular", label: "Dersler", icon: BookOpen },
  { href: "/tarih/testler", label: "Testler", icon: ClipboardList },
  { href: "/tarih/hatalarim", label: "Hatalarım", icon: AlertCircle },
  { href: "/tarih/duello", label: "Düello", icon: Swords }
];

const biologyItems = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/tyt-biyoloji", label: "Biyoloji", icon: Dna },
  { href: "/tyt-biyoloji/testler", label: "Testler", icon: ClipboardList }
];

const physicsItems = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/laboratuvar", label: "Laboratuvar", icon: Microscope },
  { href: "/fizik/simulasyon", label: "Simülasyon", icon: Atom }
];

const laboratoryItems = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/laboratuvar", label: "Laboratuvar", icon: Microscope },
  { href: "/fizik/simulasyon", label: "Fizik", icon: Atom }
];

const aiItems = [
  { href: "/", label: "Ana sayfa", icon: Home },
  { href: "/ai-laboratuvar", label: "Yapay zekâ", icon: Sparkles },
  { href: "/testler", label: "Testler", icon: ClipboardList },
  { href: "/sohbet", label: "Sohbet", icon: MessageSquareText }
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const isHistorySection = pathname === "/tarih" || pathname.startsWith("/tarih/");
  const isBiologySection = pathname === "/tyt-biyoloji" || pathname.startsWith("/tyt-biyoloji/");
  const isPhysicsSection = pathname === "/fizik" || pathname.startsWith("/fizik/");
  const isLaboratorySection = pathname === "/laboratuvar" || pathname.startsWith("/laboratuvar/");
  const isAiLabSection = pathname === "/ai-laboratuvar" || pathname.startsWith("/ai-laboratuvar/");
  const items = isAiLabSection ? aiItems : isLaboratorySection ? laboratoryItems : isHistorySection ? historyItems : isBiologySection ? biologyItems : isPhysicsSection ? physicsItems : literatureItems;

  if (pathname === "/") return null;

  return (
    <nav
      aria-label={isAiLabSection ? "Yapay zekâ laboratuvarı gezinmesi" : isLaboratorySection ? "Bilim laboratuvarı gezinmesi" : isHistorySection ? "Tarih gezinmesi" : isBiologySection ? "Biyoloji gezinmesi" : isPhysicsSection ? "Fizik gezinmesi" : "Edebiyat gezinmesi"}
      className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-1 pt-2 shadow-[0_-10px_35px_-25px_rgba(15,23,42,.35)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95"
      style={{ paddingBottom: "max(.25rem, env(safe-area-inset-bottom))" }}
    >
      <div className={"mx-auto grid max-w-xl gap-0.5 " + (isHistorySection ? "grid-cols-5" : isAiLabSection ? "grid-cols-4" : isLaboratorySection || isBiologySection || isPhysicsSection ? "grid-cols-3" : "grid-cols-6")}>
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : href === "/tarih" || href === "/tyt-biyoloji" || href === "/fizik" ? pathname === href : pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-[9px] font-bold leading-tight transition-colors sm:text-[10px]",
                active
                  ? "bg-violet-50 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"
                  : "text-slate-500 hover:bg-slate-50 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-violet-200"
              ].join(" ")}
            >
              <span className={"flex h-8 w-9 items-center justify-center rounded-xl transition-colors " + (active ? "bg-white shadow-sm dark:bg-slate-900" : "")}>
                <Icon aria-hidden="true" className="h-[19px] w-[19px]" strokeWidth={active ? 2.5 : 2} />
              </span>
              <span className="max-w-full truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
