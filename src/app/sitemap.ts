import type { MetadataRoute } from "next";
import { getTopics, getAuthors, getWorks, getQuizzes } from "@/lib/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const [topics, authors, works, quizzes] = await Promise.all([
    getTopics(), getAuthors(), getWorks(), getQuizzes(),
  ]);
  const staticRoutes = ["", "/konular", "/donemler", "/yazarlar", "/eserler", "/akimlar", "/sozluk", "/testler"];

  const lastModified = (item: any) => {
    const value = item.$updatedAt ?? item.updated_at ?? item.$createdAt;
    const date = value ? new Date(value) : new Date();
    return Number.isNaN(date.getTime()) ? new Date() : date;
  };

  return [
    ...staticRoutes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() })),
    ...topics.filter((item: any) => item.published).map((item: any) => ({ url: `${base}/konular/${item.slug}`, lastModified: lastModified(item) })),
    ...authors.filter((item: any) => item.published).map((item: any) => ({ url: `${base}/yazarlar/${item.slug}`, lastModified: lastModified(item) })),
    ...works.filter((item: any) => item.published).map((item: any) => ({ url: `${base}/eserler/${item.slug}`, lastModified: lastModified(item) })),
    ...quizzes.map((item: any) => ({ url: `${base}/testler/${item.slug}`, lastModified: new Date() })),
  ];
}
