"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type HistoryResource =
  | "history_periods"
  | "history_topics"
  | "history_concepts"
  | "history_events"
  | "history_maps";

const allowedFields: Record<HistoryResource, string[]> = {
  history_periods: ["title", "slug", "summary", "start_year", "end_year", "sort_order", "sources", "source_verified", "needs_review", "published"],
  history_topics: ["period_id", "parent_topic_id", "title", "slug", "summary", "lesson_content", "exam_notes", "sort_order", "sources", "source_verified", "needs_review", "published"],
  history_concepts: ["period_id", "topic_id", "term", "slug", "definition", "context_note", "alternate_terms", "sort_order", "sources", "source_verified", "needs_review", "published"],
  history_events: ["period_id", "topic_id", "title", "slug", "date_label", "event_year", "summary", "sort_order", "sources", "source_verified", "needs_review", "published"],
  history_maps: ["period_id", "topic_id", "title", "slug", "summary", "image_url", "image_alt", "caption", "sort_order", "sources", "source_verified", "needs_review", "published"]
};

function asText(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim() : "";
}

function slugify(value: string) {
  return value.toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g").replace(/ü/g, "u").replace(/ş/g, "s")
    .replace(/ı/g, "i").replace(/ö/g, "o").replace(/ç/g, "c")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function parseSources(raw: string) {
  if (!raw) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error("Kaynaklar JSON biçiminde olmalı. Örnek: [{\"title\":\"OGM Materyal\",\"url\":\"https://...\"}]");
  }
  if (!Array.isArray(parsed)) throw new Error("Kaynaklar bir JSON listesi olmalıdır.");
  return parsed.map((item, index) => {
    if (!item || typeof item !== "object" || typeof item.title !== "string" || !item.title.trim()
      || typeof item.url !== "string" || !/^https:\/\//i.test(item.url)) {
      throw new Error((index + 1) + ". kaynakta başlık ve HTTPS bağlantısı bulunmalıdır.");
    }
    return {
      title: item.title.trim(),
      url: item.url.trim(),
      ...(typeof item.kind === "string" && item.kind.trim() ? { kind: item.kind.trim() } : {})
    };
  });
}

function buildValues(resource: HistoryResource, formData: FormData) {
  const names = allowedFields[resource];
  const values: Record<string, unknown> = {};

  for (const name of names) {
    if (["source_verified", "needs_review", "published"].includes(name)) {
      values[name] = formData.get(name) === "on";
    } else if (name === "sources") {
      values.sources = parseSources(asText(formData.get(name)));
    } else if (name === "alternate_terms") {
      values.alternate_terms = asText(formData.get(name)).split(/[\n,;]/).map((item) => item.trim()).filter(Boolean);
    } else if (["start_year", "end_year", "event_year", "sort_order"].includes(name)) {
      const raw = asText(formData.get(name));
      values[name] = raw ? Number(raw) : name === "sort_order" ? 0 : null;
      if (raw && !Number.isInteger(Number(raw))) throw new Error(name + " tam sayı olmalıdır.");
    } else {
      values[name] = asText(formData.get(name)) || null;
    }
  }

  const title = String(values.title ?? values.term ?? "").trim();
  if (!title) throw new Error("Başlık boş bırakılamaz.");
  values.slug = String(values.slug ?? "").trim() || slugify(title);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(values.slug))) {
    throw new Error("Slug yalnızca küçük İngilizce harf, rakam ve tire içermelidir.");
  }

  if (resource === "history_topics" && !values.period_id) {
    throw new Error("Konu bir dönem/üniteye bağlanmalıdır.");
  }
  if (resource === "history_events" && !values.date_label) {
    throw new Error("Olayın tarih etiketi zorunludur.");
  }
  if (resource === "history_periods") {
    const start = values.start_year as number | null;
    const end = values.end_year as number | null;
    if (start !== null && end !== null && start > end) throw new Error("Başlangıç yılı bitiş yılından sonra olamaz.");
  }
  if (resource === "history_events" && values.event_year === 0) {
    throw new Error("Tarih sıralamasında yıl sıfır kullanılamaz; belirsiz tarih için bu alanı boş bırakın.");
  }

  const sources = values.sources as { title: string; url: string }[];
  const sourceVerified = values.source_verified === true;
  const needsReview = values.needs_review !== false;
  const published = values.published === true;
  if (published && (!sourceVerified || needsReview || sources.length === 0)) {
    throw new Error("Yayın için kaynak doğrulanmalı, kaynak listesi dolu olmalı ve inceleme bayrağı kapatılmalıdır.");
  }
  if (sourceVerified && sources.length === 0) {
    throw new Error("Kaynak doğrulandı işaretlemek için en az bir kaynak ekleyin.");
  }
  if (resource === "history_maps") {
    const imageUrl = String(values.image_url ?? "");
    const imageAlt = String(values.image_alt ?? "");
    if (imageUrl && (!/^https:\/\//i.test(imageUrl) || !imageAlt)) {
      throw new Error("Harita görseli HTTPS bağlantılı olmalı ve alternatif metin içermelidir.");
    }
    if (published && (!imageUrl || !imageAlt)) throw new Error("Harita yayımlamak için görsel ve alternatif metin zorunludur.");
  }

  if (resource === "history_concepts") delete values.event_year;
  return values;
}

function revalidateHistory() {
  revalidateTag("history-content");
  ["/tarih", "/tarih/konular", "/tarih/kavramlar", "/tarih/kronoloji", "/tarih/haritalar", "/admin/tarih"].forEach((path) => revalidatePath(path));
  revalidatePath("/tarih/konular/[slug]", "page");
}

export async function createHistoryRecord(resource: HistoryResource, formData: FormData) {
  await requireAdmin();
  if (!Object.prototype.hasOwnProperty.call(allowedFields, resource)) throw new Error("Geçersiz Tarih içerik türü.");
  const values = buildValues(resource, formData);
  const { error } = await createSupabaseServerClient().from(resource).insert(values);
  if (error) throw new Error("Tarih kaydı oluşturulamadı: " + error.message);
  revalidateHistory();
}

export async function updateHistoryRecord(resource: HistoryResource, id: string, formData: FormData) {
  await requireAdmin();
  if (!Object.prototype.hasOwnProperty.call(allowedFields, resource)) throw new Error("Geçersiz Tarih içerik türü.");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const values = buildValues(resource, formData);
  const { error } = await createSupabaseServerClient().from(resource).update(values).eq("id", id);
  if (error) throw new Error("Tarih kaydı güncellenemedi: " + error.message);
  revalidateHistory();
}

export async function deleteHistoryRecord(resource: HistoryResource, id: string) {
  await requireAdmin();
  if (!Object.prototype.hasOwnProperty.call(allowedFields, resource)) throw new Error("Geçersiz Tarih içerik türü.");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Geçersiz kayıt kimliği.");
  const { error } = await createSupabaseServerClient().from(resource).delete().eq("id", id);
  if (error) throw new Error("Tarih kaydı silinemedi: " + error.message);
  revalidateHistory();
}
