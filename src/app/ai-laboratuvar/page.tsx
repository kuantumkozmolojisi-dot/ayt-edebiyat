import { Bot } from "lucide-react";
import { AiKeyLab } from "@/components/ai-key-lab";
import { PageHeading } from "@/components/page-heading";

export const metadata = {
  title: "Yapay Zekâ Laboratuvarı",
  description: "OpenAI, Google Gemini veya Anthropic API anahtarını bağla; modelleri listeden seç veya kimliğini elle gir ve sohbet et."
};

export default function AiLabPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-8">
      <PageHeading
        eyebrow="KİŞİSEL API ÇALIŞMA ALANI"
        title="Yapay Zekâ Laboratuvarı"
        description="API anahtarını doğrula, erişebildiğin modelleri listeden seç veya model kimliğini elle gir; gerçek bağlantı testi yapıp sohbet et."
        icon={<Bot />}
        meta="Anahtar ve sohbet geçmişi uygulamada kalıcı olarak saklanmaz."
      />
      <AiKeyLab />
    </div>
  );
}
