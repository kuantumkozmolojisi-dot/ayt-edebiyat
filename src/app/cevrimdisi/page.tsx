import { PageHeading } from "@/components/page-heading";
import { OfflineLibraryClient } from "@/components/offline-library-client";
import { CloudOff } from "lucide-react";

export const metadata = {
  title: "Çevrimdışı İçerikler",
  description: "Önceden kaydettiğin bilgi kartlarına ve bu cihazdaki çalışma notlarına internet olmadan eriş."
};

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeading
        eyebrow="CİHAZINDA SAKLI"
        title="Çevrimdışı çalışma alanı"
        description="Önceden kaydettiğin kartları ve bu cihazdaki notlarını internet bağlantısı olmadan aç."
        icon={<CloudOff />}
        meta="Cihaza özel kayıtlar"
      />
      <OfflineLibraryClient />
    </div>
  );
}
