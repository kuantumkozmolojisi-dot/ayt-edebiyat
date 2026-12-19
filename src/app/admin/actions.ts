"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { appwriteAdminFetch, appwritePath } from "@/lib/appwrite/admin";
import { APPWRITE_DATABASE_ID } from "@/lib/appwrite/schema";
import { ID } from "appwrite";

type Resource = "topics" | "authors" | "works" | "questions";

const questionTypes = new Set(["bilgi", "kavram", "yazar_eser", "metin_yorumlama", "siir_cozumleme", "karsilastirma", "cikarim"]);
const difficulties = new Set(["easy", "medium", "hard"]);
const optionLetters = ["A", "B", "C", "D", "E"];

const resourceFields: Record<Resource, string[]> = {
  topics: ["title", "slug", "summary", "detail", "exam_note"],
  authors: ["name", "slug", "bio", "birth_year", "death_year"],
  works: ["title", "slug", "summary", "genre", "publish_year"],
  questions: ["body", "option_a", "option_b", "option_c", "option_d", "option_e", "correct_option", "explanation", "option_explanations", "source_title", "source_url", "difficulty", "question_type", "learning_objective", "source_verified", "needs_review", "published"],
};

function assertResource(value: string): asserts value is Resource {
  if (!Object.prototype.hasOwnProperty.call(resourceFields, value)) throw new Error("Geçersiz içerik türü.");
}

function slugify(value: string) {
  return value.toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function getValues(resource: Resource, formData: FormData) {
  const allowed = new Set(resourceFields[resource]);
  const values = Object.fromEntries(
    Array.from(formData.entries()).filter(([key, value]) => allowed.has(key) && typeof value === "string")
  ) as Record<string, any>;

  if (resource === "questions") {
    values.correct_option = String(values.correct_option ?? "").trim().toUpperCase();
    if (!optionLetters.includes(values.correct_option)) throw new Error("Doğru cevap A, B, C, D veya E olmalıdır.");
    const options = optionLetters.map((letter) => String(values["option_" + letter.toLowerCase()] ?? "").trim());
    if (!String(values.body ?? "").trim() || options.some((option) => !option)) throw new Error("Soru metni ve beş seçenek zorunludur.");
    if (new Set(options.map((item) => item.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "))).size !== 5) {
      throw new Error("Beş seçenek birbirinden farklı olmalıdır.");
    }
    if (!difficulties.has(String(values.difficulty ?? ""))) throw new Error("Zorluk easy, medium veya hard olmalıdır.");
    if (!questionTypes.has(String(values.question_type ?? ""))) throw new Error("Geçerli bir soru beceri türü seçilmelidir.");
    if (!String(values.learning_objective ?? "").trim()) throw new Error("Ölçülen kazanım boş bırakılamaz.");
    if (!String(values.explanation ?? "").trim()) throw new Error("Genel çözüm boş bırakılamaz.");
    if (!String(values.source_title ?? "").trim() || !/^https:\/\//i.test(String(values.source_url ?? ""))) {
      throw new Error("Kaynak başlığı ve HTTPS kaynak bağlantısı zorunludur.");
    }
    let explanations: Record<string, string>;
    try { explanations = JSON.parse(String(values.option_explanations ?? "")); }
    catch { throw new Error("Seçenek açıklamaları geçerli JSON biçiminde olmalıdır."); }
    if (!explanations || typeof explanations !== "object" || Array.isArray(explanations) ||
        optionLetters.some((letter) => typeof explanations[letter] !== "string" || !explanations[letter].trim())) {
      throw new Error("A–E seçeneklerinin her biri için açıklama zorunludur.");
    }
    const correctMarked = optionLetters.filter((letter) => explanations[letter].trim().startsWith("Doğru:"));
    if (correctMarked.length !== 1 || correctMarked[0] !== values.correct_option) {
      throw new Error("Yalnızca doğru seçenek açıklaması 'Doğru:' ile başlamalıdır.");
    }
    values.option_explanations = explanations;
    values.source_verified = formData.get("source_verified") === "on";
    values.needs_review = formData.get("needs_review") === "on";
    values.published = formData.get("published") === "on";
    if (values.published && (!values.source_verified || values.needs_review)) {
      throw new Error("Yayın için kaynak doğrulanmış ve inceleme tamamlanmış olmalıdır.");
    }
  }
  return values;
}

function toAppwriteData(resource: Resource, values: Record<string, any>) {
  if (resource === "topics") {
    return {
      subject_id: "ayt-edebiyat",
      title: String(values.title ?? "").trim(),
      slug: String(values.slug ?? "").trim(),
      summary: String(values.summary ?? ""),
      content: [String(values.detail ?? ""), values.exam_note ? "\n\n## AYT sınav notları\n" + values.exam_note : ""].join(""),
      parent_id: null,
      sort_order: 500,
      published: false,
    };
  }
  if (resource === "authors") {
    return {
      name: String(values.name ?? "").trim(),
      slug: String(values.slug ?? "").trim(),
      biography: String(values.bio ?? ""),
      period: null,
      published: false,
    };
  }
  if (resource === "works") {
    return {
      title: String(values.title ?? "").trim(),
      author_id: null,
      genre: String(values.genre ?? ""),
      period: null,
      summary: String(values.summary ?? ""),
      published: false,
    };
  }
  return {
    subject_id: "ayt-edebiyat",
    topic_id: null,
    body: String(values.body ?? "").trim(),
    option_a: String(values.option_a ?? "").trim(),
    option_b: String(values.option_b ?? "").trim(),
    option_c: String(values.option_c ?? "").trim(),
    option_d: String(values.option_d ?? "").trim(),
    option_e: String(values.option_e ?? "").trim(),
    correct_option: values.correct_option,
    explanation: String(values.explanation ?? "").trim(),
    option_explanations: JSON.stringify(values.option_explanations ?? {}),
    difficulty: values.difficulty,
    question_type: values.question_type,
    learning_objective: String(values.learning_objective ?? "").trim(),
    source_title: String(values.source_title ?? "").trim(),
    source_url: String(values.source_url ?? "").trim(),
    source_verified: Boolean(values.source_verified),
    needs_review: Boolean(values.needs_review),
    published: Boolean(values.published),
  };
}

function tableFor(resource: Resource) { return resource; }

export async function createResource(resource: Resource, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  const values = getValues(resource, formData);
  const slug = String(values.slug ?? "").trim() || slugify(String(values.title || values.name || "kayit"));
  const rowId = resource === "questions" ? ID.unique() : slug.slice(0, 36);
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(rowId)) throw new Error("Kayıt kimliği 1–36 güvenli karakter arasında olmalıdır.");
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/${tableFor(resource)}/rows`, {
    method: "POST",
    body: JSON.stringify({ rowId, data: toAppwriteData(resource, values), permissions: ['read("any")'] }),
  });
  revalidatePath(`/admin/${resource}`);
  revalidatePath("/");
}

export async function updateResource(resource: Resource, id: string, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const values = getValues(resource, formData);
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/${tableFor(resource)}/rows/${appwritePath(id)}`, {
    method: "PATCH",
    body: JSON.stringify({ data: toAppwriteData(resource, values) }),
  });
  revalidatePath(`/admin/${resource}`);
  revalidatePath("/");
}

export async function deleteResource(resource: Resource, id: string) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/${tableFor(resource)}/rows/${appwritePath(id)}`, { method: "DELETE" });
  revalidatePath(`/admin/${resource}`);
  revalidatePath("/");
}
