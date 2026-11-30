import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border bg-card p-8 text-center shadow-sm">
      <p className="text-5xl font-black text-primary">404</p>
      <h1 className="mt-3 text-xl font-extrabold">Bu sayfa bulunamadı</h1>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Bağlantı değişmiş veya içerik yayından kaldırılmış olabilir.</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-extrabold text-primary-foreground">Ana sayfa</Link>
        <Link href="/testler" className="inline-flex h-11 items-center rounded-xl border px-5 text-sm font-extrabold">Testler</Link>
      </div>
    </div>
  );
}
