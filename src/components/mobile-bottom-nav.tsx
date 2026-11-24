"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, ClipboardList, Gamepad2, Home, Layers3, NotebookPen } from "lucide-react";

const items = [
  { href: "/", label: "Ana Sayfa", icon: Home },
  { href: "/konular", label: "Dersler", icon: BookOpen },
  { href: "/flash-kartlar", label: "Kartlar", icon: Layers3 },
  { href: "/testler", label: "Testler", icon: ClipboardList },
  { href: "/notlarim", label: "Notlar", icon: NotebookPen },
  { href: "/oyunlar", label: "Oyunlar", icon: Gamepad2 }
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Hızlı gezinme"
      className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-1 pt-2 shadow-[0_-10px_35px_-25px_rgba(15,23,42,.35)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-950/95"
    >
      <div className="mx-auto grid max-w-xl grid-cols-6 gap-0.5">
        {items.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
          const className = [
            "flex min-w-0 flex-col items-center justify-center gap-1 rounded-2xl px-0.5 py-1.5 text-[10px] font-bold leading-tight transition-colors",
            active
              ? "bg-violet-50 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"
              : "text-slate-500 hover:bg-slate-50 hover:text-violet-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-violet-200"
          ].join(" ");
          const content = (
            <>
              <span className={["flex h-8 w-9 items-center justify-center rounded-xl transition-colors", active ? "bg-white shadow-sm dark:bg-slate-900" : ""].join(" ")}>
                <Icon aria-hidden="true" className="h-[19px] w-[19px]" strokeWidth={active ? 2.5 : 2} />
              </span>
              <span className="max-w-full truncate">{label}</span>
            </>
          );

          if (href === "/flash-kartlar" || href === "/notlarim") {
            return <a key={href} href={href} aria-current={active ? "page" : undefined} className={className}>{content}</a>;
          }

          return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={className}>{content}</Link>;
        })}
      </div>
    </nav>
  );
}
