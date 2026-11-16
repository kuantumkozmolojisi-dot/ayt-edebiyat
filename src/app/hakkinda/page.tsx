import Link from "next/link";
import { BookOpen, BrainCircuit, Compass, GraduationCap, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata = {
  title: "Hakkında",
  description: "AYT Edebiyat çalışma platformunun amacı, içerikleri ve kullanım yaklaşımı."
};

const principles = [
  { icon: BookOpen, title: "Düzenli öğrenme", text: "Edebî dönemleri, yazarları, eserleri ve kavramları birbiriyle bağlantılı biçimde çalışmana yardımcı olur." },
  { icon: BrainCircuit, title: "Aktif tekrar", text: "Testler, flash kartlar ve yazar-eser oyunlarıyla bilgiyi yalnızca okumak yerine hatırlamayı denersin." },
  { icon: Compass, title: "Kendi çalışma rotan", text: "Konular arasında ilerleyebilir, yanlışlarına dönebilir ve tekrar ihtiyacını kendin belirleyebilirsin." }
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <section className="rounded-3xl border bg-gradient-to-br from-violet-50 via-white to-sky-50 p-6 dark:from-violet-950/30 dark:via-slate-900 dark:to-sky-950/20 sm:p-10">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-200"><GraduationCap className="size-7" /></div>
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-violet-700 dark:text-violet-300">AYT Edebiyat</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Edebiyatı ezberlemekten öte, bağlantılarıyla öğren.</h1>
        <p className="mt-4 max-w-2xl leading-8 text-muted-foreground">Bu platform, AYT Türk Dili ve Edebiyatı hazırlığında konuları daha düzenli çalışmak, yazar-eser ilişkilerini pekiştirmek ve öğrendiklerini tekrar etmek için hazırlanmış bir çalışma alanıdır.</p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {principles.map((item) => {
          const Icon = item.icon;
          return <Card key={item.title} className="rounded-2xl"><CardHeader><div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></div><CardTitle className="text-lg">{item.title}</CardTitle></CardHeader><CardContent className="text-sm leading-7 text-muted-foreground">{item.text}</CardContent></Card>;
        })}
      </section>

      <Card className="rounded-2xl">
        <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary" /> İçerik ve doğruluk yaklaşımı</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
          <p>Platformdaki konu özetleri, yazar ve eser bilgileri ile sorular öğrenme amacıyla sunulur. Sınav hazırlığında önemli bilgileri ders kaynakların ve güvenilir yayınlarla karşılaştırarak tekrar etmeni öneririz.</p>
          <p>AYT Edebiyat bağımsız bir eğitim çalışma platformudur; ÖSYM veya başka bir resmî kurumun sitesi değildir ve resmî kurumlarla bağlantılı olduğu iddiasında bulunmaz.</p>
          <p>Üyelik bilgileri ve kişisel hesap ekranları yetki kontrolleriyle korunur. Üye yönetimi yalnızca yönetici erişimine açıktır.</p>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href="/konular" className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Konulara göz at</Link>
        <Link href="/oyunlar/yazar-eser" className="rounded-xl border px-5 py-3 text-sm font-semibold">Yazar–eser oyunları</Link>
      </div>
    </div>
  );
}
