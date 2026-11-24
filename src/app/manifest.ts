import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "YKS Edebiyat & Tarih",
    short_name: "YKS Edebiyat & Tarih",
    description: "YKS Edebiyat & Tarih çalışma, tekrar ve kişisel not uygulaması.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait",
    background_color: "#f7f6ff",
    theme_color: "#6546d7",
    lang: "tr-TR",
    dir: "ltr",
    categories: ["education", "productivity"],
    prefer_related_applications: false,
    icons: [
      { src: "/icon-192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ],
    shortcuts: [
      {
        name: "Bilgi Kartları",
        short_name: "Kartlar",
        description: "Edebiyat flash kartlarını çalış.",
        url: "/flash-kartlar",
        icons: [{ src: "/icon-192", sizes: "192x192", type: "image/png" }]
      },
      {
        name: "Notlarım",
        short_name: "Notlar",
        description: "Bu cihazda saklanan çalışma notlarını aç.",
        url: "/notlarim",
        icons: [{ src: "/icon-192", sizes: "192x192", type: "image/png" }]
      }
    ]
  };
}
