import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/konular", label: "Konular" },
  { href: "/donemler", label: "Dönemler" },
  { href: "/yazarlar", label: "Yazarlar" },
  { href: "/eserler", label: "Eserler" },
  { href: "/akimlar", label: "Akımlar" },
  { href: "/sozluk", label: "Sözlük" },
  { href: "/testler", label: "Testler" }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-bold">AYT Edebiyat</Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={buttonVariants({ variant: "ghost" })}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/testler" className={buttonVariants()}>
          Test Çöz
        </Link>
      </div>
    </header>
  );
}
