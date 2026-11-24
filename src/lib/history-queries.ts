import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";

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
};
export type HistoryConcept = {
  id: string; term: string; slug: string; definition: string;
  context_note: string; alternate_terms: string[]; sources: HistorySource[];
  period?: HistoryPeriod | null;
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

function cached<T extends (...args: any[]) => Promise<any>>(key: string, fn: T): T {
  return unstable_cache(fn, [key], { revalidate: 300, tags: ["history-content"] }) as T;
}
const approved = (query: any) => query.eq("published", true).eq("source_verified", true).eq("needs_review", false);

async function overview() {
  const db = client();
  const tables = ["history_periods", "history_topics", "history_concepts", "history_events", "history_maps"] as const;
  const results = await Promise.all(tables.map((table) => approved(db.from(table).select("id", { count: "exact", head: true }))));
  results.forEach((item, index) => { if (item.error) console.error("History count failed (" + tables[index] + "):", item.error.message); });
  return {
    periodCount: results[0].count ?? 0,
    topicCount: results[1].count ?? 0,
    conceptCount: results[2].count ?? 0,
    eventCount: results[3].count ?? 0,
    mapCount: results[4].count ?? 0
  };
}

async function periods(): Promise<HistoryPeriod[]> {
  const { data, error } = await approved(client().from("history_periods")
    .select("id, slug, title, summary, start_year, end_year, sort_order"))
    .order("sort_order", { ascending: true });
  if (error) { console.error("History periods failed:", error.message); return []; }
  return (data ?? []) as HistoryPeriod[];
}

async function topics(): Promise<HistoryTopic[]> {
  const db = client();
  const [{ data, error }, { data: periodRows, error: periodError }] = await Promise.all([
    approved(db.from("history_topics").select("id, period_id, parent_topic_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources")).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) { console.error("History topics failed:", error.message); return []; }
  if (periodError) console.error("History topic periods failed:", periodError.message);
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as HistoryTopic[]).map((topic) => ({ ...topic, period: byId.get(topic.period_id) ?? null }));
}

async function topic(slug: string): Promise<HistoryTopic | null> {
  const db = client();
  const { data, error } = await approved(db.from("history_topics")
    .select("id, period_id, parent_topic_id, title, slug, summary, lesson_content, exam_notes, sort_order, sources"))
    .eq("slug", slug).maybeSingle();
  if (error || !data) { if (error) console.error("History topic detail failed:", error.message); return null; }
  const { data: period } = await approved(db.from("history_periods")
    .select("id, slug, title, summary, start_year, end_year, sort_order"))
    .eq("id", data.period_id).maybeSingle();
  return { ...(data as HistoryTopic), period: (period as HistoryPeriod | null) ?? null };
}

async function concepts(): Promise<HistoryConcept[]> {
  const db = client();
  const [{ data, error }, { data: periodRows }] = await Promise.all([
    approved(db.from("history_concepts").select("id, term, slug, definition, context_note, alternate_terms, sources, period_id")).order("term"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) { console.error("History concepts failed:", error.message); return []; }
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as (HistoryConcept & { period_id?: string | null })[]).map((item) => ({
    ...item, period: item.period_id ? byId.get(item.period_id) ?? null : null
  }));
}

async function events(): Promise<HistoryEvent[]> {
  const db = client();
  const [{ data, error }, { data: periodRows }] = await Promise.all([
    approved(db.from("history_events").select("id, title, slug, date_label, event_year, summary, sort_order, sources, period_id"))
      .order("event_year", { ascending: true, nullsFirst: false }).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) { console.error("History events failed:", error.message); return []; }
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as (HistoryEvent & { period_id?: string | null })[]).map((item) => ({
    ...item, period: item.period_id ? byId.get(item.period_id) ?? null : null
  }));
}

async function maps(): Promise<HistoryMap[]> {
  const db = client();
  const [{ data, error }, { data: periodRows }] = await Promise.all([
    approved(db.from("history_maps").select("id, title, slug, summary, image_url, image_alt, caption, sort_order, sources, period_id")).order("sort_order"),
    approved(db.from("history_periods").select("id, slug, title, summary, start_year, end_year, sort_order"))
  ]);
  if (error) { console.error("History maps failed:", error.message); return []; }
  const byId = new Map<string, HistoryPeriod>(((periodRows ?? []) as HistoryPeriod[]).map((period) => [period.id, period]));
  return ((data ?? []) as (HistoryMap & { period_id?: string | null })[]).map((item) => ({
    ...item, period: item.period_id ? byId.get(item.period_id) ?? null : null
  }));
}

export const getHistoryOverview = cached("history-overview", overview);
export const getHistoryPeriods = cached("history-periods", periods);
export const getHistoryTopics = cached("history-topics", topics);
export const getHistoryTopic = cached("history-topic", topic);
export const getHistoryConcepts = cached("history-concepts", concepts);
export const getHistoryEvents = cached("history-events", events);
export const getHistoryMaps = cached("history-maps", maps);
