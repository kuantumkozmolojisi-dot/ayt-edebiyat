import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

export const metadata = { title: "Konu Yönetimi" };

export default async function AdminTopicsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const response = await createAppwritePublicTables().listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "topics", queries: [Query.limit(50)] });
  const data = (response.rows ?? []).map((row: any) => ({ ...row, id: row.$id, detail: row.content ?? "", exam_note: "" }));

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
