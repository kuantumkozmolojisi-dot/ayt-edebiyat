import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Soru Yönetimi" };

export default async function AdminQuestionsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = createSupabaseServerClient();
  const [{ data, error }, { data: answerKeys, error: answerKeyError }] = await Promise.all([
    supabase
      .from("questions")
      .select("id, body, option_a, option_b, option_c, option_d, option_e, difficulty, published, needs_review, created_at, source_title, source_verified, question_type, learning_objective")
      .order("created_at", { ascending: false })
      .limit(50),
    supabase.rpc("admin_question_answer_keys")
  ]);

  if (error) console.error("Sorular alınamadı:", error.message);
  if (answerKeyError) console.error("Soru cevap anahtarı yönetici görünümü alınamadı:", answerKeyError.message);
  const answerKeyById = new Map((answerKeys ?? []).map((row: any) => [row.id, row]));
  const rows = (data ?? []).map((row: any) => ({ ...row, ...(answerKeyById.get(row.id) ?? {}) }));

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[.16em] text-violet-600">İÇERİK KALİTESİ</p>
        <h1 className="mt-2 text-3xl font-bold">Soru Yönetimi</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Yeni sorular varsayılan olarak taslak ve inceleme bekliyor durumunda kaydedilir. Yayına almak için kaynak doğrulaması ve editoryal kontrol tamamlanmalıdır.
        </p>
      </div>
      <ResourceForm
        resource="questions"
        fields={[
          { name: "body", label: "Soru Metni", required: true, multiline: true },
          { name: "option_a", label: "A Seçeneği", required: true },
          { name: "option_b", label: "B Seçeneği", required: true },
          { name: "option_c", label: "C Seçeneği", required: true },
          { name: "option_d", label: "D Seçeneği", required: true },
          { name: "option_e", label: "E Seçeneği", required: true },
          { name: "correct_option", label: "Doğru Cevap (A-E)", required: true },
          { name: "difficulty", label: "Zorluk (easy / medium / hard)", required: true },
          { name: "question_type", label: "Soru Türü (bilgi / kavram / yazar_eser / metin_yorumlama / siir_cozumleme / karsilastirma / cikarim)", required: true },
          { name: "learning_objective", label: "Ölçülen Kazanım", required: true },
          { name: "explanation", label: "Genel Çözüm", required: true, multiline: true },
          { name: "option_explanations", label: "Seçenek Açıklamaları (A-E anahtarlı JSON; doğru seçeneğin metni Doğru: ile başlamalı)", required: true, multiline: true },
          { name: "source_title", label: "Kaynak başlığı", required: true },
          { name: "source_url", label: "HTTPS kaynak bağlantısı", type: "url", required: true },
          { name: "source_verified", label: "Kaynak doğrulandı", type: "checkbox" },
          { name: "needs_review", label: "İkinci inceleme bekliyor", type: "checkbox", defaultChecked: true },
          { name: "published", label: "Yayımla", type: "checkbox" }
        ]}
      />
      <div className="rounded-xl border p-4">
        <h2 className="font-semibold">Son eklenen 50 soru</h2>
        <p className="mt-1 text-xs text-muted-foreground">Yayın, kaynak doğrulama ve inceleme durumlarını birlikte kontrol et.</p>
      </div>
      <ResourceTable
        resource="questions"
        rows={rows}
        columns={[
          { key: "body", label: "Soru" },
          { key: "correct_option", label: "Cevap" },
          { key: "difficulty", label: "Zorluk" },
          { key: "question_type", label: "Beceri türü" },
          { key: "learning_objective", label: "Kazanım" },
          { key: "source_title", label: "Kaynak" },
          { key: "source_verified", label: "Doğrulandı" },
          { key: "needs_review", label: "İnceleme" },
          { key: "published", label: "Yayında" }
        ]}
      />
    </div>
  );
}
