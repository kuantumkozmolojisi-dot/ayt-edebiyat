import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { StudentDashboard, type StudentDashboardProps } from "@/components/student-dashboard";

export const metadata = { title: "Öğrenci Merkezi" };

function turkeyDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return part("year") + "-" + part("month") + "-" + part("day");
}

function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

function relation<T>(value: T | T[] | null | undefined): T | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export default async function DashboardPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");

  const supabase = await createSupabaseServerClient();
  const userId = current.user.id;
  const today = turkeyDate(new Date());
  const activityStart = shiftDate(today, -83);
  const answersStart = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
  const weekStart = new Date(shiftDate(today, -6) + "T00:00:00+03:00").toISOString();

  const [
    attemptResult,
    weeklyAttemptResult,
    topicResult,
    progressResult,
    activityResult,
    answerResult,
    wrongResult,
    bookmarkResult,
    gameResult,
    bestGameResult
  ] = await Promise.all([
    supabase.from("attempts")
      .select("id, net, correct_count, wrong_count, blank_count, duration_seconds, finished_at, quizzes(title, slug)", { count: "exact" })
      .eq("user_id", userId)
      .not("finished_at", "is", null)
      .order("finished_at", { ascending: false })
      .limit(30),
    supabase.from("attempts")
      .select("correct_count, wrong_count, blank_count, finished_at")
      .eq("user_id", userId)
      .not("finished_at", "is", null)
      .gte("finished_at", weekStart)
      .order("finished_at", { ascending: false })
      .limit(1000),
    supabase.from("topics")
      .select("id, title, slug, periods(name)")
      .eq("published", true)
      .order("sort_order", { ascending: true }),
    supabase.from("progress")
      .select("topic_id, status, last_viewed_at, topics(id, title, slug, periods(name))")
      .eq("user_id", userId)
      .order("last_viewed_at", { ascending: false }),
    supabase.from("user_activity_days")
      .select("activity_date")
      .eq("user_id", userId)
      .gte("activity_date", activityStart)
      .order("activity_date", { ascending: true }),
    supabase.from("answers")
      .select("is_correct, questions!inner(id, topic_id, topics(title, slug)), attempts!inner(user_id, finished_at)")
      .eq("attempts.user_id", userId)
      .gte("attempts.finished_at", answersStart)
      .limit(5000),
    supabase.from("answers")
      .select("id, attempts!inner(user_id)", { count: "exact", head: true })
      .eq("attempts.user_id", userId)
      .eq("is_correct", false)
      .not("selected_option", "is", null),
    supabase.from("bookmarks")
      .select("id", { count: "exact", head: true })
      .eq("user_id", userId),
    supabase.from("game_scores")
      .select("id, score, correct_count, question_count, streak_bonus, created_at", { count: "exact" })
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.from("game_scores")
      .select("score")
      .eq("user_id", userId)
      .order("score", { ascending: false })
      .limit(1)
      .maybeSingle()
  ]);

  const attempts = (attemptResult.data ?? []).map((attempt: any) => {
    const quiz = relation(attempt.quizzes);
    return {
      id: attempt.id,
      title: quiz?.title ?? "Test",
      slug: quiz?.slug ?? null,
      net: Number(attempt.net ?? 0),
      correct: attempt.correct_count ?? 0,
      wrong: attempt.wrong_count ?? 0,
      blank: attempt.blank_count ?? 0,
      finishedAt: attempt.finished_at ?? null,
      durationSeconds: attempt.duration_seconds ?? 0
    };
  });

  const correct = attempts.reduce((sum, attempt) => sum + attempt.correct, 0);
  const wrong = attempts.reduce((sum, attempt) => sum + attempt.wrong, 0);
  const blank = attempts.reduce((sum, attempt) => sum + attempt.blank, 0);
  const questionTotal = correct + wrong + blank;
  const totalNet = attempts.reduce((sum, attempt) => sum + attempt.net, 0);
  const averageNet = attempts.length ? totalNet / attempts.length : 0;
  const accuracy = questionTotal ? Math.round((correct / questionTotal) * 100) : 0;
  const durationSeconds = attempts.reduce((sum, attempt) => sum + attempt.durationSeconds, 0);

  const progressByTopic = new Map<string, any>();
  for (const row of progressResult.data ?? []) progressByTopic.set(row.topic_id, row);

  const topics = (topicResult.data ?? []).map((topic: any) => {
    const progress = progressByTopic.get(topic.id);
    const period = relation(topic.periods);
    return {
      id: topic.id,
      title: topic.title,
      slug: topic.slug,
      periodName: period?.name ?? null,
      status: progress?.status ?? null,
      lastViewedAt: progress?.last_viewed_at ?? null
    };
  });

  const completedTopics = topics.filter((topic) => topic.status === "completed").length;
  const activeProgress = (progressResult.data ?? []).find((row: any) => row.status === "in_progress");
  const nextTopic = (activeProgress ? topics.find((topic) => topic.id === activeProgress.topic_id) : null) ??
    topics.find((topic) => topic.status !== "completed") ?? null;

  const activityDates = (activityResult.data ?? []).map((row: any) => String(row.activity_date));
  const activitySet = new Set(activityDates);
  let streakCursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let currentStreak = 0;
  while (activitySet.has(streakCursor)) {
    currentStreak += 1;
    streakCursor = shiftDate(streakCursor, -1);
  }

  const questionCountsByDay = new Map<string, number>();
  for (const attempt of weeklyAttemptResult.data ?? []) {
    if (!attempt.finished_at) continue;
    const day = turkeyDate(new Date(attempt.finished_at));
    questionCountsByDay.set(day, (questionCountsByDay.get(day) ?? 0) + (attempt.correct_count ?? 0) + (attempt.wrong_count ?? 0) + (attempt.blank_count ?? 0));
  }

  const weekDates = Array.from({ length: 7 }, (_, index) => shiftDate(today, index - 6));
  const week = weekDates.map((date) => ({
    date,
    questions: questionCountsByDay.get(date) ?? 0,
    active: activitySet.has(date)
  }));
  const weekActiveDays = week.filter((day) => day.active).length;
  const weekQuestionCount = week.reduce((sum, day) => sum + day.questions, 0);
  const heatmap = Array.from({ length: 84 }, (_, index) => {
    const date = shiftDate(today, index - 83);
    return { date, questions: questionCountsByDay.get(date) ?? 0, active: activitySet.has(date) };
  });

  const topicMap = new Map<string, { title: string; slug: string; total: number; correct: number }>();
  for (const answer of answerResult.data ?? []) {
    const question = relation((answer as any).questions);
    const topic = relation(question?.topics);
    if (!topic?.slug || !topic?.title) continue;
    const currentTopic = topicMap.get(topic.slug) ?? { title: topic.title, slug: topic.slug, total: 0, correct: 0 };
    currentTopic.total += 1;
    if (answer.is_correct) currentTopic.correct += 1;
    topicMap.set(topic.slug, currentTopic);
  }

  const weakTopics = Array.from(topicMap.values())
    .filter((topic) => topic.total >= 3)
    .map((topic) => ({
      ...topic,
      accuracy: Math.round((topic.correct / topic.total) * 100)
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 3);

  const recentGames = (gameResult.data ?? []).map((game: any) => ({
    id: game.id,
    score: game.score,
    correct: game.correct_count,
    total: game.question_count,
    bonus: game.streak_bonus,
    createdAt: game.created_at
  }));

  const dashboardProps: StudentDashboardProps = {
    displayName: current.profile?.display_name || "Öğrenci",
    emailConfirmed: Boolean(current.user.email_confirmed_at),
    attemptCount: attemptResult.count ?? attempts.length,
    attempts,
    correct,
    wrong,
    blank,
    questionTotal,
    averageNet,
    accuracy,
    durationSeconds,
    completedTopics,
    totalTopics: topicResult.data?.length ?? 0,
    topics,
    nextTopic,
    weakTopics,
    wrongAnswerCount: wrongResult.count ?? 0,
    favoriteCount: bookmarkResult.count ?? 0,
    gameCount: gameResult.count ?? recentGames.length,
    bestGameScore: bestGameResult.data?.score ?? 0,
    recentGames,
    currentStreak,
    activeDays84: activitySet.size,
    weekActiveDays,
    weekQuestionCount,
    week,
    heatmap
  };

  return <StudentDashboard {...dashboardProps} />;
}
