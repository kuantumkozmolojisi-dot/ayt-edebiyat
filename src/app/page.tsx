import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenText,
  Feather,
  Landmark,
  LibraryBig,
  ScrollText,
  Sparkles
} from "lucide-react";

export const metadata = {
  title: "Çalışma Alanını Seç",
  description: "YKS hazırlığında Edebiyat veya Tarih çalışma alanını seç."
};

const subjects = [
  {
    href: "/edebiyat",
    number: "01",
    name: "Edebiyat",
    subtitle: "Sözcüklerden eserlere, dönemlerden yazarlara.",
    description: "Türk edebiyatını konu anlatımları, yazar-eser arşivi, özetler ve mevcut test sistemiyle çalış.",
    features: ["Konu anlatımları ve dönemler", "Yazarlar, eserler ve edebî akımlar", "Sözlük, özetler ve testler"],
    accent: "literature",
    Icon: Feather,
    FeatureIcon: BookOpenText,
    action: "Edebiyata geç"
  },
  {
    href: "/tarih",
    number: "02",
    name: "Tarih",
    subtitle: "Olayları ezberleme, aralarındaki bağı kur.",
    description: "Tarihî dönemleri ve gelişmeleri konu rotaları, kavramlar, kronoloji ve haritalarla keşfet.",
    features: ["Düzenli ünite ve konu rotası", "Tarihî kavramlar ve olaylar", "Kronoloji ve tarih haritaları"],
    accent: "history",
    Icon: Landmark,
    FeatureIcon: ScrollText,
    action: "Tarihe geç"
  }
] as const;

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-10rem)] w-full max-w-6xl flex-col justify-center gap-7 pb-8 pt-3 sm:gap-9 sm:pt-6">
      <header className="mx-auto max-w-2xl space-y-3 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-2 text-[10px] font-extrabold tracking-[.16em] text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-violet-500" />
          YKS ÇALIŞMA PLATFORMU
        </div>
        <h1 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
          Nereden başlamak istersin?
        </h1>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base">
          Bir alan seç. Her dersin içerikleri ve çalışma araçları kendi içinde düzenli şekilde açılsın.
        </p>
      </header>

      <section aria-label="Çalışma alanını seç" className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-7">
        {subjects.map(({ href, number, name, subtitle, description, features, accent, Icon, FeatureIcon, action }) => {
          const literature = accent === "literature";
          return (
            <Link
              key={href}
              href={href}
              className={[
                "group relative flex min-h-[330px] flex-col overflow-hidden rounded-[1.75rem] border p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 active:scale-[.995] sm:min-h-[410px] sm:rounded-[2rem] sm:p-7 lg:p-8",
                literature
                  ? "border-violet-200 bg-gradient-to-br from-[#fbf9ff] via-white to-[#edf1ff] shadow-violet-950/[.05] hover:border-violet-300 focus-visible:ring-violet-300/40 dark:border-violet-400/20 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50"
                  : "border-amber-200 bg-gradient-to-br from-[#fffaf1] via-white to-[#f3ecdf] shadow-amber-950/[.05] hover:border-amber-300 focus-visible:ring-amber-300/40 dark:border-amber-400/20 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30"
              ].join(" ")}
            >
              <span aria-hidden="true" className={["pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border opacity-60 shadow-[0_0_0_22px_currentColor,0_0_0_48px_currentColor]", literature ? "border-violet-300/50 text-violet-200/20 dark:border-violet-300/10 dark:text-violet-300/[.025]" : "border-amber-300/50 text-amber-200/20 dark:border-amber-300/10 dark:text-amber-200/[.025]"].join(" ")} />
              <div className="relative flex items-center justify-between">
                <span className={["rounded-full px-3 py-1.5 text-[10px] font-black tracking-[.14em]", literature ? "bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200" : "bg-amber-100 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200"].join(" ")}>
                  {number} · {name.toLocaleUpperCase("tr-TR")}
                </span>
                <span className={["flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 shadow-sm sm:h-16 sm:w-16", literature ? "text-violet-700 dark:bg-slate-800 dark:text-violet-200" : "text-amber-800 dark:bg-slate-800 dark:text-amber-200"].join(" ")}>
                  <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.65} />
                </span>
              </div>

              <div className="relative mt-6 sm:mt-8">
                <h2 className="text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">{name}</h2>
                <p className={["mt-2 text-sm font-bold sm:text-base", literature ? "text-violet-800 dark:text-violet-200" : "text-amber-900 dark:text-amber-200"].join(" ")}>{subtitle}</p>
                <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
              </div>

              <ul className="relative mt-5 space-y-3 border-t border-slate-200/80 pt-5 dark:border-slate-700/80">
                {features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                    <FeatureIcon className={["h-4 w-4 shrink-0", literature ? "text-violet-600 dark:text-violet-300" : "text-amber-700 dark:text-amber-300"].join(" ")} />
                    {feature}
                  </li>
                ))}
              </ul>

              <span className={["relative mt-7 flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-sm font-extrabold text-white transition-colors", literature ? "bg-violet-600 shadow-lg shadow-violet-700/15 group-hover:bg-violet-700" : "bg-[#936326] shadow-lg shadow-amber-900/10 group-hover:bg-[#79501f]"].join(" ")}>
                {action}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </Link>
          );
        })}
      </section>

      <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
        Dersini daha sonra da değiştirebilirsin. Seçtiğin alanın içinden ders seçimine dönebilirsin.
      </p>
      <div className="flex items-center justify-center gap-2 text-[11px] font-semibold text-slate-400">
        <LibraryBig className="h-3.5 w-3.5" />
        İki ayrı öğrenme alanı · Tek çalışma platformu
      </div>
    </div>
  );
}
