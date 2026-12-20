import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const metadata = { title: "Eser Yönetimi" };

export default async function AdminWorksPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.from("works").select("*").order("title").limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Eser Yönetimi</h1>
      <ResourceForm
        resource="works"
        fields={[
          { name: "title", label: "Eser Adı", required: true },
          { name: "slug", label: "Slug" },
          { name: "summary", label: "Özet" },
          { name: "genre", label: "Tür" },
          { name: "publish_year", label: "Yayın Yılı", type: "number" }
        ]}
      />
      <ResourceTable
        resource="works"
        rows={data ?? []}
        columns={[{ key: "title", label: "Eser" }, { key: "slug", label: "Slug" }]}
      />
    </div>
  );
}
