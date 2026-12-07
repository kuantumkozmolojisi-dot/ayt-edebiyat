import { Bot } from "lucide-react";
import { AiKeyLab } from "@/components/ai-key-lab";
import { PageHeading } from "@/components/page-heading";

export const metadata = {
  title: "Yapay Zekâ Laboratuvarı",
  description: "Kendi OpenAI API anahtarınla modelini bağla ve yapay zekâ sohbeti yap."
};

export default function AiLabPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow="KİŞİSEL API ÇALIŞMA ALANI"
        title="Yapay Zekâ Laboratuvarı"
        description="Kendi OpenAI API anahtarını doğrula, hesabındaki modellerden birini seç ve doğrudan dene."
        icon={<Bot />}
        meta="Anahtar ve sohbet geçmişi uygulamada kalıcı olarak saklanmaz."
      />
      <AiKeyLab />
    </div>
  );
}
