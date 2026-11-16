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
  const { data } = await supabase.from("questions").select("*").order("created_at", { ascending: false }).limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Soru Yönetimi</h1>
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
          { name: "explanation", label: "Çözüm" },
          { name: "source_title", label: "Kaynak başlığı" },
          { name: "source_url", label: "Kaynak bağlantısı", type: "url" }
        ]}
      />
      <ResourceTable
        resource="questions"
        rows={data ?? []}
        columns={[{ key: "body", label: "Soru" }, { key: "correct_option", label: "Cevap" }, { key: "source_title", label: "Kaynak" }, { key: "source_verified", label: "Doğrulandı" }, { key: "needs_review", label: "İnceleme" }, { key: "published", label: "Yayında" }]}
      />
    </div>
  );
}
