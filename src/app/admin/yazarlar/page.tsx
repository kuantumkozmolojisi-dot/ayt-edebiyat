import { redirect } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { ResourceTable } from "@/components/admin/resource-table";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";
import { Query } from "appwrite";

export const metadata = { title: "Yazar Yönetimi" };

export default async function AdminAuthorsPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  if (current.profile?.role !== "admin") redirect("/panel");

  const response = await createAppwritePublicTables().listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "authors", queries: [Query.limit(50)] });
  const data = (response.rows ?? []).map((row: any) => ({ ...row, id: row.$id, bio: row.biography ?? "", birth_year: null, death_year: null }));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Yazar Yönetimi</h1>
      <ResourceForm
        resource="authors"
        fields={[
          { name: "name", label: "Ad", required: true },
          { name: "slug", label: "Slug" },
          { name: "bio", label: "Biyografi" },
          { name: "birth_year", label: "Doğum Yılı", type: "number" },
          { name: "death_year", label: "Ölüm Yılı", type: "number" }
        ]}
      />
      <ResourceTable
        resource="authors"
        rows={data ?? []}
        columns={[{ key: "name", label: "Ad" }, { key: "slug", label: "Slug" }]}
      />
    </div>
  );
}
