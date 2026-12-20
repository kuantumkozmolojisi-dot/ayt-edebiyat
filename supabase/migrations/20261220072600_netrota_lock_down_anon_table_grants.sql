begin;

revoke all privileges on table
  public.profiles,
  public.subjects,
  public.topics,
  public.lessons,
  public.lesson_resources,
  public.questions,
  public.question_options,
  public.quizzes,
  public.quiz_questions,
  public.quiz_attempts,
  public.quiz_attempt_answers,
  public.lesson_progress,
  public.bookmarks,
  public.user_notes,
  public.conversations,
  public.conversation_members,
  public.messages,
  public.community_posts,
  public.community_comments,
  public.community_likes,
  public.student_follows,
  public.notifications,
  public.content_reports
from anon;

grant select on table
  public.profiles,
  public.subjects,
  public.topics,
  public.lessons,
  public.lesson_resources,
  public.question_options,
  public.quizzes,
  public.quiz_questions,
  public.community_posts,
  public.community_comments,
  public.community_likes
to anon;

grant select (
  id, subject_id, topic_id, prompt, prompt_format, image_path, difficulty,
  question_type, source_label, source_url, is_published, needs_review,
  created_by, published_at, created_at, updated_at
) on public.questions to anon;

commit;
