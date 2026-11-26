import Link from "next/link";
import { ArrowUpRight, BookOpenText, Feather, Landmark, Sparkles } from "lucide-react";
import { CompactExamCountdown } from "@/components/compact-exam-countdown";

export const metadata = {
  title: "YKS Edebiyat & Tarih",
  description: "YKS hazırlığı için Edebiyat ve Tarih çalışma alanları, konu anlatımları ve özgün alıştırmalar."
};

const subjects = [
  {
    href: "/edebiyat",
    number: "01",
    name: "Edebiyat",
    eyebrow: "KELİMELERİN DÜNYASI",
    subtitle: "Metinleri, dönemleri ve eserleri keşfet.",
    description: "Konu anlatımları, yazar-eser arşivi, özetler ve mevcut test deneyimi tek bir çalışma alanında.",
    features: ["Konu anlatımı ve hızlı tekrar", "Yazarlar, eserler ve edebî akımlar", "Süreli testler ve kişisel ilerleme"],
    Icon: Feather,
    tone: "literature"
  },
  {
    href: "/tarih",
    number: "02",
    name: "Tarih",
    eyebrow: "ZAMANDA YOLCULUK",
    subtitle: "Olaylar arasındaki bağı kur.",
    description: "Tarihî dönemleri, dönüşümleri ve neden-sonuç ilişkilerini kaynak kontrollü içeriklerle öğren.",
    features: ["TYT ve AYT düzeyinde konu rotası", "Kavramlar, kronoloji ve haritalar", "Konuya özel özgün alıştırmalar"],
    Icon: Landmark,
    tone: "history"
  }
] as const;

export default function HomePage() {
  return (
    <div className="modern-academy-home mx-auto w-full max-w-6xl space-y-7 pb-8 pt-2 sm:space-y-9 sm:pt-5">
      <section className="modern-academy-hero relative isolate overflow-hidden rounded-[2rem] border border-violet-200/60 px-5 py-7 shadow-[0_28px_75px_-52px_rgba(60,38,120,.42)] dark:border-violet-300/10 sm:px-8 sm:py-9 lg:px-10 lg:py-11">
        <div aria-hidden="true" className="modern-academy-orbit pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-violet-300/35 shadow-[0_0_0_22px_rgba(139,92,246,.035),0_0_0_48px_rgba(139,92,246,.025)] sm:-right-8 sm:-top-28 sm:h-96 sm:w-96" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-44 w-2/3 bg-gradient-to-l from-amber-200/20 to-transparent blur-3xl dark:from-violet-500/10" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/75 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-violet-800 shadow-sm backdrop-blur dark:border-violet-300/15 dark:bg-slate-950/40 dark:text-violet-200">
            <Sparkles className="h-3.5 w-3.5" /> YKS ÇALIŞMA PLATFORMU
          </div>
          <h1 className="mt-5 max-w-3xl text-3xl font-black leading-[1.12] tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Bilgini derinleştir.
            <span className="modern-academy-title-accent block"> Hedefine güvenle ilerle.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-8">
            Edebiyat ve Tarih için düzenli, odaklı ve kaynak kontrollü bir çalışma alanı. Bugün küçük bir adım at; ilerlemeni zamanla büyüt.
          </p>
        </div>
      </section>

      <CompactExamCountdown />

      <section className="space-y-4 sm:space-y-5" aria-labelledby="study-area-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-black tracking-[.18em] text-violet-700 dark:text-violet-300">ÇALIŞMA ALANLARIN</p>
            <h2 id="study-area-title" className="mt-1 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">Nereden başlamak istersin?</h2>
          </div>
          <p className="hidden items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 sm:flex"><BookOpenText className="h-4 w-4" /> İki ders · Tek platform</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {subjects.map(({ href, number, name, eyebrow, subtitle, description, features, Icon, tone }) => {
            const literature = tone === "literature";
            return (
              <Link key={href} href={href} className={"modern-subject-card group relative flex min-h-[330px] flex-col overflow-hidden rounded-[1.75rem] border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 sm:min-h-[360px] sm:rounded-[2rem] sm:p-7 lg:min-h-[390px] lg:p-8 " + (literature ? "modern-subject-literature focus-visible:ring-violet-300/40" : "modern-subject-history focus-visible:ring-amber-300/40")}>
                <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full border border-current opacity-[.10] shadow-[0_0_0_18px_currentColor,0_0_0_38px_currentColor]" />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="text-[10px] font-black tracking-[.17em] opacity-70">{number} / {eyebrow}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/70 bg-white/75 shadow-sm backdrop-blur sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" strokeWidth={1.65} />
                  </span>
                </div>
                <div className="relative mt-7">
                  <h3 className="text-3xl font-black tracking-tight sm:text-4xl">{name}</h3>
                  <p className="mt-2 text-sm font-extrabold sm:text-base">{subtitle}</p>
                  <p className="mt-3 max-w-lg text-sm leading-6 opacity-80">{description}</p>
                </div>
                <ul className="relative mt-6 space-y-2.5 border-t border-current/10 pt-5">
                  {features.map((feature) => <li key={feature} className="flex items-center gap-2.5 text-xs font-semibold sm:text-sm"><span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />{feature}</li>)}
                </ul>
                <span className="relative mt-auto flex min-h-11 items-center justify-between rounded-xl bg-slate-950/[.06] px-4 py-3 text-sm font-extrabold transition group-hover:bg-slate-950/[.10] dark:bg-white/10 dark:group-hover:bg-white/15">
                  {name} alanına geç <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-200/70 pt-5 text-[11px] font-semibold text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span>Öğren</span><span aria-hidden="true" className="text-violet-400">·</span><span>Tekrar et</span><span aria-hidden="true" className="text-violet-400">·</span><span>Gelişimini takip et</span>
      </div>
    </div>
  );
}
