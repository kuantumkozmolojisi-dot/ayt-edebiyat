import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  ClipboardList,
  Feather,
  Landmark,
  LibraryBig,
  MapPinned,
  ScrollText
} from "lucide-react";

export const metadata = {
  title: "Dersini Seç",
  description: "YKS hazırlığında Edebiyat veya Tarih çalışma alanını seç."
};

const subjects = [
  {
    href: "/edebiyat",
    name: "Edebiyat",
    eyebrow: "01 · EDEBİYAT",
    description: "Yazarları, eserleri, edebî dönemleri ve konu anlatımlarını tek bir yerde keşfet.",
    features: [
      { label: "Konu anlatımları ve özetler", Icon: BookOpenText },
      { label: "Yazarlar, eserler ve akımlar", Icon: LibraryBig },
      { label: "Sözlük ve testler", Icon: ClipboardList }
    ],
    accent: "literature",
    Icon: Feather
  },
  {
    href: "/tarih",
    name: "Tarih",
    eyebrow: "02 · TARİH",
    description: "Dönemleri, devletleri ve tarihî olayları kronoloji ve kavramlarla ilişkilendirerek öğren.",
    features: [
      { label: "Ünite ve konu rotası", Icon: BookOpenText },
      { label: "Tarih kavramları", Icon: ScrollText },
      { label: "Kronoloji ve haritalar", Icon: MapPinned }
    ],
    accent: "history",
    Icon: Landmark
  }
] as const;

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-8 sm:space-y-9">
      <header className="mx-auto max-w-3xl space-y-3 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[10px] font-black tracking-[.18em] text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
          <LibraryBig className="h-3.5 w-3.5" />
          YKS ÇALIŞMA PLATFORMU
        </div>
        <h1 className="text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Bugün hangi dersten ilerlemek istersin?
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:text-base sm:leading-7">
          Önce çalışma alanını seç. Edebiyat ve Tarih içerikleri kendi düzeninde, sade ve ayrı bir şekilde açılsın.
        </p>
      </header>

      <section aria-label="Ders seçimi" className="grid grid-cols-2 gap-3 sm:gap-5">
        {subjects.map(({ href, name, eyebrow, description, features, accent, Icon }) => (
          <Link
            key={href}
            href={href}
            className={
              "group relative flex min-h-[300px] flex-col overflow-hidden rounded-[1.5rem] border p-3.5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 active:scale-[.99] sm:min-h-[365px] sm:rounded-[2rem] sm:p-7 " +
              (accent === "literature"
                ? "border-violet-200 bg-gradient-to-br from-[#fbf9ff] via-white to-[#edf3ff] shadow-violet-950/[.04] hover:border-violet-300 focus-visible:ring-violet-300/40 dark:border-violet-400/20 dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/50"
                : "border-amber-200 bg-gradient-to-br from-[#fffaf1] via-white to-[#f4eee2] shadow-amber-950/[.04] hover:border-amber-300 focus-visible:ring-amber-300/40 dark:border-amber-400/20 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/30")
            }
          >
            <span aria-hidden="true" className={"pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border opacity-50 shadow-[0_0_0_18px_currentColor,0_0_0_38px_currentColor] " + (accent === "literature" ? "border-violet-300/50 text-violet-200/20 dark:border-violet-300/10 dark:text-violet-300/[.025]" : "border-amber-300/50 text-amber-200/20 dark:border-amber-300/10 dark:text-amber-200/[.025]")} />
            <div className="relative flex items-center justify-between gap-2">
              <span className={"rounded-full px-2 py-1 text-[8px] font-black tracking-[.12em] sm:px-3 sm:py-1.5 sm:text-[10px] " + (accent === "literature" ? "bg-violet-100 text-violet-800 dark:bg-violet-400/10 dark:text-violet-200" : "bg-amber-100 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200")}>
                {eyebrow}
              </span>
              <span className={"flex h-9 w-9 items-center justify-center rounded-xl bg-white/90 shadow-sm sm:h-12 sm:w-12 sm:rounded-2xl " + (accent === "literature" ? "text-violet-700 dark:bg-slate-800 dark:text-violet-200" : "text-amber-800 dark:bg-slate-800 dark:text-amber-200")}>
                <Icon className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={1.8} />
              </span>
            </div>

            <div className="relative mt-5 sm:mt-8">
              <h2 className="text-xl font-black tracking-tight text-slate-950 sm:text-3xl dark:text-white">{name}</h2>
              <p className="mt-2 text-[11px] leading-5 text-slate-600 sm:text-sm sm:leading-6 dark:text-slate-300">{description}</p>
            </div>

            <ul className="relative mt-4 space-y-2 sm:mt-6 sm:space-y-2.5">
              {features.map(({ label, Icon: FeatureIcon }) => (
                <li key={label} className="flex items-start gap-1.5 text-[9px] font-semibold leading-4 text-slate-700 sm:gap-2 sm:text-xs sm:leading-5 dark:text-slate-300">
                  <FeatureIcon className={"mt-0.5 h-3 w-3 shrink-0 sm:h-4 sm:w-4 " + (accent === "literature" ? "text-violet-600 dark:text-violet-300" : "text-amber-700 dark:text-amber-300")} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            <span className={"relative mt-auto flex min-h-10 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-[10px] font-black sm:mt-7 sm:min-h-12 sm:rounded-2xl sm:px-4 sm:text-sm " + (accent === "literature" ? "bg-violet-600 text-white shadow-lg shadow-violet-700/15 group-hover:bg-violet-700" : "bg-[#9a682b] text-white shadow-lg shadow-amber-900/10 group-hover:bg-[#805321]")}>
              Derse geç
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5" />
            </span>
          </Link>
        ))}
      </section>

      <p className="text-center text-[11px] leading-5 text-slate-500 dark:text-slate-400">
        Dersini istediğin zaman üst menüdeki platform adına dokunarak yeniden seçebilirsin.
      </p>
    </div>
  );
}
