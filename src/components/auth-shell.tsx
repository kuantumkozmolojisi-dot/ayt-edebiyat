"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Atom, BookOpen, CheckCircle2, Compass, Dna, Landmark } from "lucide-react";
import { BRAND } from "@/lib/brand";

export const authInputClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 sm:text-sm";

const subjects = [
  { label: "Edebiyat", icon: BookOpen },
  { label: "Tarih", icon: Landmark },
  { label: "Biyoloji", icon: Dna },
  { label: "Fizik", icon: Atom }
];

const benefits = [
  "Test sonuçların ve netlerin kaydedilir",
  "Yanlışlarını sonradan yeniden çözersin",
  "Düello ve sıralamaya katılırsın"
];

export function AuthShell({
  mode,
  title,
  description,
  children
}: {
  mode: "login" | "register";
  title: string;
  description: string;
  children: ReactNode;
}) {
  const router = useRouter();
  const tabs = [
    { id: "login", href: "/giris", label: "Giriş yap" },
    { id: "register", href: "/kayit", label: "Kayıt ol" }
  ] as const;

  // Giriş sonrası dönülecek adres, sekme değiştirirken kaybolmasın.
  function keepNext(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const next = new URLSearchParams(window.location.search).get("next");
    if (!next) return;
    event.preventDefault();
    router.push(`${href}?next=${encodeURIComponent(next)}`);
  }

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-slate-100 dark:bg-slate-950">
      <div className="flex min-h-full items-start justify-center p-3 sm:items-center sm:p-6">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-800 dark:bg-slate-950 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="flex flex-col gap-5 bg-gradient-to-br from-violet-700 via-indigo-700 to-sky-700 p-5 text-white sm:p-7 lg:justify-between lg:p-9">
            <Link href="/" className="flex w-fit items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15"><Compass className="h-6 w-6" /></span>
              <span>
                <span className="block text-xl font-black tracking-tight">{BRAND.name}</span>
                <span className="block text-[11px] font-semibold text-white/80">{BRAND.tagline}</span>
              </span>
            </Link>

            <div className="hidden lg:block">
              <p className="text-3xl font-black leading-tight tracking-tight">Dört ders,<br />tek çalışma hesabı.</p>
              <ul className="mt-6 space-y-3">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm leading-6 text-white/90">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" /> {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {subjects.map(({ label, icon: Icon }) => (
                <span key={label} className="flex items-center justify-center gap-1.5 rounded-xl bg-white/10 px-2 py-2 text-xs font-bold">
                  <Icon className="h-3.5 w-3.5" /> {label}
                </span>
              ))}
            </div>
          </aside>

          <section className="p-5 sm:p-8">
            <nav aria-label="Hesap işlemi" className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1 dark:bg-slate-900">
              {tabs.map((tab) => {
                const active = tab.id === mode;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    aria-current={active ? "page" : undefined}
                    onClick={(event) => keepNext(event, tab.href)}
                    className={"flex h-11 items-center justify-center rounded-xl text-sm font-extrabold transition " + (active ? "bg-white text-violet-800 shadow dark:bg-slate-800 dark:text-violet-200" : "text-slate-500 hover:text-slate-900 dark:hover:text-white")}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </nav>

            <h1 className="mt-6 text-2xl font-black tracking-tight">{title}</h1>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
            <div className="mt-5">{children}</div>

            <Link href="/" className="mt-5 flex min-h-11 items-center justify-center gap-2 rounded-xl text-sm font-bold text-muted-foreground transition hover:bg-slate-100 hover:text-foreground dark:hover:bg-slate-900">
              <ArrowLeft className="h-4 w-4" /> Üye olmadan göz at
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
