import { NotebookPen } from "lucide-react";
import { PageHeading } from "@/components/page-heading";
import { OfflineNotes } from "@/components/offline-notes";

export const metadata = {
  title: "Notlarım",
  description: "Ders çalışırken aldığın kişisel notları bu cihazda sakla ve internetsiz eriş."
};

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <PageHeading
        eyebrow="KİŞİSEL ÇALIŞMA ALANI"
        title="Notlarım"
        description="Edebiyat çalışırken önemli gördüğün bilgileri, eserleri ve kendi hatırlatmalarını kaydet."
        icon={<NotebookPen />}
        meta="İnternetsiz kullanılabilir"
      />
      <OfflineNotes />
    </div>
  );
}
