"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Resource = "topics" | "authors" | "works" | "questions";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createResource(resource: Resource, formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseServerClient();
  const values = Object.fromEntries(formData.entries());

  if (!values.slug) {
    values.slug = slugify(String(values.title || values.name || values.term || "kayit"));
  }

  const { error } = await supabase.from(resource).insert(values);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}

export async function updateResource(resource: Resource, id: string, formData: FormData) {
  await requireAdmin();
  const supabase = createSupabaseServerClient();
  const values = Object.fromEntries(formData.entries());

  const { error } = await supabase.from(resource).update(values).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}

export async function deleteResource(resource: Resource, id: string) {
  await requireAdmin();
  const supabase = createSupabaseServerClient();

  const { error } = await supabase.from(resource).delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}
