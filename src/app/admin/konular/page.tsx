import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Konu Yönetimi" };

export default async function AdminTopicsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("topics").select("*").order("created_at", { ascending: false }).limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Konu Yönetimi</h1>
      <ResourceForm
        resource="topics"
        fields={[
          { name: "title", label: "Başlık", required: true },
          { name: "slug", label: "Slug" },
          { name: "summary", label: "Özet" },
          { name: "detail", label: "Detay" },
          { name: "exam_note", label: "Sınav Notu" }
        ]}
      />
      <ResourceTable
        resource="topics"
        rows={data ?? []}
        columns={[{ key: "title", label: "Başlık" }, { key: "slug", label: "Slug" }]}
      />
    </div>
  );
}
