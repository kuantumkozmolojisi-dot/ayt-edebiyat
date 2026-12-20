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

The GitHub Pages client now uses email + password authentication:

- Registration: `supabase.auth.signUp()` with display name, email and password.
- Sign-in: `supabase.auth.signInWithPassword()`.
- Password length enforced in the client: 8 characters minimum.
- Supabase Auth stores and verifies passwords; the application does not store plaintext passwords.

To allow students to register and enter without opening a confirmation email, configure Supabase Dashboard → Authentication → Sign In / Providers → Email:

- Allow new users to sign up: ON
- Confirm email: OFF

The connected Supabase MCP exposes database and project inspection but not the hosted Auth configuration PATCH operation, so this provider setting has **not** been changed automatically from this session. Open the project setting here:
https://supabase.com/dashboard/project/mmjthztnpnbilnpumnea/auth/providers

With Confirm email disabled, Supabase returns a session directly after a successful email/password signup. With it enabled, signup may create the user but returns no session until confirmation; the NetRota UI displays this configuration warning. See the current Supabase docs:
https://supabase.com/docs/guides/auth/general-configuration
https://supabase.com/docs/guides/auth/passwords

**Security consequence:** turning off Confirm email does not prove that the person owns the entered email address; Supabase treats the address as confirmed. Users can register with an address they do not control. Do not use the email field as verified identity until a separate verification step is introduced.

Authentication URL settings:

- Site URL: `https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`
- Redirect URL allow-list: `https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/`

Never place `service_role`, `sb_secret_*`, or a database password in `github-pages/config.js`. Only the publishable key is used by the browser. RLS is the authorization boundary.

## Deployment

GitHub Pages is published through the repository's `main` branch workflow. The feature branch workflow validates the static client and dispatches the main-branch deployment workflow. Latest confirmed Pages run before this auth update: #29, build and deploy both succeeded.

The complete first migration was applied directly to the Supabase project. Keep future SQL changes under `supabase/migrations` and apply them through a reviewed migration workflow.
