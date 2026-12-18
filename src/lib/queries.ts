import { unstable_cache } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { glossaryAdditions } from "@/lib/glossary-additions";

// Published study content is public and changes infrequently. Cache it on the
// server so every visitor does not repeat the same Supabase round trips.
function createPublicSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } }
  );
}

function cachePublicQuery<Args extends unknown[], Result>(
  key: string,
  query: (...args: Args) => Promise<Result>
) {
  return unstable_cache(query, [key], { revalidate: 300, tags: ["public-content"] });
}

async function query_getHomeData() {
  const supabase = createPublicSupabaseClient();

  const [{ count: topicCount }, { count: authorCount }, { count: workCount }, { count: questionCount }] =
    await Promise.all([
      supabase.from("topics").select("*", { count: "exact", head: true }).eq("published", true),
      supabase.from("authors").select("*", { count: "exact", head: true }).eq("published", true),
      supabase.from("works").select("*", { count: "exact", head: true }).eq("published", true),
      supabase.from("questions").select("*", { count: "exact", head: true }).eq("published", true)
    ]);

  const { data: latestTopics } = await supabase
    .from("topics")
    .select("id, title, slug, summary, periods(name, slug)")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(6);

  const { data: featuredQuizzes } = await supabase
    .from("quizzes")
    .select("id, title, slug, description, duration_minutes, kind")
    .eq("published", true)
    .order("created_at", { ascending: false })
    .limit(4);

  return {
    stats: {
      topics: topicCount ?? 0,
      authors: authorCount ?? 0,
      works: workCount ?? 0,
      questions: questionCount ?? 0
    },
    latestTopics: latestTopics ?? [],
    featuredQuizzes: featuredQuizzes ?? []
  };
}

async function query_getPeriods() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("periods")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}

async function query_getPeriod(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { data: period, error } = await supabase
    .from("periods")
    .select("id, slug, name, start_year, end_year, summary")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error || !period) {
    if (error) console.error("Dönem bilgisi alınamadı:", error.message);
    return null;
  }

  const [{ data: authorRows, error: authorError }, { data: topics, error: topicError }] = await Promise.all([
    supabase.from("authors")
      .select("id, name, slug, birth_year, death_year, bio")
      .eq("period_id", period.id)
      .eq("published", true),
    supabase.from("topics")
      .select("id, title, slug, summary, detail, exam_note")
      .eq("period_id", period.id)
      .eq("published", true)
  ]);

  if (authorError) console.error("Dönem yazarları alınamadı:", authorError.message);
  if (topicError) console.error("Dönem konu notları alınamadı:", topicError.message);

  const authors = authorRows ?? [];
  const authorIds = authors.map((author) => author.id);
  const { data: works, error: workError } = authorIds.length
    ? await supabase.from("works")
        .select("id, title, slug, genre, summary, publish_year, author_id")
        .in("author_id", authorIds)
        .eq("published", true)
        .order("publish_year", { ascending: true, nullsFirst: false })
        .order("title", { ascending: true })
    : { data: [], error: null };

  if (workError) console.error("Dönem eserleri alınamadı:", workError.message);

  return {
    ...period,
    topics: topics ?? [],
    authors: authors.map((author) => ({
      ...author,
      works: (works ?? []).filter((work) => work.author_id === author.id)
    }))
  };
}

async function query_getTopics() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("topics")
    .select("id, title, slug, summary, periods(name, slug)")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}


async function query_getPeriodQuestions(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { data: period } = await supabase.from("periods").select("id").eq("slug", slug).eq("published", true).maybeSingle();
  if (!period) return [];
  const { data, error } = await supabase
    .from("questions")
    .select("id, body, option_a, option_b, option_c, option_d, option_e, correct_option, explanation, difficulty, source_title")
    .eq("period_id", period.id)
    .eq("published", true)
    .eq("source_verified", true)
    .order("created_at", { ascending: true })
    .limit(20);
  if (error) {
    console.error("Dönem soruları alınamadı:", error.message);
    return [];
  }
  return (data ?? []).map((q) => ({
    id: q.id,
    body: q.body,
    options: [q.option_a, q.option_b, q.option_c, q.option_d, q.option_e],
    answer: ["A", "B", "C", "D", "E"].indexOf(q.correct_option.trim()),
    explanation: q.explanation,
    difficulty: q.difficulty,
    source: q.source_title
  })).filter((q) => q.answer >= 0);
}

async function query_getTopic(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("topics")
    .select("*, periods(id, name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data;
}

async function query_getAuthors() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("authors")
    .select("id, name, slug, birth_year, death_year, bio, periods(name), movements(name)")
    .eq("published", true)
    .order("name");
  return data ?? [];
}

async function query_getAuthor(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { normalizeAuthorSlug } = await import("@/lib/author-url");
  const { data: exactAuthor, error: exactError } = await supabase
    .from("authors")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  let author = exactAuthor;

  // A legacy Turkish dotless-ı slug can arrive as an ASCII URL from the
  // directory. Resolve it against published records as a safe fallback.
  if (!author) {
    if (exactError) console.error("Yazar kaydı doğrudan alınamadı:", exactError.message);
    const { data: candidates, error: candidatesError } = await supabase
      .from("authors")
      .select("*")
      .eq("published", true);

    if (candidatesError) {
      console.error("Yazar kayıtları yedek aramayla alınamadı:", candidatesError.message);
      return null;
    }

    const normalizedSlug = normalizeAuthorSlug(slug);
    author = (candidates ?? []).find(
      (candidate) => normalizeAuthorSlug(candidate.slug) === normalizedSlug
    ) ?? null;
  }

  if (!author) return null;

  // Fetch relations independently so a relation/embed issue cannot hide an
  // otherwise valid author profile behind a 404 page.
  const [periodResult, movementResult, worksResult] = await Promise.all([
    author.period_id
      ? supabase.from("periods").select("name, slug").eq("id", author.period_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    author.movement_id
      ? supabase.from("movements").select("name, slug").eq("id", author.movement_id).maybeSingle()
      : Promise.resolve({ data: null, error: null }),
    supabase
      .from("works")
      .select("id, title, slug, summary, genre")
      .eq("author_id", author.id)
      .eq("published", true)
      .order("title")
  ]);

  if (periodResult.error) console.error("Yazar dönemi alınamadı:", periodResult.error.message);
  if (movementResult.error) console.error("Yazar akımı alınamadı:", movementResult.error.message);
  if (worksResult.error) console.error("Yazar eserleri alınamadı:", worksResult.error.message);

  return {
    ...author,
    periods: periodResult.data,
    movements: movementResult.data,
    works: worksResult.data ?? []
  };
}

async function query_getWorks() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("works")
    .select("id, title, slug, summary, genre, authors(name, slug)")
    .eq("published", true)
    .order("title");
  return data ?? [];
}

async function query_getWork(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("works")
    .select("*, authors(id, name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data;
}

async function query_getMovements() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("movements")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}

function normalizeGlossaryKey(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC")
    .replace(/[âá]/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/\s+/g, " ").trim();
}

async function query_getGlossary() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("glossary")
    .select("*")
    .eq("published", true)
    .order("term");

  const existing = data ?? [];
  const seenTerms = new Set(existing.map((item: any) => normalizeGlossaryKey(String(item.term ?? ""))));
  const additions = glossaryAdditions
    .filter((item) => !seenTerms.has(normalizeGlossaryKey(item.term)))
    .map((item) => ({ ...item }));

  return [...existing, ...additions].sort((a: any, b: any) =>
    String(a.term ?? "").localeCompare(String(b.term ?? ""), "tr")
  );
}

async function query_getQuizzes() {
  const supabase = createPublicSupabaseClient();
  const { data } = await supabase
    .from("quizzes")
    .select("id, title, slug, description, duration_minutes, kind, topics(title, slug), quiz_questions(count)")
    .eq("published", true)
    .order("display_order", { ascending: false })
    .order("created_at", { ascending: true })
    .order("slug", { ascending: true });

  const quizzes = data ?? [];
  if (!quizzes.length) return quizzes;

  // Difficulty is public metadata; answer keys and explanations stay server-side until submission.
  const { data: questionRows } = await supabase
    .from("quiz_questions")
    .select("quiz_id, questions!inner(difficulty)")
    .in("quiz_id", quizzes.map((quiz: any) => quiz.id))
    .eq("questions.published", true);

  const distributions = new Map<string, { easy: number; medium: number; hard: number }>();
  for (const row of questionRows ?? []) {
    const relation = Array.isArray((row as any).questions)
      ? (row as any).questions[0]
      : (row as any).questions;
    const level = relation?.difficulty;
    if (!["easy", "medium", "hard"].includes(level)) continue;
    const current = distributions.get((row as any).quiz_id) ?? { easy: 0, medium: 0, hard: 0 };
    current[level as "easy" | "medium" | "hard"] += 1;
    distributions.set((row as any).quiz_id, current);
  }

  return quizzes.map((quiz: any) => ({
    ...quiz,
    difficulty_distribution: distributions.get(quiz.id) ?? { easy: 0, medium: 0, hard: 0 }
  }));
}

async function query_getQuiz(slug: string) {
  const supabase = createPublicSupabaseClient();
  const { data: quiz } = await supabase
    .from("quizzes")
    .select("id, title, slug, description, duration_minutes, kind")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (!quiz) return null;

  // Never send correct_option to the browser before the attempt is submitted.
  const { data: questions } = await supabase
    .from("quiz_questions")
    .select("position, questions!inner(id, body, option_a, option_b, option_c, option_d, option_e)")
    .eq("quiz_id", quiz.id)
    .eq("questions.published", true)
    .order("position");

  return {
    ...quiz,
    questions: (questions ?? [])
      .map((item: any) => Array.isArray(item.questions) ? item.questions[0] : item.questions)
      .filter(Boolean)
  };
}


// Public catalogue and quiz data: 5-minute server-side cache.
export const getHomeData = cachePublicQuery("getHomeData-v1", query_getHomeData);
export const getPeriods = cachePublicQuery("getPeriods-v1", query_getPeriods);
export const getPeriod = cachePublicQuery("getPeriod-v1", query_getPeriod);
export const getTopics = cachePublicQuery("getTopics-v1", query_getTopics);
export const getPeriodQuestions = cachePublicQuery("getPeriodQuestions-v1", query_getPeriodQuestions);
export const getTopic = cachePublicQuery("getTopic-v1", query_getTopic);
export const getAuthors = cachePublicQuery("getAuthors-v1", query_getAuthors);
export const getAuthor = cachePublicQuery("getAuthor-v1", query_getAuthor);
export const getWorks = cachePublicQuery("getWorks-v1", query_getWorks);
export const getWork = cachePublicQuery("getWork-v1", query_getWork);
export const getMovements = cachePublicQuery("getMovements-v1", query_getMovements);
export const getGlossary = cachePublicQuery("getGlossary-v2", query_getGlossary);
export const getQuizzes = cachePublicQuery("getQuizzes-v7", query_getQuizzes);
export const getQuiz = cachePublicQuery("getQuiz-v6", query_getQuiz);
