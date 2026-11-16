import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getHomeData() {
  const supabase = createSupabaseServerClient();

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

export async function getPeriods() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("periods")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}

export async function getPeriod(slug: string) {
  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase
    .from("periods")
    .select("id, slug, name, start_year, end_year, summary, topics(id, title, slug, summary, detail, exam_note), authors(id, name, slug, birth_year, death_year, bio, works(id, title, slug, genre, summary))")
    .eq("topics.published", true)
    .eq("authors.published", true)
    .eq("authors.works.published", true)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error("Dönem bilgisi alınamadı:", error.message);
    return null;
  }

  return data;
}

export async function getTopics() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("topics")
    .select("id, title, slug, summary, periods(name, slug)")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}

export async function getTopic(slug: string) {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("topics")
    .select("*, periods(id, name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data;
}

export async function getAuthors() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("authors")
    .select("id, name, slug, birth_year, death_year, bio, periods(name), movements(name)")
    .eq("published", true)
    .order("name");
  return data ?? [];
}

export async function getAuthor(slug: string) {
  const supabase = createSupabaseServerClient();
  const { data: author } = await supabase
    .from("authors")
    .select("*, periods(name, slug), movements(name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (!author) return null;

  const { data: works } = await supabase
    .from("works")
    .select("id, title, slug, summary, genre")
    .eq("author_id", author.id)
    .eq("published", true)
    .order("title");

  return { ...author, works: works ?? [] };
}

export async function getWorks() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("works")
    .select("id, title, slug, summary, genre, authors(name, slug)")
    .eq("published", true)
    .order("title");
  return data ?? [];
}

export async function getWork(slug: string) {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("works")
    .select("*, authors(id, name, slug)")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  return data;
}

export async function getMovements() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("movements")
    .select("*")
    .eq("published", true)
    .order("sort_order");
  return data ?? [];
}

export async function getGlossary() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("glossary")
    .select("*")
    .eq("published", true)
    .order("term");
  return data ?? [];
}

export async function getQuizzes() {
  const supabase = createSupabaseServerClient();
  const { data } = await supabase
    .from("quizzes")
    .select("id, title, slug, description, duration_minutes, kind, topics(title, slug)")
    .eq("published", true)
    .order("created_at", { ascending: false });
  return data ?? [];
}

export async function getQuiz(slug: string) {
  const supabase = createSupabaseServerClient();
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
