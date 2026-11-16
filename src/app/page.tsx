import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <main className="container py-16">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">AYT Edebiyat</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Dönemler, konular, yazarlar, eserler, edebi akımlar ve çözümlü testlerle AYT Türk Dili ve Edebiyatı hazırlık platformu.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button>Konulara Başla</Button>
          <Button variant="outline">Test Çöz</Button>
        </div>
      </section>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Konu Arşivi</CardTitle>
            <CardDescription>Divan edebiyatından Cumhuriyet dönemine uzanan müfredat yapısı.</CardDescription>
          </CardHeader>
          <CardContent>Özet, detay ve sınav notu sekmeleriyle çalış.</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Yazar ve Eserler</CardTitle>
            <CardDescription>Yazar biyografileri, eser özetleri ve çapraz bağlantılar.</CardDescription>
          </CardHeader>
          <CardContent>Yazardan esere, eserden yazara hızlı geçiş yap.</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Test Motoru</CardTitle>
            <CardDescription>Süreli çoktan seçmeli sorular ve açıklayıcı çözümler.</CardDescription>
          </CardHeader>
          <CardContent>Netlerini hesapla, zayıf konularını gör.</CardContent>
        </Card>
      </section>
    </main>
  );
}
