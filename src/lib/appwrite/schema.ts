export const APPWRITE_DATABASE_ID = "netrota-main";

export const APPWRITE_TABLES = {
  profiles: "profiles",
  subjects: "subjects",
  topics: "topics",
  questions: "questions",
  tests: "tests",
  testQuestions: "test_questions",
  quizAttempts: "quiz_attempts",
  attemptAnswers: "attempt_answers",
  notes: "student_notes",
  favorites: "favorites",
  topicProgress: "topic_progress",
  activityDays: "activity_days",
  authors: "authors",
  works: "works",
  glossary: "glossary",
  literaryPeriods: "literary_periods",
  literaryMovements: "literary_movements",
  flashcards: "flashcards",
  gameScores: "game_scores",
  globalChatMessages: "global_chat_messages",
  studyGroups: "study_groups",
  studyGroupMembers: "study_group_members",
  studyGroupMessages: "study_group_messages",
  siteVisits: "site_visits",
} as const;

export const APPWRITE_BUCKETS = {
  brandAssets: "netrota-brand-assets",
} as const;
