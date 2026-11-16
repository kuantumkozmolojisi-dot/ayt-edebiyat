"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Resource = "topics" | "authors" | "works" | "questions";

const resourceFields: Record<Resource, string[]> = {
  topics: ["title", "slug", "summary", "detail", "exam_note"],
  authors: ["name", "slug", "bio", "birth_year", "death_year"],
  works: ["title", "slug", "summary", "genre", "publish_year"],
  questions: ["body", "option_a", "option_b", "option_c", "option_d", "option_e", "correct_option", "explanation", "source_title", "source_url"]
};

function assertResource(value: string): asserts value is Resource {
  if (!Object.prototype.hasOwnProperty.call(resourceFields, value)) {
    throw new Error("Geçersiz içerik türü.");
  }
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function getValues(resource: Resource, formData: FormData) {
  const allowed = new Set(resourceFields[resource]);
  const values = Object.fromEntries(
    Array.from(formData.entries()).filter(([key, value]) => allowed.has(key) && typeof value === "string")
  );

  if (resource === "questions" && !["A", "B", "C", "D", "E"].includes(String(values.correct_option))) {
    throw new Error("Doğru cevap A, B, C, D veya E olmalıdır.");
  }
  return values;
}

export async function createResource(resource: Resource, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  const supabase = createSupabaseServerClient();
  const values = getValues(resource, formData);

  if (resource !== "questions" && !values.slug) {
    values.slug = slugify(String(values.title || values.name || "kayit"));
  }

  const { error } = await supabase.from(resource).insert(values);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}

export async function updateResource(resource: Resource, id: string, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const supabase = createSupabaseServerClient();
  const values = getValues(resource, formData);

  const { error } = await supabase.from(resource).update(values).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}

export async function deleteResource(resource: Resource, id: string) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const supabase = createSupabaseServerClient();

  const { error } = await supabase.from(resource).delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${resource}`);
}
