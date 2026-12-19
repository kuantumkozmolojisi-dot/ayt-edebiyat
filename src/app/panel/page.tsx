import { redirect } from "next/navigation";
import { StudentDashboard, type StudentDashboardProps } from "@/components/student-dashboard";
import { getCurrentUser } from "@/lib/auth";
import { getTopics } from "@/lib/queries";
import { APPWRITE_DATABASE_ID, createAppwritePublicClient, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";

export const metadata = { title: "Öğrenci Merkezi" };

function turkeyDate(date: Date) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Istanbul", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return part("year") + "-" + part("month") + "-" + part("day");
}

function shiftDate(date: string, amount: number) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + amount)).toISOString().slice(0, 10);
}

export default async function DashboardPage() {
  const current = await getCurrentUser();
  if (!current) redirect("/giris");
  const secret = await getAppwriteSessionSecret();
  if (!secret) redirect("/giris");

  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const publicTables = new TablesDB(createAppwritePublicClient());
  const userId = current.user.id;
  const today = turkeyDate(new Date());

  const [attemptResponse, progressResponse, activityResponse, favoriteResponse, allTopics] = await Promise.all([
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "quiz_attempts", queries: [Query.equal("user_id", userId), Query.orderDesc("completed_at"), Query.limit(100)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "topic_progress", queries: [Query.equal("user_id", userId), Query.limit(100)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "activity_days", queries: [Query.equal("user_id", userId), Query.orderDesc("activity_date"), Query.limit(370)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "favorites", queries: [Query.equal("user_id", userId), Query.limit(100)] }),
    getTopics(),
  ]);

  const attemptRows = attemptResponse.rows ?? [];
  const progressRows = progressResponse.rows ?? [];
  const activityRows = activityResponse.rows ?? [];
  const attemptIds = attemptRows.map((row: any) => row.$id);

  const [testRows, answerResponses] = await Promise.all([
    Promise.all(attemptRows.slice(0, 30).map(async (attempt: any) => {
      try { return await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "tests", rowId: attempt.test_id }); }
      catch { return null; }
    })),
    Promise.all(attemptIds.map((attemptId: string) => tables.listRows({
      databaseId: APPWRITE_DATABASE_ID, tableId: "attempt_answers",
      queries: [Query.equal("attempt_id", attemptId), Query.limit(100)],
    }))),
  ]);

  const testById = new Map<string, any>();
  for (const test of testRows.filter(Boolean) as any[]) testById.set(test.$id, test);
  const answers = answerResponses.flatMap((response: any) => response.rows ?? []);

  const attempts = attemptRows.slice(0, 30).map((attempt: any) => {
    const test = testById.get(attempt.test_id);
    return {
      id: attempt.$id,
      title: test?.title ?? "Test",
      slug: test?.$id ?? null,
      net: Number(attempt.net ?? 0),
      correct: Number(attempt.correct_count ?? 0),
      wrong: Number(attempt.wrong_count ?? 0),
      blank: Number(attempt.blank_count ?? 0),
      finishedAt: attempt.completed_at ?? null,
      durationSeconds: Number(attempt.elapsed_seconds ?? 0),
    };
  });

  const correct = attempts.reduce((sum, item) => sum + item.correct, 0);
  const wrong = attempts.reduce((sum, item) => sum + item.wrong, 0);
  const blank = attempts.reduce((sum, item) => sum + item.blank, 0);
  const questionTotal = correct + wrong + blank;
  const averageNet = attempts.length ? attempts.reduce((sum, item) => sum + item.net, 0) / attempts.length : 0;
  const accuracy = questionTotal ? Math.round((correct / questionTotal) * 100) : 0;
  const durationSeconds = attempts.reduce((sum, item) => sum + item.durationSeconds, 0);

  const progressByTopic = new Map<string, any>();
  progressRows.forEach((row: any) => progressByTopic.set(row.topic_id, row));
  const topics = allTopics.map((topic: any) => {
    const progress = progressByTopic.get(topic.id);
    return {
      id: topic.id,
      title: topic.title,
      slug: topic.slug,
      periodName: topic.periods?.name ?? null,
      status: progress?.status ?? null,
      lastViewedAt: progress?.last_studied_at ?? null,
    };
  });
  const completedTopics = topics.filter((topic: any) => topic.status === "completed").length;
  const nextTopic = topics.find((topic: any) => topic.status === "in_progress") ??
    topics.find((topic: any) => topic.status !== "completed") ?? null;

  const activityDates = activityRows.map((row: any) => String(row.activity_date));
  const activitySet = new Set(activityDates);
  let streakCursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let currentStreak = 0;
  while (activitySet.has(streakCursor)) {
    currentStreak += 1;
    streakCursor = shiftDate(streakCursor, -1);
  }

  const questionCountsByDay = new Map<string, number>();
  for (const attempt of attemptRows) {
    if (!attempt.completed_at) continue;
    const day = turkeyDate(new Date(attempt.completed_at));
    questionCountsByDay.set(day, (questionCountsByDay.get(day) ?? 0) +
      Number(attempt.correct_count ?? 0) + Number(attempt.wrong_count ?? 0) + Number(attempt.blank_count ?? 0));
  }

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = shiftDate(today, index - 6);
    return { date, questions: questionCountsByDay.get(date) ?? 0, active: activitySet.has(date) };
  });
  const heatmap = Array.from({ length: 84 }, (_, index) => {
    const date = shiftDate(today, index - 83);
    return { date, questions: questionCountsByDay.get(date) ?? 0, active: activitySet.has(date) };
  });

  const questionRows = await Promise.all(answers.map(async (answer: any) => {
    try { return await publicTables.getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "questions", rowId: answer.question_id }); }
    catch { return null; }
  }));
  const topicById = new Map(allTopics.map((topic: any) => [topic.id, topic]));
  const topicStats = new Map<string, { title: string; slug: string; total: number; correct: number }>();
  for (let i = 0; i < answers.length; i++) {
    const question = questionRows[i] as any;
    const topic = question?.topic_id ? topicById.get(question.topic_id) as any : null;
    if (!topic) continue;
    const stat = topicStats.get(topic.slug) ?? { title: topic.title, slug: topic.slug, total: 0, correct: 0 };
    stat.total += 1;
    if (answers[i].is_correct) stat.correct += 1;
    topicStats.set(topic.slug, stat);
  }
  const weakTopics = Array.from(topicStats.values())
    .filter((topic) => topic.total >= 3)
    .map((topic) => ({ ...topic, accuracy: Math.round((topic.correct / topic.total) * 100) }))
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total)
    .slice(0, 3);

  const dashboardProps: StudentDashboardProps = {
    displayName: current.profile?.display_name || "Öğrenci",
    emailConfirmed: Boolean(current.user.emailVerification),
    attemptCount: attemptResponse.total ?? attempts.length,
    attempts,
    correct, wrong, blank, questionTotal, averageNet, accuracy, durationSeconds,
    completedTopics,
    totalTopics: allTopics.length,
    topics,
    nextTopic,
    weakTopics,
    wrongAnswerCount: answers.filter((answer: any) => !answer.is_correct && !answer.is_blank).length,
    favoriteCount: favoriteResponse.total ?? (favoriteResponse.rows ?? []).length,
    gameCount: 0,
    bestGameScore: 0,
    recentGames: [],
    currentStreak,
    activeDays84: activitySet.size,
    weekActiveDays: week.filter((day) => day.active).length,
    weekQuestionCount: week.reduce((sum, day) => sum + day.questions, 0),
    week,
    heatmap,
  };
  return <StudentDashboard {...dashboardProps} />;
}
