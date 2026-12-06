import type { MetadataRoute } from "next";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { quizHref } from "@/lib/quiz-catalog";
import { physicsGrades } from "@/lib/subjects/physics";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const supabase = createSupabaseServerClient();

  const [topics, authors, works, quizzes, historyTopics] = await Promise.all([
    supabase.from("topics").select("slug, updated_at"),
    supabase.from("authors").select("slug, updated_at"),
    supabase.from("works").select("slug, updated_at"),
    supabase.from("quizzes").select("slug, subject, updated_at").eq("published", true),
    supabase.from("history_topics").select("slug, updated_at").eq("published", true).eq("source_verified", true).eq("needs_review", false)
  ]);

  const physicsTopicRoutes = physicsGrades.flatMap((grade) =>
    grade.units.flatMap((unit) =>
      unit.topics.map((topic) => ({
        url: `${base}/fizik/${grade.id}/${unit.slug}/${topic.slug}`,
        lastModified: new Date()
      }))
    )
  );

  const staticRoutes = ["", "/edebiyat", "/konular", "/donemler", "/yazarlar", "/eserler", "/akimlar", "/sozluk", "/testler", "/tarih", "/tarih/konular", "/tarih/kavramlar", "/tarih/kronoloji", "/tarih/haritalar", "/fizik"];

  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...physicsTopicRoutes,
    ...(topics.data ?? []).map((item: any) => ({ url: `${base}/konular/${item.slug}`, lastModified: new Date(item.updated_at) })),
    ...(authors.data ?? []).map((item: any) => ({ url: `${base}/yazarlar/${item.slug}`, lastModified: new Date(item.updated_at) })),
    ...(works.data ?? []).map((item: any) => ({ url: `${base}/eserler/${item.slug}`, lastModified: new Date(item.updated_at) })),
    ...(quizzes.data ?? []).map((item: any) => ({ url: `${base}${quizHref(item)}`, lastModified: new Date(item.updated_at) })),
    ...(historyTopics.data ?? []).map((item: any) => ({ url: `${base}/tarih/konular/${item.slug}`, lastModified: new Date(item.updated_at) }))
  ];
}
