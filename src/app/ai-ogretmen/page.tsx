import type { Metadata } from "next";
import { AILiteratureChat } from "@/components/ai-literature-chat";

export const metadata: Metadata = {
  title: "AI Edebiyat Öğretmeni",
  description: "AYT Türk Dili ve Edebiyatı konularını ücretsiz yapay zekâ asistanıyla çalış."
};

export default function AILiteraturePage() {
  return <AILiteratureChat />;
}
