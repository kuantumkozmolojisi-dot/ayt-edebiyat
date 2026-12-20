# NETROTA — Supabase backend

Project ref: `mmjthztnpnbilnpumnea`  
Region: `eu-west-3`  
PostgreSQL: `17.12`

The Supabase project was provisioned directly on 20 December 2026. Applied migration identifiers:

- `20261220070638_netrota_platform_core`
- `20261220071315_netrota_pages_compat_and_seed`
- `20261220071442_netrota_conversation_rls_and_social_counters`
- `20261220072350_netrota_grant_student_messaging_write`
- `20261220072600_netrota_lock_down_anon_table_grants`

The project has 23 application tables and RLS enabled on all 23. The security and health advisors currently return no lints. Anonymous table privileges were explicitly reduced to published public catalogue/community reads; anonymous access to private messages, conversations, attempts, and student records is revoked.

## Application areas

- Profiles: `profiles`
- Subjects and topics: `subjects`, `topics`
- Lessons and resources: `lessons`, `lesson_resources`
- Question bank: `questions`, `question_options`
- Tests and exam attempts: `quizzes`, `quiz_questions`, `quiz_attempts`, `quiz_attempt_answers`
- Student progress: `lesson_progress`, `bookmarks`, `user_notes`
- Direct messages: `conversations`, `conversation_members`, `messages`
- Community: `community_posts`, `community_comments`, `community_likes`, `student_follows`
- Notifications and moderation: `notifications`, `content_reports`

Realtime publication contains `messages`, `community_posts`, and `notifications`. The `avatars` Storage bucket accepts JPG, PNG, WebP, and AVIF up to 2 MB. Upload paths are scoped to the signed-in user's UUID.

## Seed content

- 6 published subject areas: Edebiyat, Türkçe, Tarih, Fizik, Biyoloji, Kimya
- 11 published topic headings
- 11 published introductory lessons
- 6 published mini tests
- 12 published original questions (two per mini test)

These are starter examples, not a full curriculum migration from the previous Appwrite database. Existing Appwrite student accounts, chats, and progress were not imported.

## Authentication

The GitHub Pages client uses Supabase email magic links. It does not collect passwords. Supabase Auth creates the profile row through an `auth.users` trigger.

Before using real student accounts, set the Supabase Dashboard URL configuration:

- Site URL: `https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`
- Redirect URL allow-list: `https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

Never place `service_role`, `sb_secret_*`, or a database password in `github-pages/config.js`. Only the publishable key is used by the browser. RLS is the authorization boundary.

## Important deployment state

The GitHub Actions build has succeeded and produced a Pages artifact. The deploy job has not yet completed successfully; the repository Pages source/permission setting must be enabled in GitHub repository Settings → Pages → Build and deployment → Source → GitHub Actions. After that, rerun the “Publish NetRota on GitHub Pages” workflow.

The complete first migration was applied directly to the Supabase project. Keep future SQL changes under `supabase/migrations` and apply them through a reviewed migration workflow.
