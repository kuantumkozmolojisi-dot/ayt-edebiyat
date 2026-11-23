"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type Resource = "topics" | "authors" | "works" | "questions";

const questionTypes = new Set([
  "bilgi", "kavram", "yazar_eser", "metin_yorumlama",
  "siir_cozumleme", "karsilastirma", "cikarim"
]);
const difficulties = new Set(["easy", "medium", "hard"]);

const resourceFields: Record<Resource, string[]> = {
  topics: ["title", "slug", "summary", "detail", "exam_note"],
  authors: ["name", "slug", "bio", "birth_year", "death_year"],
  works: ["title", "slug", "summary", "genre", "publish_year"],
  questions: [
    "body", "option_a", "option_b", "option_c", "option_d", "option_e",
    "correct_option", "explanation", "source_title", "source_url",
    "difficulty", "question_type", "learning_objective"
  ]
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
  ) as Record<string, string>;

  if (resource === "questions") {
    values.correct_option = String(values.correct_option ?? "").trim().toUpperCase();
    if (!["A", "B", "C", "D", "E"].includes(values.correct_option)) {
      throw new Error("Doğru cevap A, B, C, D veya E olmalıdır.");
    }

    const optionKeys = ["option_a", "option_b", "option_c", "option_d", "option_e"];
    const options = optionKeys.map((key) => String(values[key] ?? "").trim());
    if (!String(values.body ?? "").trim() || options.some((option) => !option)) {
      throw new Error("Soru metni ve beş seçeneğin tamamı zorunludur.");
    }
    const normalizedOptions = options.map((option) => option.toLocaleLowerCase("tr-TR"));
    if (new Set(normalizedOptions).size !== 5) {
      throw new Error("Beş seçenek birbirinden farklı olmalıdır.");
    }

    if (values.difficulty && !difficulties.has(values.difficulty)) {
      throw new Error("Zorluk easy, medium veya hard olmalıdır.");
    }
    if (values.question_type && !questionTypes.has(values.question_type)) {
      throw new Error("Geçersiz soru beceri türü.");
    }

    values.body = values.body.trim();
    values.learning_objective = String(values.learning_objective ?? "").trim();
    if (!values.learning_objective) delete values.learning_objective;
    if (!values.question_type) delete values.question_type;
    if (!values.difficulty) delete values.difficulty;
    if (!values.source_title) delete values.source_title;
    if (!values.source_url) delete values.source_url;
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
