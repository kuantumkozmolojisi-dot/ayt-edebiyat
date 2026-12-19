import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

export const metadata = { title: "Eser Yönetimi" };

export default async function AdminWorksPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const response = await createAppwritePublicTables().listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "works", queries: [Query.limit(50)] });
  const data = (response.rows ?? []).map((row: any) => ({ ...row, id: row.$id, slug: row.$id, publish_year: null }));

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
