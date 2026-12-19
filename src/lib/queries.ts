import { unstable_cache } from "next/cache";
import { Query } from "appwrite";
import { APPWRITE_DATABASE_ID, createAppwritePublicTables } from "@/lib/appwrite/server";

type Row = Record<string, any> & { $id: string; $createdAt?: string; $updatedAt?: string };

function withId<T extends Row>(row: T) {
  return { ...row, id: row.$id };
}

async function listRows(tableId: string, filters: string[] = [], limit = 100): Promise<Row[]> {
  try {
    const response = await createAppwritePublicTables().listRows({
      databaseId: APPWRITE_DATABASE_ID,
      tableId,
      queries: [...filters, Query.limit(Math.min(Math.max(limit, 1), 100))],
    });
    return (response.rows ?? []) as Row[];
  } catch (error) {
    console.error(`Appwrite ${tableId} içerikleri alınamadı:`, error);
    return [];
  }
}

async function getRow(tableId: string, rowId: string): Promise<Row | null> {
  try {
    return await createAppwritePublicTables().getRow({
      databaseId: APPWRITE_DATABASE_ID,
      tableId,
      rowId,
    }) as Row;
  } catch {
    return null;
  }
}

function cachePublicQuery<Args extends unknown[], Result>(
  key: string,
  query: (...args: Args) => Promise<Result>
) {
  return unstable_cache(query, [key], { revalidate: 300, tags: ["public-content"] });
}

async function query_getHomeData() {
  const [topics, authors, works, questions, tests, testLinks] = await Promise.all([
    listRows("topics", [Query.equal("published", true)]),
    listRows("authors", [Query.equal("published", true)]),
    listRows("works", [Query.equal("published", true)]),
    listRows("questions", [Query.equal("published", true)]),
    listRows("tests", [Query.equal("published", true)]),
    listRows("test_questions"),
  ]);
  const featuredQuizzes = tests
    .sort((a, b) => Number(b.sort_order ?? 0) - Number(a.sort_order ?? 0))
    .slice(0, 4)
    .map((test) => ({
      id: test.$id,
      slug: test.$id,
      title: String(test.title ?? ""),
      description: String(test.description ?? ""),
      duration_minutes: Number(test.duration_minutes ?? 0),
      kind: String(test.test_type ?? "test"),
    }));
  return {
    stats: { topics: topics.length, authors: authors.length, works: works.length, questions: questions.length },
    latestTopics: topics.slice(0, 6).map((topic) => ({ ...withId(topic), title: String(topic.title ?? ""), slug: String(topic.slug ?? topic.$id), summary: String(topic.summary ?? ""), periods: null })),
    featuredQuizzes,
  };
}

async function query_getPeriods() {
  return (await listRows("literary_periods", [Query.equal("published", true)]))
    .sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0))
    .map((row) => ({ ...withId(row), name: String(row.name ?? ""), slug: String(row.slug ?? row.$id), summary: String(row.description ?? ""), start_year: null, end_year: null }));
}

async function query_getPeriod(slug: string) {
  const periods = await listRows("literary_periods", [Query.equal("published", true)]);
  const period = periods.find((row) => row.slug === slug);
  if (!period) return null;
  const [authorRows, topicRows, workRows] = await Promise.all([
    listRows("authors", [Query.equal("published", true)]),
    listRows("topics", [Query.equal("published", true)]),
    listRows("works", [Query.equal("published", true)]),
  ]);
  const authors = authorRows.filter((author) => author.period === period.name).map((author) => {
    const authorWorks = workRows.filter((work) => work.author_id === author.$id);
    return {
      ...withId(author),
      name: String(author.name ?? ""),
      slug: String(author.slug ?? author.$id),
      bio: author.biography ?? "",
      birth_year: null,
      death_year: null,
      works: authorWorks.map((work) => ({ ...withId(work), publish_year: null })),
    };
  });
  return {
    ...withId(period),
    name: String(period.name ?? ""),
    slug: String(period.slug ?? period.$id),
    summary: period.description ?? "",
    start_year: null,
    end_year: null,
    topics: topicRows.filter((topic) => topic.parent_id === period.$id).map(withId),
    authors: authors.map((author) => ({
      ...author,
      name: String(author.name ?? ""),
      slug: String(author.slug ?? author.id),
      works: (author.works ?? []).map((work: any) => ({
        ...work,
        title: String(work.title ?? ""),
        slug: String(work.slug ?? work.id),
      })),
    })),
  };
}

async function query_getTopics() {
  const [topics, periods] = await Promise.all([
    listRows("topics", [Query.equal("published", true)]),
    listRows("literary_periods", [Query.equal("published", true)]),
  ]);
  const periodById = new Map(periods.map((period) => [period.$id, { name: period.name, slug: period.slug }]));
  return topics.sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)).map((topic) => ({
    ...withId(topic),
    title: String(topic.title ?? ""),
    slug: String(topic.slug ?? topic.$id),
    summary: String(topic.summary ?? ""),
    detail: String(topic.content ?? ""),
    exam_note: "",
    periods: topic.parent_id ? periodById.get(topic.parent_id) ?? null : null,
  }));
}

async function query_getPeriodQuestions(slug: string) {
  const periods = await listRows("literary_periods", [Query.equal("published", true)]);
  const period = periods.find((row) => row.slug === slug);
  if (!period) return [];
  const topics = await listRows("topics", [Query.equal("parent_id", period.$id)]);
  const topicIds = topics.map((topic) => topic.$id);
  if (!topicIds.length) return [];
  const questions = await listRows("questions", [
    Query.equal("topic_id", topicIds),
    Query.equal("published", true),
    Query.equal("source_verified", true),
  ], 100);
  return questions.slice(0, 20).map((q) => ({
    id: q.$id,
    body: q.body,
    options: [q.option_a, q.option_b, q.option_c, q.option_d, q.option_e],
    answer: ["A", "B", "C", "D", "E"].indexOf(String(q.correct_option ?? "").trim()),
    explanation: q.explanation,
    difficulty: q.difficulty,
    source: q.source_title,
  })).filter((q) => q.answer >= 0);
}

async function query_getTopic(slug: string) {
  const topics = await listRows("topics", [Query.equal("slug", slug), Query.equal("published", true)]);
  const topic = topics[0];
  if (!topic) return null;
  const parent = topic.parent_id ? await getRow("literary_periods", topic.parent_id) : null;
  return {
    ...withId(topic),
    title: String(topic.title ?? ""),
    slug: String(topic.slug ?? topic.$id),
    summary: String(topic.summary ?? ""),
    detail: String(topic.content ?? ""),
    exam_note: "",
    periods: parent ? { id: parent.$id, name: String(parent.name ?? ""), slug: String(parent.slug ?? parent.$id) } : null,
  };
}

async function query_getAuthors() {
  const [authors, periods, movements] = await Promise.all([
    listRows("authors", [Query.equal("published", true)]),
    listRows("literary_periods", [Query.equal("published", true)]),
    listRows("literary_movements", [Query.equal("published", true)]),
  ]);
  return authors.sort((a, b) => String(a.name).localeCompare(String(b.name), "tr")).map((author) => {
    const period = periods.find((p) => p.name === author.period);
    return {
      ...withId(author),
      name: String(author.name ?? ""),
      slug: String(author.slug ?? author.$id),
      bio: String(author.biography ?? ""),
      birth_year: null,
      death_year: null,
      periods: period ? { name: String(period.name ?? ""), slug: String(period.slug ?? period.$id) } : null,
      movements: movements.find((m) => String(author.biography ?? "").toLowerCase().includes(String(m.name).toLowerCase()))
        ? { name: String(movements.find((m) => String(author.biography ?? "").toLowerCase().includes(String(m.name).toLowerCase()))?.name ?? "") }
        : null,
    };
  });
}

async function query_getAuthor(slug: string) {
  const { normalizeAuthorSlug } = await import("@/lib/author-url");
  const authors = await query_getAuthors();
  const author = authors.find((item: any) => item.slug === slug || normalizeAuthorSlug(item.slug) === normalizeAuthorSlug(slug));
  if (!author) return null;
  const works = await listRows("works", [Query.equal("author_id", author.id), Query.equal("published", true)]);
  return { ...author, works: works.map((work) => ({ ...withId(work), title: String(work.title ?? ""), slug: work.$id, summary: String(work.summary ?? ""), genre: String(work.genre ?? ""), publish_year: work.publish_year ?? null })) };
}

async function query_getWorks() {
  const [works, authors] = await Promise.all([
    listRows("works", [Query.equal("published", true)]),
    listRows("authors", [Query.equal("published", true)]),
  ]);
  const authorById = new Map(authors.map((author) => [author.$id, author]));
  return works.sort((a, b) => String(a.title).localeCompare(String(b.title), "tr")).map((work) => {
    const author = work.author_id ? authorById.get(work.author_id) : null;
    return { ...withId(work), title: String(work.title ?? ""), slug: work.$id, summary: String(work.summary ?? ""), genre: String(work.genre ?? ""), publish_year: work.publish_year ?? null, authors: author ? { id: author.$id, name: String(author.name ?? ""), slug: String(author.slug ?? author.$id), period: String(author.period ?? "") } : null };
  });
}

async function query_getWork(slug: string) {
  const work = await getRow("works", slug);
  if (!work || !work.published) return null;
  const author = work.author_id ? await getRow("authors", work.author_id) : null;
  return {
    ...withId(work),
    title: String(work.title ?? ""),
    slug: work.$id,
    summary: String(work.summary ?? ""),
    genre: String(work.genre ?? ""),
    publish_year: work.publish_year ?? null,
    authors: author ? { id: author.$id, name: String(author.name ?? ""), slug: String(author.slug ?? author.$id) } : null,
  };
}

async function query_getMovements() {
  return (await listRows("literary_movements", [Query.equal("published", true)]))
    .map((row) => ({
      ...withId(row),
      slug: String(row.slug ?? row.$id),
      name: String(row.name ?? ""),
      description: String(row.description ?? ""),
      features: typeof row.features === "string" ? row.features : JSON.stringify(row.features ?? []),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "tr"));
}

async function query_getGlossary() {
  return (await listRows("glossary", [Query.equal("published", true)]))
    .sort((a, b) => String(a.term).localeCompare(String(b.term), "tr"))
    .map((row) => ({ ...withId(row), example: row.examples ?? null }));
}

async function query_getQuizzes() {
  const [tests, links] = await Promise.all([
    listRows("tests", [Query.equal("published", true)]),
    listRows("test_questions"),
  ]);
  return tests.sort((a, b) => Number(b.sort_order ?? 0) - Number(a.sort_order ?? 0)).map((test) => {
    const count = links.filter((link) => link.test_id === test.$id).length;
    return {
      id: test.$id,
      slug: test.$id,
      title: String(test.title ?? ""),
      description: String(test.description ?? ""),
      duration_minutes: Number(test.duration_minutes ?? 0),
      kind: String(test.test_type ?? "test"),
      topics: null,
      quiz_questions: [{ count }],
    };
  });
}

async function query_getQuiz(slug: string) {
  const test = await getRow("tests", slug);
  if (!test || !test.published) return null;
  const links = await listRows("test_questions", [Query.equal("test_id", slug)], 100);
  const questions = await Promise.all(
    links.sort((a, b) => Number(a.sort_order ?? 0) - Number(b.sort_order ?? 0)).map(async (link) => {
      const question = await getRow("questions", link.question_id);
      if (!question || !question.published) return null;
      // The answer key and explanations remain on the server until submission.
      return {
        id: question.$id,
        body: question.body,
        option_a: question.option_a,
        option_b: question.option_b,
        option_c: question.option_c,
        option_d: question.option_d,
        option_e: question.option_e,
      };
    }),
  );
  return {
    id: test.$id,
    slug: test.$id,
    title: test.title,
    description: test.description ?? "",
    duration_minutes: test.duration_minutes,
    kind: test.test_type,
    questions: questions.filter(Boolean),
  };
}

// Published catalogue and test content are shared; private student data is never cached here.
export const getHomeData = cachePublicQuery("appwrite-getHomeData-v1", query_getHomeData);
export const getPeriods = cachePublicQuery("appwrite-getPeriods-v1", query_getPeriods);
export const getPeriod = cachePublicQuery("appwrite-getPeriod-v1", query_getPeriod);
export const getTopics = cachePublicQuery("appwrite-getTopics-v1", query_getTopics);
export const getPeriodQuestions = cachePublicQuery("appwrite-getPeriodQuestions-v1", query_getPeriodQuestions);
export const getTopic = cachePublicQuery("appwrite-getTopic-v1", query_getTopic);
export const getAuthors = cachePublicQuery("appwrite-getAuthors-v1", query_getAuthors);
export const getAuthor = cachePublicQuery("appwrite-getAuthor-v1", query_getAuthor);
export const getWorks = cachePublicQuery("appwrite-getWorks-v1", query_getWorks);
export const getWork = cachePublicQuery("appwrite-getWork-v1", query_getWork);
export const getMovements = cachePublicQuery("appwrite-getMovements-v1", query_getMovements);
export const getGlossary = cachePublicQuery("appwrite-getGlossary-v1", query_getGlossary);
export const getQuizzes = cachePublicQuery("appwrite-getQuizzes-v1", query_getQuizzes);
export const getQuiz = cachePublicQuery("appwrite-getQuiz-v1", query_getQuiz);
