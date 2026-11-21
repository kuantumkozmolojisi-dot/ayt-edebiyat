import Link from "next/link";
import { ArrowRight, BrainCircuit, Gamepad2, Swords, SearchCheck, Sparkles, Trophy } from "lucide-react";
import { PageHeading } from "@/components/page-heading";

const games = [
  { href: "/oyunlar/yazar-eser", title: "Yazar–Eser Eşleştirme", eyebrow: "HAFIZA · HIZ", description: "Eserleri doğru yazarlarla eşleştir; serini koru ve en iyi puanını geliştirmeye çalış.", icon: BrainCircuit, tone: "violet", tag: "Eşleştirme oyunu" },
  { href: "/oyunlar/eser-dedektifi", title: "Eser Dedektifi", eyebrow: "İPUCU · KEŞİF", description: "Yazar ipuçlarından hareketle doğru eseri bul. Edebiyat bilgisini eğlenceli bir turda sınayalım.", icon: SearchCheck, tone: "sky", tag: "Dedektif oyunu" },
  { href: "/oyunlar/duello", title: "Canlı Düello", eyebrow: "CANLI · REKABET", description: "Bir arkadaşını davet et, aynı soru setinde karşılaş ve puanını anlık takip et.", icon: Swords, tone: "amber", tag: "1’e 1 yarış" },
  { href: "/flash-kartlar", title: "Bilgi Kartları", eyebrow: "TEKRAR · ÖĞREN", description: "Yazar–eser kartlarını çevir; bildiklerini işaretle, zorlandıklarını yeniden çalış.", icon: Sparkles, tone: "green", tag: "Akıllı tekrar" }
];

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading eyebrow="ETKİLEŞİMLİ ÇALIŞMA ALANI" title="Edebiyat Oyunları" description="Bilgini yalnızca okuyarak değil, hatırlayarak, eşleştirerek ve yarışarak pekiştir. Sana uygun çalışma modunu seç." icon={<Gamepad2 />} meta="4 çalışma modu" />
      <section className="grid gap-3 sm:grid-cols-2">
        {games.map((game,index)=>{
          const Icon=game.icon;
          return <Link key={game.href} href={game.href} className={`game-hub-card game-hub-${game.tone} group`}>
            <div className="flex items-start justify-between gap-3">
              <span className="game-hub-icon"><Icon className="h-6 w-6"/></span>
              <span className="game-hub-number">{String(index+1).padStart(2,"0")}</span>
            </div>
            <p className="mt-5 text-[10px] font-black tracking-[.18em] opacity-65">{game.eyebrow}</p>
            <h2 className="mt-2 text-xl font-black tracking-tight">{game.title}</h2>
            <p className="mt-2 max-w-md text-sm leading-6 opacity-75">{game.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="rounded-full border border-current/15 bg-white/30 px-3 py-1.5 text-[10px] font-extrabold">{game.tag}</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm transition-transform group-hover:translate-x-1 dark:bg-slate-950/30"><ArrowRight className="h-5 w-5"/></span>
            </div>
          </Link>
        })}
      </section>
      <section className="rounded-3xl border border-violet-100 bg-gradient-to-r from-violet-50 via-white to-sky-50 p-5 sm:flex sm:items-center sm:justify-between sm:gap-5 dark:border-violet-300/15 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20">
        <div><p className="text-xs font-black tracking-[.16em] text-violet-700 dark:text-violet-300">KÜÇÜK BİR ÖNERİ</p><h2 className="mt-2 text-lg font-black">Önce öğren, sonra kendini dene.</h2><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Konu anlatımını bitirdikten sonra bilgi kartlarıyla tekrar yapıp teste geçebilirsin.</p></div>
        <Link href="/konular" className="mt-4 inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-violet-700/15 transition hover:-translate-y-0.5 sm:mt-0">Konulara git <ArrowRight className="h-4 w-4"/></Link>
      </section>
    </div>
  );
}
