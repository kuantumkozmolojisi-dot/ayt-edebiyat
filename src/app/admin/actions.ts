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
const optionLetters = ["A", "B", "C", "D", "E"];

const resourceFields: Record<Resource, string[]> = {
  topics: ["title", "slug", "summary", "detail", "exam_note"],
  authors: ["name", "slug", "bio", "birth_year", "death_year"],
  works: ["title", "slug", "summary", "genre", "publish_year"],
  questions: [
    "body", "option_a", "option_b", "option_c", "option_d", "option_e",
    "correct_option", "explanation", "option_explanations", "source_title", "source_url",
    "difficulty", "question_type", "learning_objective",
    "source_verified", "needs_review", "published"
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
  ) as Record<string, any>;

  if (resource === "questions") {
    values.correct_option = String(values.correct_option ?? "").trim().toUpperCase();
    if (!optionLetters.includes(values.correct_option)) {
      throw new Error("Doğru cevap A, B, C, D veya E olmalıdır.");
    }

    const optionKeys = optionLetters.map((letter) => "option_" + letter.toLowerCase());
    const options = optionKeys.map((key) => String(values[key] ?? "").trim());
    if (!String(values.body ?? "").trim() || options.some((option) => !option)) {
      throw new Error("Soru metni ve beş seçeneğin tamamı zorunludur.");
    }
    const normalizedOptions = options.map((option) => option.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "));
    if (new Set(normalizedOptions).size !== 5) {
      throw new Error("Beş seçenek birbirinden farklı olmalıdır.");
    }

    if (!difficulties.has(String(values.difficulty ?? ""))) {
      throw new Error("Zorluk easy, medium veya hard olarak seçilmelidir.");
    }
    if (!questionTypes.has(String(values.question_type ?? ""))) {
      throw new Error("Geçerli bir soru beceri türü seçilmelidir.");
    }
    if (!String(values.learning_objective ?? "").trim()) {
      throw new Error("Ölçülen kazanım boş bırakılamaz.");
    }
    if (!String(values.explanation ?? "").trim()) {
      throw new Error("Genel çözüm boş bırakılamaz.");
    }
    if (!String(values.source_title ?? "").trim() || !/^https:\/\//i.test(String(values.source_url ?? ""))) {
      throw new Error("Kaynak başlığı ve HTTPS kaynak bağlantısı zorunludur.");
    }

    let optionExplanations: Record<string, string>;
    try {
      optionExplanations = JSON.parse(String(values.option_explanations ?? ""));
    } catch {
      throw new Error("Seçenek açıklamaları geçerli JSON biçiminde olmalıdır.");
    }
    if (!optionExplanations || typeof optionExplanations !== "object" || Array.isArray(optionExplanations)) {
      throw new Error("Seçenek açıklamaları A–E anahtarlarını içeren bir nesne olmalıdır.");
    }
    if (optionLetters.some((letter) => typeof optionExplanations[letter] !== "string" || !optionExplanations[letter].trim())) {
      throw new Error("A, B, C, D ve E seçeneklerinin her biri için açıklama zorunludur.");
    }
    const markedCorrect = optionLetters.filter((letter) => optionExplanations[letter].trim().startsWith("Doğru:"));
    if (markedCorrect.length !== 1 || markedCorrect[0] !== values.correct_option) {
      throw new Error("Yalnızca doğru cevap seçeneğinin açıklaması 'Doğru:' ile başlamalı ve cevap anahtarıyla eşleşmelidir.");
    }

    values.body = String(values.body).trim();
    values.explanation = String(values.explanation).trim();
    values.learning_objective = String(values.learning_objective).trim();
    values.source_title = String(values.source_title).trim();
    values.source_url = String(values.source_url).trim();
    values.option_explanations = optionExplanations;
    values.source_verified = formData.get("source_verified") === "on";
    values.needs_review = formData.get("needs_review") === "on";
    values.published = formData.get("published") === "on";

    if (values.published && (!values.source_verified || values.needs_review)) {
      throw new Error("Yayın için kaynak doğrulanmış olmalı ve editoryal inceleme tamamlanmış olmalıdır.");
    }

    // Store an audit timestamp only when the administrator explicitly marks
    // the source as verified and the review flag as complete.
    values.reviewed_at = values.source_verified && !values.needs_review
      ? new Date().toISOString()
      : null;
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
