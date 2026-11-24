import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { BackButton } from "@/components/back-button";
import { SiteHeader } from "@/components/site-header";
import { VisitorTracker } from "@/components/visitor-tracker";
import { SiteFooter } from "@/components/site-footer";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { PwaClientFeatures } from "@/components/pwa-client-features";
import "./globals.css";

const inter = Inter({ subsets: ["latin", "latin-ext"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ayt-edebiyat.vercel.app"),
  applicationName: "AYT Edebiyat",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/icon-192", type: "image/png", sizes: "192x192" },
      { url: "/icon-512", type: "image/png", sizes: "512x512" }
    ],
    apple: [{ url: "/apple-icon", type: "image/png", sizes: "180x180" }]
  },
  appleWebApp: { capable: true, title: "AYT Edebiyat", statusBarStyle: "black-translucent" },
  title: {
    default: "AYT Edebiyat | Konular, Yazarlar, Eserler ve Testler",
    template: "%s | AYT Edebiyat"
  },
  description: "AYT Türk Dili ve Edebiyatı için dönemler, konular, yazarlar, eserler, edebi akımlar, sözlük ve çözümlü testler.",
  keywords: ["AYT", "Türk Dili ve Edebiyatı", "AYT Edebiyat", "edebiyat testleri", "YKS"],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    title: "AYT Edebiyat",
    description: "AYT Türk Dili ve Edebiyatı için konu anlatımı, yazar-eser arşivi ve çözümlü testler."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#6546d7",
  colorScheme: "light dark"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={inter.className}>
        <SiteHeader />
        <PwaClientFeatures />
        <VisitorTracker />
        <main className="container min-h-[calc(100vh-4rem)] py-6 pb-28 sm:py-10 sm:pb-10">
          <BackButton />
          {children}
        </main>
        <SiteFooter />
        <MobileBottomNav />
        {process.env.VERCEL === "1" ? <Analytics /> : null}
      </body>
    </html>
  );
}
