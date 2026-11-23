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
  const { data } = await supabase
    .from("questions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[.16em] text-violet-600">İÇERİK KALİTESİ</p>
        <h1 className="mt-2 text-3xl font-bold">Soru Yönetimi</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Soruları yalnızca eklemek değil; kazanım, beceri türü, zorluk ve kaynak bilgisiyle izlemek için kullan.
        </p>
      </div>
      <ResourceForm
        resource="questions"
        fields={[
          { name: "body", label: "Soru Metni", required: true },
          { name: "option_a", label: "A Seçeneği", required: true },
          { name: "option_b", label: "B Seçeneği", required: true },
          { name: "option_c", label: "C Seçeneği", required: true },
          { name: "option_d", label: "D Seçeneği", required: true },
          { name: "option_e", label: "E Seçeneği", required: true },
          { name: "correct_option", label: "Doğru Cevap (A-E)", required: true },
          { name: "difficulty", label: "Zorluk (easy / medium / hard)" },
          { name: "question_type", label: "Soru Türü (bilgi / kavram / yazar_eser / metin_yorumlama / siir_cozumleme / karsilastirma / cikarim)" },
          { name: "learning_objective", label: "Ölçülen Kazanım" },
          { name: "explanation", label: "Genel Çözüm" },
          { name: "source_title", label: "Kaynak başlığı" },
          { name: "source_url", label: "Kaynak bağlantısı", type: "url" }
        ]}
      />
      <div className="rounded-xl border p-4">
        <h2 className="font-semibold">Son eklenen 50 soru</h2>
        <p className="mt-1 text-xs text-muted-foreground">Yayın, kaynak doğrulama ve inceleme durumlarını birlikte kontrol et.</p>
      </div>
      <ResourceTable
        resource="questions"
        rows={data ?? []}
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
