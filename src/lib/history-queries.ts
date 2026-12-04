import { createClient } from "@supabase/supabase-js";
import { HISTORY_PREVIEW_LESSONS, HISTORY_PREVIEW_PERIODS } from "@/lib/history-preview-lessons";
import { HISTORY_PREVIEW_CONCEPTS } from "@/lib/history-preview-concepts";

const IS_HISTORY_PREVIEW = process.env.VERCEL_ENV === "preview";

function client() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
  );
}

export type HistorySource = { title: string; url: string; kind?: string };
export type HistoryPeriod = {
  id: string; slug: string; title: string; summary: string;
  start_year: number | null; end_year: number | null; sort_order: number;
};
export type HistoryTopic = {
  id: string; period_id: string; parent_topic_id: string | null;
  title: string; slug: string; summary: string; lesson_content: string;
  exam_notes: string; sort_order: number; sources: HistorySource[];
  period?: HistoryPeriod | null;
  is_preview_draft?: boolean;
};
export type HistoryConcept = {
  id: string; term: string; slug: string; definition: string;
  context_note: string; alternate_terms: string[]; sources: HistorySource[];
  period?: HistoryPeriod | null;
  category?: string;
  exam_levels?: string[];
  related_topic_slugs?: string[];
  is_preview_draft?: boolean;
};
export type HistoryEvent = {
  id: string; title: string; slug: string; date_label: string;
  event_year: number | null; summary: string; sort_order: number;
  sources: HistorySource[]; period?: HistoryPeriod | null;
};
export type HistoryMap = {
  id: string; title: string; slug: string; summary: string;
  image_url: string | null; image_alt: string; caption: string;
  sort_order: number; sources: HistorySource[]; period?: HistoryPeriod | null;
};

// Only content approved by the source-verification and editorial-review gates is public.
// Do not broaden this filter to make draft lessons appear as published content.
const approved = (query: any) => query
  .eq("published", true)
  .eq("source_verified", true)
  .eq("needs_review", false);

async function overview() {
  const db = client();
  const tables = ["history_periods", "history_topics", "history_concepts", "history_events", "history_maps"] as const;
  const results = await Promise.all(tables.map((table) =>
    approved(db.from(table).select("id", { count: "exact", head: true }))
  ));
  results.forEach((item, index) => {
    if (item.error) throw new Error("History count failed (" + tables[index] + "): " + item.error.message);
  });
  const conceptCount = IS_HISTORY_PREVIEW
    ? (await concepts()).length
    : results[2].count ?? 0;
  return {
    periodCount: IS_HISTORY_PREVIEW ? Math.max(results[0].count ?? 0, HISTORY_PREVIEW_PERIODS.length) : results[0].count ?? 0,
    topicCount: IS_HISTORY_PREVIEW ? Math.max(results[1].count ?? 0, HISTORY_PREVIEW_LESSONS.length) : results[1].count ?? 0,
    conceptCount,
    eventCount: results[3].count ?? 0,
    mapCount: results[4].count ?? 0
  };
}

function mergePreviewPeriods(rows: HistoryPeriod[]): HistoryPeriod[] {
  if (!IS_HISTORY_PREVIEW) return rows;
  const bySlug = new Map(rows.map((period) => [period.slug, period]));
  const previewRows = HISTORY_PREVIEW_PERIODS.map((item): HistoryPeriod => bySlug.get(item.slug) ?? ({
    id: "preview-period:" + item.slug,
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    start_year: null,
    end_year: null,
    sort_order: item.sort_order
  }));
  const previewSlugs = new Set(HISTORY_PREVIEW_PERIODS.map((item) => item.slug));
  return [...previewRows, ...rows.filter((period) => !previewSlugs.has(period.slug))]
    .sort((a, b) => a.sort_order - b.sort_order);
}

async function periods(): Promise<HistoryPeriod[]> {
  const { data, error } = await approved(client().from("history_periods")
    .select("id, slug, title, summary, start_year, end_year, sort_order"))
    .order("sort_order", { ascending: true });
  if (error) throw new Error("History periods query failed: " + error.message);
  return mergePreviewPeriods((data ?? []) as HistoryPeriod[]);
}

async function topics(): Promise<HistoryTopic[]> {
  const db = client();
  const [{ data, error }, { data: periodRows, error: periodError }] = await Promise.all([
    approved(db.from("history_topics").select("id, period_id, parent_topic_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources")).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) throw new Error("History topics query failed: " + error.message);
  if (periodError) throw new Error("History topic periods query failed: " + periodError.message);

  const databasePeriods = (periodRows ?? []) as HistoryPeriod[];
  const byId = new Map<string, HistoryPeriod>(databasePeriods.map((period) => [period.id, period]));
  const databaseTopics = ((data ?? []) as HistoryTopic[]).map((topic) => ({
    ...topic, period: byId.get(topic.period_id) ?? null
  }));
  if (!IS_HISTORY_PREVIEW) return databaseTopics;

  const mergedPeriods = mergePreviewPeriods(databasePeriods);
  const periodBySlug = new Map(mergedPeriods.map((period) => [period.slug, period]));
  const approvedBySlug = new Map(databaseTopics.map((topic) => [topic.slug, topic]));
  const previewSlugs = new Set<string>(HISTORY_PREVIEW_LESSONS.map((lesson) => lesson.slug));
  const previewTopics = HISTORY_PREVIEW_LESSONS.map((lesson): HistoryTopic => {
    const period = periodBySlug.get(lesson.period_slug)!;
    const approvedTopic = approvedBySlug.get(lesson.slug);
    return {
      id: approvedTopic?.id ?? "preview-topic:" + lesson.slug,
      period_id: period.id,
      parent_topic_id: approvedTopic?.parent_topic_id ?? null,
      title: lesson.title,
      slug: lesson.slug,
      summary: lesson.summary,
      lesson_content: lesson.lesson_content,
      exam_notes: lesson.exam_notes,
      sort_order: lesson.sort_order,
      sources: [...lesson.sources],
      period,
      is_preview_draft: true
    };
  });
  const additionalApprovedTopics = databaseTopics.filter((topic) => !previewSlugs.has(topic.slug));
  return [...previewTopics, ...additionalApprovedTopics]
    .sort((a, b) => (a.period?.sort_order ?? 0) - (b.period?.sort_order ?? 0) || a.sort_order - b.sort_order);
}

async function topic(slug: string): Promise<HistoryTopic | null> {
  if (IS_HISTORY_PREVIEW && HISTORY_PREVIEW_LESSONS.some((lesson) => lesson.slug === slug)) {
    const previewTopics = await topics();
    return previewTopics.find((item) => item.slug === slug) ?? null;
  }

  const db = client();
  const { data, error } = await approved(db.from("history_topics")
    .select("id, period_id, parent_topic_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources"))
    .eq("slug", slug).maybeSingle();
  if (error) throw new Error("History topic detail query failed: " + error.message);
  if (!data) return null;

  const { data: period, error: periodError } = await approved(db.from("history_periods")
    .select("id, slug, title, summary, start_year, end_year, sort_order"))
    .eq("id", data.period_id).maybeSingle();
  if (periodError) throw new Error("History topic period query failed: " + periodError.message);
  if (!period) return null;
  return { ...(data as HistoryTopic), period: period as HistoryPeriod };
}

async function concepts(): Promise<HistoryConcept[]> {
  const db = client();
  const [{ data, error }, { data: periodRows, error: periodError }] = await Promise.all([
    approved(db.from("history_concepts").select("id, term, slug, definition, context_note, alternate_terms, sources, period_id")).order("term"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) throw new Error("History concepts query failed: " + error.message);
  if (periodError) throw new Error("History concept periods query failed: " + periodError.message);

  const databasePeriods = (periodRows ?? []) as HistoryPeriod[];
  const byId = new Map<string, HistoryPeriod>(databasePeriods.map((period) => [period.id, period]));
  const databaseConcepts = ((data ?? []) as (HistoryConcept & { period_id?: string | null })[]).map((item) => ({
    ...item,
    period: item.period_id ? byId.get(item.period_id) ?? null : null,
    alternate_terms: item.alternate_terms ?? [],
    sources: item.sources ?? []
  }));
  if (!IS_HISTORY_PREVIEW) return databaseConcepts;

  // Keep every source-approved production record; only add preview-local concepts whose slug is new.
  const approvedBySlug = new Map(databaseConcepts.map((item) => [item.slug, item]));
  const mergedPeriods = mergePreviewPeriods(databasePeriods);
  const periodBySlug = new Map(mergedPeriods.map((period) => [period.slug, period]));
  const previewConcepts = HISTORY_PREVIEW_CONCEPTS
    .filter((item) => !approvedBySlug.has(item.slug))
    .map((item): HistoryConcept => ({
      id: "preview-concept:" + item.slug,
      term: item.term,
      slug: item.slug,
      definition: item.definition,
      context_note: item.context_note,
      alternate_terms: [...item.alternate_terms],
      sources: item.sources.map((source) => ({ ...source })),
      period: item.period_slug ? periodBySlug.get(item.period_slug) ?? null : null,
      category: item.category,
      exam_levels: [...item.exam_levels],
      related_topic_slugs: [...item.related_topic_slugs],
      is_preview_draft: true
    }));

  return [...databaseConcepts, ...previewConcepts]
    .sort((a, b) => a.term.localeCompare(b.term, "tr"));
}

async function events(): Promise<HistoryEvent[]> {
  const db = client();
  const [{ data, error }, { data: periodRows, error: periodError }] = await Promise.all([
    approved(db.from("history_events").select("id, title, slug, date_label, event_year, summary, sort_order, sources, period_id"))
      .order("event_year", { ascending: true, nullsFirst: false }).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) throw new Error("History events query failed: " + error.message);
  if (periodError) throw new Error("History event periods query failed: " + periodError.message);
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as (HistoryEvent & { period_id?: string | null })[]).map((item) => ({
    ...item, period: item.period_id ? byId.get(item.period_id) ?? null : null
  }));
}

async function maps(): Promise<HistoryMap[]> {
  const db = client();
  const [{ data, error }, { data: periodRows, error: periodError }] = await Promise.all([
    approved(db.from("history_maps").select("id, title, slug, summary, image_url, image_alt, caption, sort_order, sources, period_id")).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) throw new Error("History maps query failed: " + error.message);
  if (periodError) throw new Error("History map periods query failed: " + periodError.message);
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as (HistoryMap & { period_id?: string | null })[]).map((item) => ({
    ...item, period: item.period_id ? byId.get(item.period_id) ?? null : null
  }));
}

// Konuları önce dönem sırasına, sonra dönem içindeki sıraya göre dizer.
export function sortHistoryTopics(rows: HistoryTopic[]): HistoryTopic[] {
  return rows
    .filter((row) => row.period)
    .sort((a, b) => (a.period!.sort_order - b.period!.sort_order) || (a.sort_order - b.sort_order));
}

// Do not cache empty results for five minutes: the archive is edited in Supabase.
// A database failure must not masquerade as a missing article (404) or empty archive.
export const getHistoryOverview = overview;
export const getHistoryPeriods = periods;
export const getHistoryTopics = topics;
export const getHistoryTopic = topic;
export const getHistoryConcepts = concepts;
export const getHistoryEvents = events;
export const getHistoryMaps = maps;
