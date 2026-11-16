import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "AYT Edebiyat | Konular, Yazarlar, Eserler ve Testler",
    template: "%s | AYT Edebiyat"
  },
  description: "AYT Türk Dili ve Edebiyatı için dönemler, konular, yazarlar, eserler, edebi akımlar, sözlük ve çözümlü testler.",
  keywords: ["AYT", "Türk Dili ve Edebiyatı", "AYT Edebiyat", "edebiyat testleri", "TYT", "YKS"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    title: "AYT Edebiyat",
    description: "AYT Türk Dili ve Edebiyatı için konu anlatımı, yazar-eser arşivi ve çözümlü testler."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
