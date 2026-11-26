import Link from "next/link";
import { ArrowUpRight, BookOpenText, Feather, Landmark, Sparkles } from "lucide-react";
import { CompactExamCountdown } from "@/components/compact-exam-countdown";

export const metadata = {
  title: "Çalışma Alanını Seç",
  description: "YKS hazırlığında Edebiyat ve Tarih çalışma alanlarını keşfet."
};

const subjects = [
  {
    href: "/edebiyat",
    number: "01",
    name: "Edebiyat",
    subtitle: "Sözcüklerden eserlere, dönemlerden yazarlara.",
    description: "Konu anlatımları, yazar-eser arşivi, özetler ve mevcut test sistemiyle çalış.",
    features: ["Konu anlatımları ve dönemler", "Yazarlar, eserler ve edebî akımlar", "Testler, tekrar ve kişisel ilerleme"],
    Icon: Feather,
    tone: "literature"
  },
  {
    href: "/tarih",
    number: "02",
    name: "Tarih",
    subtitle: "Olayları ezberleme, aralarındaki bağı kur.",
    description: "Tarihî dönemleri; kaynaklı konu anlatımları, kavramlar, kronoloji ve haritalarla keşfet.",
    features: ["Dönem ve konu rotaları", "Tarihî kavramlar ve olaylar", "Kronoloji ve tarih haritaları"],
    Icon: Landmark,
    tone: "history"
  }
] as const;

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-10rem)] w-full max-w-6xl flex-col justify-center gap-8 pb-8 pt-3 sm:gap-10 sm:pt-6">
      <header className="relative overflow-hidden rounded-[2rem] border border-violet-200/70 bg-[radial-gradient(ellipse_at_85%_5%,rgba(196,181,253,.38),transparent_36%),linear-gradient(120deg,#fffdfb_0%,#f7f3ff_55%,#f0f5ff_100%)] px-5 py-8 shadow-[0_24px_70px_-48px_rgba(67,45,130,.38)] dark:border-violet-300/15 dark:bg-[radial-gradient(ellipse_at_85%_5%,rgba(139,92,246,.2),transparent_36%),linear-gradient(120deg,#171626_0%,#1b1930_55%,#111e31_100%)] sm:px-9 sm:py-11 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-violet-300/40 shadow-[0_0_0_24px_rgba(139,92,246,.035),0_0_0_54px_rgba(139,92,246,.025)]" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/75 px-3 py-1.5 text-[10px] font-extrabold tracking-[.16em] text-violet-800 shadow-sm dark:border-violet-300/15 dark:bg-white/5 dark:text-violet-200">
            <Sparkles className="h-3.5 w-3.5" /> YKS ÇALIŞMA PLATFORMU
          </div>
          <h1 className="mt-5 font-serif text-3xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Hedefine giden yolu <span className="text-violet-700 dark:text-violet-300">bilgiyle</span> kur.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
            Edebiyat ve Tarih için düzenli öğrenme alanları. Önce öğren, sonra pekiştir; ilerlemeni kendi ritminde takip et.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="rounded-full border border-white/80 bg-white/65 px-3 py-1.5 dark:border-white/10 dark:bg-white/5">Odaklı çalışma</span>
            <span className="rounded-full border border-white/80 bg-white/65 px-3 py-1.5 dark:border-white/10 dark:bg-white/5">Kaynak kontrollü içerik</span>
            <span className="rounded-full border border-white/80 bg-white/65 px-3 py-1.5 dark:border-white/10 dark:bg-white/5">Telefon · Tablet · Bilgisayar</span>
          </div>
        </div>
      </header>

      <CompactExamCountdown />

      <section aria-label="Çalışma alanını seç" className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {subjects.map(({ href, number, name, subtitle, description, features, Icon, tone }) => {
          const literature = tone === "literature";
          return (
            <Link key={href} href={href} className={"group relative flex min-h-[330px] flex-col overflow-hidden rounded-[1.8rem] border p-5 shadow-[0_18px_50px_-40px_rgba(30,27,75,.3)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-36px_rgba(67,45,130,.3)] focus-visible:outline-none focus-visible:ring-4 sm:min-h-[370px] sm:p-7 " + (literature
              ? "border-violet-200/80 bg-gradient-to-br from-white via-[#fbfaff] to-[#f0edff] focus-visible:ring-violet-300/40 dark:border-violet-300/15 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/40"
              : "border-amber-200/80 bg-gradient-to-br from-white via-[#fffdf8] to-[#f7f0e4] focus-visible:ring-amber-300/40 dark:border-amber-200/15 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/25")}>
              <span aria-hidden="true" className={"pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border opacity-60 shadow-[0_0_0_22px_currentColor,0_0_0_48px_currentColor] " + (literature ? "border-violet-300/50 text-violet-200/20 dark:border-violet-200/10 dark:text-violet-300/[.025]" : "border-amber-300/50 text-amber-200/20 dark:border-amber-200/10 dark:text-amber-200/[.025]")} />
              <div className="relative flex items-center justify-between">
                <span className={"rounded-full px-3 py-1.5 text-[10px] font-black tracking-[.14em] " + (literature ? "bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200" : "bg-amber-100 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200")}>{number} · {name.toLocaleUpperCase("tr-TR")}</span>
                <span className={"flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 shadow-sm sm:h-16 sm:w-16 " + (literature ? "text-violet-700 dark:bg-slate-800 dark:text-violet-200" : "text-amber-800 dark:bg-slate-800 dark:text-amber-200")}><Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.55} /></span>
              </div>
              <div className="relative mt-7">
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">{name}</h2>
                <p className={"mt-2 text-sm font-bold sm:text-base " + (literature ? "text-violet-800 dark:text-violet-200" : "text-amber-900 dark:text-amber-200")}>{subtitle}</p>
                <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
              </div>
              <ul className="relative mt-5 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-slate-700/80">
                {features.map((feature) => <li key={feature} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200"><BookOpenText className={"h-4 w-4 shrink-0 " + (literature ? "text-violet-600 dark:text-violet-300" : "text-amber-700 dark:text-amber-300")} />{feature}</li>)}
              </ul>
              <span className={"relative mt-7 flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-extrabold text-white transition " + (literature ? "bg-violet-700 shadow-lg shadow-violet-900/15 group-hover:bg-violet-800" : "bg-[#80602f] shadow-lg shadow-amber-900/10 group-hover:bg-[#694b25]")}>Çalışmaya başla <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
            </Link>
          );
        })}
      </section>
      <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">Dersini istediğin zaman değiştirebilirsin. Her çalışma alanı kendi araçlarıyla açılır.</p>
    </div>
  );
}
