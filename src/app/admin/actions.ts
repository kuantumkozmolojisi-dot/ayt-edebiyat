"use server";

import { revalidatePath, revalidateTag } from "next/cache";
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
      throw new Error("Yayın için kaynak doğrulanmış olmalı ve inceleme bayrağı kapalı olmalıdır.");
    }
  }

  return values;
}

export async function createResource(resource: Resource, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  const supabase = createSupabaseServerClient();
  const values = getValues(resource, formData);

  // New questions must never be published from the creation form.
  // They enter the editorial queue as drafts and can only be published
  // through publishQuestionAfterReview after the full quality gate passes.
  if (resource === "questions") {
    values.published = false;
    values.source_verified = false;
    values.needs_review = true;
    values.reviewed_at = null;
  }

  if (resource !== "questions" && !values.slug) {
    values.slug = slugify(String(values.title || values.name || "kayit"));
  }

  const { error } = await supabase.from(resource).insert(values);
  if (error) throw new Error(error.message);

  revalidatePath(resource === "questions" ? "/admin/sorular" : `/admin/${resource}`);
}

export async function updateResource(resource: Resource, id: string, formData: FormData) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const supabase = createSupabaseServerClient();
  const values = getValues(resource, formData);

  // Any substantive edit invalidates the previous editorial approval.
  // The question returns to draft/review and must pass the publication gate again.
  if (resource === "questions") {
    values.published = false;
    values.source_verified = false;
    values.needs_review = true;
    values.reviewed_at = null;
  }

  const { error } = await supabase.from(resource).update(values).eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(resource === "questions" ? "/admin/sorular" : `/admin/${resource}`);
}

export async function deleteResource(resource: Resource, id: string) {
  await requireAdmin();
  assertResource(resource);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const supabase = createSupabaseServerClient();

  const { error } = await supabase.from(resource).delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(resource === "questions" ? "/admin/sorular" : `/admin/${resource}`);
}


const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function publishQuestionAfterReview(questionId: string) {
  await requireAdmin();
  if (!uuidPattern.test(questionId)) throw new Error("Geçersiz soru kimliği.");

  const supabase = createSupabaseServerClient();
  const [{ data: question, error: questionError }, { data: answerKeys, error: keyError }] = await Promise.all([
    supabase.from("questions")
      .select("id, body, option_a, option_b, option_c, option_d, option_e, difficulty, source_title, source_url, question_type, learning_objective")
      .eq("id", questionId)
      .maybeSingle(),
    supabase.rpc("admin_question_answer_keys")
  ]);

  if (questionError || !question) throw new Error("Soru bulunamadı veya yönetici erişimi yok.");
  if (keyError) throw new Error("Cevap anahtarı güvenli yönetici kanalından alınamadı.");
  const answer = (answerKeys ?? []).find((row: any) => row.id === questionId);
  if (!answer) throw new Error("Cevap anahtarı yüklenemedi. Son 50 soru dışındaki kayıtlar bu ekrandan yayımlanamaz.");

  const options = [
    question.option_a, question.option_b, question.option_c, question.option_d, question.option_e
  ].map((value: unknown) => String(value ?? "").trim());
  const normalized = options.map((value: string) => value.toLocaleLowerCase("tr-TR").replace(/\s+/g, " "));
  if (!String(question.body ?? "").trim() || options.some((value: string) => !value) || new Set(normalized).size !== 5) {
    throw new Error("Yayın engellendi: soru kökü ve birbirinden farklı beş dolu seçenek zorunludur.");
  }

  const correctOption = String(answer.correct_option ?? "").trim();
  if (!optionLetters.includes(correctOption)) throw new Error("Yayın engellendi: cevap anahtarı A–E aralığında değil.");
  if (!difficulties.has(String(question.difficulty ?? ""))) throw new Error("Yayın engellendi: zorluk seviyesi eksik.");
  if (!questionTypes.has(String(question.question_type ?? ""))) throw new Error("Yayın engellendi: beceri türü eksik.");
  if (!String(question.learning_objective ?? "").trim()) throw new Error("Yayın engellendi: ölçülen kazanım eksik.");
  if (!String(answer.explanation ?? "").trim()) throw new Error("Yayın engellendi: genel çözüm eksik.");
  if (!String(question.source_title ?? "").trim() || !/^https:\/\//i.test(String(question.source_url ?? ""))) {
    throw new Error("Yayın engellendi: doğrulanabilir HTTPS kaynak başlığı ve bağlantısı zorunludur.");
  }

  const optionExplanations = answer.option_explanations as Record<string, unknown> | null;
  if (!optionExplanations || optionLetters.some((letter) =>
    typeof optionExplanations[letter] !== "string" || !String(optionExplanations[letter]).trim()
  )) {
    throw new Error("Yayın engellendi: A–E seçeneklerinin her biri için açıklama bulunmalı.");
  }
  const markedCorrect = optionLetters.filter((letter) =>
    String(optionExplanations[letter]).trim().startsWith("Doğru:")
  );
  if (markedCorrect.length !== 1 || markedCorrect[0] !== correctOption) {
    throw new Error("Yayın engellendi: tek doğru seçenek açıklaması cevap anahtarıyla uyuşmuyor.");
  }

  // Clicking this action is the administrator's explicit editorial-review attestation.
  const { data, error } = await supabase.from("questions").update({
    source_verified: true,
    needs_review: false,
    reviewed_at: new Date().toISOString(),
    published: true
  }).eq("id", questionId).select("id").maybeSingle();

  if (error || !data) throw new Error("Veritabanı yayın kapısı soruyu kabul etmedi: " + (error?.message ?? "Kayıt güncellenemedi."));
  revalidatePath("/admin/sorular");
  revalidatePath("/testler");
  revalidateTag("public-content");
}

export async function unpublishQuestion(questionId: string) {
  await requireAdmin();
  if (!uuidPattern.test(questionId)) throw new Error("Geçersiz soru kimliği.");
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from("questions").update({ published: false })
    .eq("id", questionId).select("id").maybeSingle();
  if (error || !data) throw new Error("Soru yayından kaldırılamadı: " + (error?.message ?? "Kayıt bulunamadı."));
  revalidatePath("/admin/sorular");
  revalidatePath("/testler");
  revalidateTag("public-content");
}

export async function setQuizPublication(quizId: string, published: boolean) {
  await requireAdmin();
  if (!uuidPattern.test(quizId) || typeof published !== "boolean") throw new Error("Geçersiz test işlemi.");

  const supabase = createSupabaseServerClient();
  if (published) {
    const { data: links, error: linksError } = await supabase.from("quiz_questions")
      .select("question_id").eq("quiz_id", quizId).limit(101);
    if (linksError) throw new Error("Testin soru bağlantıları okunamadı: " + linksError.message);
    const ids = (links ?? []).map((item: any) => item.question_id);
    if (ids.length < 1 || ids.length > 100) throw new Error("Yayın için testte 1–100 arasında soru bulunmalı.");
    if (new Set(ids).size !== ids.length) throw new Error("Testte aynı soru birden fazla kez atanmış; önce tekrarları düzelt.");

    const { data: questions, error: questionsError } = await supabase.from("questions")
      .select("id, published, source_verified, needs_review, reviewed_at, source_title, source_url")
      .in("id", ids);
    if (questionsError) throw new Error("Test sorularının yayın durumları denetlenemedi: " + questionsError.message);
    if ((questions ?? []).length !== ids.length) throw new Error("Testteki bazı sorular bulunamadı veya erişilemiyor.");

    const notReady = (questions ?? []).filter((question: any) =>
      question.published !== true ||
      question.source_verified !== true ||
      question.needs_review !== false ||
      !question.reviewed_at ||
      !String(question.source_title ?? "").trim() ||
      !/^https:\/\//i.test(String(question.source_url ?? ""))
    );
    if (notReady.length) {
      throw new Error(`Yayın engellendi: ${notReady.length} soru kaynak doğrulaması, editoryal inceleme veya yayın koşullarını karşılamıyor.`);
    }
  }

  const { data, error } = await supabase.from("quizzes").update({ published })
    .eq("id", quizId).select("id").maybeSingle();
  if (error || !data) throw new Error("Test yayın durumu güncellenemedi: " + (error?.message ?? "Kayıt bulunamadı."));
  revalidatePath("/admin/testler");
  revalidatePath("/testler");
  revalidatePath("/tyt-biyoloji/testler");
  revalidateTag("public-content");
}
