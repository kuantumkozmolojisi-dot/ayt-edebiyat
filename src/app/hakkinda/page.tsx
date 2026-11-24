import Link from "next/link";
import {
  BookOpen, BrainCircuit, Compass, Dices, GraduationCap,
  ShieldCheck, Swords, Target, Trophy
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Hakkında",
  description: "AYT Edebiyat platformunun amacı, çalışma yöntemleri, oyunları ve içerik yaklaşımı."
};

const principles = [
  { icon: BookOpen, title: "Düzenli öğrenme", text: "Edebî dönemler, sanatçılar, eserler, türler ve kavramlar konu başlıkları altında birbirine bağlanır." },
  { icon: BrainCircuit, title: "Aktif hatırlama", text: "Bilgi kartları, testler ve oyunlar öğrendiğin bilgiyi kitaba bakmadan hatırlamanı sağlar." },
  { icon: Target, title: "Hedefli tekrar", text: "Zorlandığın konuyu yeniden ele alabilir, yanlışlarını inceleyebilir ve çalışma rotanı ihtiyacına göre düzenleyebilirsin." }
];

const studySteps = [
  { number: "01", title: "Konuyu öğren", text: "Kısa özetle genel çerçeveyi kavra; ardından ayrıntılı anlatım ve sınav notlarıyla konuyu derinleştir." },
  { number: "02", title: "Bilgiyi hatırla", text: "Bilgi kartları ve yazar-eser çalışmalarıyla öğrendiklerini aktif biçimde geri çağır." },
  { number: "03", title: "Kendini ölç", text: "Testler ve oyunlarla eksiklerini gör; yanlış cevapların açıklamalarını incele." },
  { number: "04", title: "Yeniden çalış", text: "Zayıf olduğun başlığa dön ve tekrar dene. Amaç yalnızca doğru cevap sayısı değil, kalıcı öğrenmedir." }
];

const gameModes = [
  { icon: Dices, title: "Çarkıfelek", text: "Çarkla konu belirle; 10 turda süre, puan ve jokerlerle bilgini sın." },
  { icon: Swords, title: "Canlı Düello", text: "Bir arkadaşınla aynı soru setinde yarış; doğru cevap, hız ve toplam süre sonucu belirlesin." },
  { icon: BrainCircuit, title: "Yazar–Eser Eşleştirme", text: "Eser ve yazar ilişkilerini kısa, puanlı turlarla pekiştir." },
  { icon: Compass, title: "Eser Dedektifi", text: "Yazar ve eser ipuçlarından doğru bağlantıyı bul." }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-violet-200/60 shadow-[0_0_0_20px_rgba(139,92,246,.035),0_0_0_42px_rgba(139,92,246,.025)] dark:border-violet-300/10" />
        <div className="relative">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><GraduationCap className="size-7" /></div>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">AYT Edebiyat çalışma platformu</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">Edebiyatı ezberlemekten öte, bağlantılarıyla öğren.</h1>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted-foreground">Bu platform, AYT Türk Dili ve Edebiyatı hazırlığında konuları sistemli biçimde çalışmak, edebî dönemleri ve sanatçıları birbirine bağlamak, yazar-eser bilgisini pekiştirmek ve öğrendiklerini tekrar etmek için hazırlanmış bağımsız bir çalışma alanıdır.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/konular" className="inline-flex h-11 items-center justify-center rounded-xl bg-violet-700 px-5 text-sm font-bold text-white hover:bg-violet-800">Konu anlatımlarına başla</Link>
            <Link href="/oyunlar" className="inline-flex h-11 items-center justify-center rounded-xl border bg-white/80 px-5 text-sm font-bold text-slate-800 hover:bg-white dark:bg-slate-900/70 dark:text-white">Oyun alanını keşfet</Link>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {principles.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="rounded-2xl">
              <CardHeader><div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></div><CardTitle className="text-lg">{item.title}</CardTitle></CardHeader>
              <CardContent className="text-sm leading-7 text-muted-foreground">{item.text}</CardContent>
            </Card>
          );
        })}
      </section>

      <section className="space-y-4">
        <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">ÇALIŞMA SİSTEMİ</p><h2 className="mt-1 text-2xl font-extrabold">Platformu nasıl kullanabilirsin?</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Her araç, öğrenmenin farklı bir aşamasına yardımcı olur. Birbirini tamamlayan bu adımlar daha verimli tekrar yapmanı sağlar.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {studySteps.map((step) => (
            <div key={step.number} className="flex gap-4 rounded-2xl border bg-card p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-sm font-black text-violet-800 dark:bg-violet-400/15 dark:text-violet-200">{step.number}</span>
              <div><h3 className="font-extrabold">{step.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{step.text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-cyan-700 dark:text-cyan-300">ETKİLEŞİMLİ ARAÇLAR</p><h2 className="mt-1 text-2xl font-extrabold">Öğrenmeni destekleyen oyunlar</h2></div>
        <div className="grid gap-3 sm:grid-cols-2">
          {gameModes.map((game) => {
            const Icon = game.icon;
            return <div key={game.title} className="flex gap-3 rounded-2xl border bg-card p-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200"><Icon className="size-5" /></span>
              <div><h3 className="font-bold">{game.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{game.text}</p></div>
            </div>;
          })}
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-sm leading-6 text-amber-950 dark:border-amber-400/15 dark:bg-amber-400/5 dark:text-amber-100">
          <div className="flex items-center gap-2 font-extrabold"><Trophy className="size-4" /> Rekabetin amacı öğrenmeyi desteklemek</div>
          <p className="mt-1">Oyun puanları ve düello sonuçları motivasyon ve tekrar içindir. Tek başına sınav başarısını veya gerçek sınav sonucunu göstermez.</p>
        </div>
      </section>

      <Card className="rounded-2xl">
        <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /> İçerik, kaynak ve doğruluk yaklaşımı</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
          <p>Konu anlatımları ve çalışma notları öğrenme amacıyla düzenlenir. Edebiyat tarihindeki dönemlendirme, eserlerin türü ve “ilk” kabul edilen örnekler gibi ayrıntılarda kaynaklar arasında farklı değerlendirmeler bulunabileceğinden, gerekli yerlerde kaynak ve uyarı notları sunulur.</p>
          <p>Düello ve Çarkıfelek gibi soru oyunlarında yayımlanmış, kaynak doğrulaması tamamlanmış ve inceleme beklemeyen sorular kullanılır. Cevap açıklamalarını inceleyerek yalnızca doğru seçeneği değil, bilginin gerekçesini de öğrenebilirsin.</p>
          <p>Platform, ÖSYM veya başka bir resmî kurumun sitesi değildir; resmî kurumlarla bağlantılı olduğu iddiasında bulunmaz. Sınava hazırlanırken öğretmenlerinin ve güncel resmî sınav kaynaklarının yönlendirmelerini de dikkate al.</p>
        </CardContent>
      </Card>

      <section className="rounded-3xl border bg-muted/40 p-5 sm:p-6">
        <h2 className="text-lg font-extrabold">Çalışmaya nereden başlamalısın?</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Eksik olduğun dönemi konu anlatımından çalış. Ardından kartlarla tekrar yap ve test veya oyunlarla öğrendiklerini kontrol et.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/konular" className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Konuları incele</Link>
          <Link href="/testler" className="rounded-xl border bg-card px-5 py-3 text-sm font-semibold">Test çöz</Link>
          <Link href="/oyunlar" className="rounded-xl border bg-card px-5 py-3 text-sm font-semibold">Oyunlara geç</Link>
        </div>
      </section>
    </div>
  );
}
