import Link from "next/link";
import {
  ArrowRight, BrainCircuit, Dices, Gamepad2, SearchCheck,
  Sparkles, Swords, Trophy
} from "lucide-react";
import { PageHeading } from "@/components/page-heading";

const games = [
  { href: "/oyunlar/carki-felek", title: "Çarkıfelek", eyebrow: "ŞANS · BİLGİ · HIZ", description: "Çarkla konu seç, 10 turda soruları çöz. 50:50 ve pas jokerlerini doğru zamanda kullan.", icon: Dices, tone: "amber", tag: "10 turluk bilgi oyunu" },
  { href: "/oyunlar/yazar-eser", title: "Yazar–Eser Eşleştirme", eyebrow: "HAFIZA · HIZ", description: "Eserleri doğru yazarlarla eşleştir; serini koru ve kendi puan rekorunu geliştir.", icon: BrainCircuit, tone: "violet", tag: "Eşleştirme oyunu" },
  { href: "/oyunlar/eser-dedektifi", title: "Eser Dedektifi", eyebrow: "İPUCU · ÇIKARIM", description: "Eserin türü, dönemi, yayın yılı ve konu ipuçlarını çözerek doğru yazarı bul. Her dosya yeni bir çıkarım oyunu.", icon: SearchCheck, tone: "sky", tag: "İpucu çözme oyunu" },
  { href: "/oyunlar/duello", title: "Canlı Düello", eyebrow: "CANLI · REKABET", description: "Kaç kişi olacağını seç ya da sınırsız oda aç; herkes aynı doğrulanmış soru setinde canlı yarışsın.", icon: Swords, tone: "amber", tag: "Çok oyunculu canlı yarış" },
  { href: "/flash-kartlar", title: "Bilgi Kartları", eyebrow: "TEKRAR · ÖĞREN", description: "Yazar–eser kartlarını çevir; bildiklerini işaretle, zorlandıklarını yeniden çalış.", icon: Sparkles, tone: "green", tag: "Akıllı tekrar" }
];

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-7">
      <PageHeading
        eyebrow="ETKİLEŞİMLİ ÇALIŞMA ALANI"
        title="Edebiyat Oyunları"
        description="Bilgini yalnızca okuyarak değil; hatırlayarak, eşleştirerek, zamanla yarışarak ve arkadaşınla karşılaşarak pekiştir. Sana uygun modu seç."
        icon={<Gamepad2 />}
        meta="4 oyun · 1 tekrar alanı"
      />

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game, index) => {
          const Icon = game.icon;
          return (
            <Link key={game.href} href={game.href} className={`game-hub-card game-hub-${game.tone} group`}>
              <div className="flex items-start justify-between gap-3">
                <span className="game-hub-icon"><Icon className="h-6 w-6" /></span>
                <span className="game-hub-number">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p className="mt-5 text-[10px] font-black tracking-[.18em] opacity-65">{game.eyebrow}</p>
              <h2 className="mt-2 text-xl font-black tracking-tight">{game.title}</h2>
              <p className="mt-2 max-w-md text-sm leading-6 opacity-75">{game.description}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="rounded-full border border-current/15 bg-white/30 px-3 py-1.5 text-[10px] font-extrabold">{game.tag}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 shadow-sm transition-transform group-hover:translate-x-1 dark:bg-slate-950/30"><ArrowRight className="h-5 w-5" /></span>
              </div>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-sky-50 p-5 dark:border-violet-300/15 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-6">
          <p className="text-xs font-black tracking-[.16em] text-violet-700 dark:text-violet-300">VERİMLİ ÇALIŞMA ROTASI</p>
          <h2 className="mt-2 text-lg font-black">Önce öğren, sonra kendini dene.</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Konu anlatımını incele, bilgi kartlarıyla aktif tekrar yap, ardından test ve oyunlarla ne kadar öğrendiğini ölç.</p>
          <Link href="/konular" className="mt-4 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 text-sm font-extrabold text-white shadow-lg shadow-violet-700/15 transition hover:-translate-y-0.5">Konulara git <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="rounded-3xl border bg-card p-5 sm:p-6">
          <div className="flex items-center gap-2"><Trophy className="h-5 w-5 text-amber-500" /><h2 className="font-extrabold">Hangi oyunu seçmelisin?</h2></div>
          <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
            <p><strong className="text-foreground">Hızlı tekrar:</strong> Yazar–Eser Eşleştirme veya Bilgi Kartları.</p>
            <p><strong className="text-foreground">Karışık konu çalışması:</strong> Çarkıfelek.</p>
            <p><strong className="text-foreground">İpucundan çıkarım:</strong> Eser Dedektifi.</p>
            <p><strong className="text-foreground">Arkadaşınla yarış:</strong> Canlı Düello.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
