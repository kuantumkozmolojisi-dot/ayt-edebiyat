"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Atom, BookOpen, Clock3, Landmark, Search, ShieldCheck, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Quiz = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  duration_minutes: number;
  kind: string;
  topics?: { title?: string; slug?: string } | { title?: string; slug?: string }[] | null;
  quiz_questions?: { count?: number }[] | null;
  difficulty_distribution?: { easy: number; medium: number; hard: number };
};

type Filter = "all" | "edebiyat" | "tarih" | "fizik" | "turkce";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "Tüm paketler" },
  { id: "edebiyat", label: "Edebiyat" },
  { id: "tarih", label: "Tarih" },
  { id: "fizik", label: "Fizik" },
  { id: "turkce", label: "TYT Türkçe" }
];

type DraftSubject = {
  id: string;
  subject: Exclude<Filter, "all">;
  title: string;
  count: number;
  duration: number;
  description: string;
  note: string;
  Icon: LucideIcon;
};

const draftSubjects: DraftSubject[] = [
  {
    id: "turkce",
    subject: "turkce",
    title: "TYT Türkçe Dil Bilgisi",
    count: 20,
    duration: 25,
    description: "Sözcükte yapı, sözcük türleri, fiiller, fiilimsiler, ses bilgisi, cümlenin ögeleri, cümle türleri ve anlatım bozuklukları.",
    note: "20 soruluk ilk paket hazır. Kaynak ve ikinci editoryal inceleme bekliyor.",
    Icon: BookOpen
  },
  {
    id: "fiilimsiler",
    subject: "turkce",
    title: "Fiilimsiler",
    count: 10,
    duration: 15,
    description: "İsim-fiil (-ma/-me, -mak/-mek, -ış/-iş/-uş/-üş), sıfat-fiil (-an/-en, -ası/-esi, -maz/-mez, -ar/-er, -dik, -ecek, -miş) ve zarf-fiil (-ıp/-ip, -arak/-erek, -ınca/-ince, -ken, -madan/-meden, -dıkça vb.) ayrımları.",
    note: "MEB materyalindeki ek ve kullanım kurallarıyla kaynak kontrolü yapıldı; ikinci editoryal inceleme bekliyor.",
    Icon: BookOpen
  },
  {
    id: "tarih",
    subject: "tarih",
    title: "Tarih",
    count: 20,
    duration: 25,
    description: "Tarihsel kaynak, İlk Türk devletleri, Türk-İslam tarihi, Osmanlı yenileşmesi ve yakın dönem konularından özgün sorular.",
    note: "Soru paketi hazır. Kaynak ve ikinci editoryal inceleme bekliyor.",
    Icon: Landmark
  },
  {
    id: "fizik",
    subject: "fizik",
    title: "Fizik",
    count: 20,
    duration: 30,
    description: "Hareket, kuvvet, enerji, momentum, elektrik, manyetizma, dalgalar, optik ve modern fizik başlıklarından özgün sorular.",
    note: "Soru paketi hazır. Kaynak ve ikinci editoryal inceleme bekliyor.",
    Icon: Atom
  }
];

function normalizeDirectorySearch(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC")
    .replace(/[âá]/g, "a").replace(/î/g, "i").replace(/û/g, "u")
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/\s+/g, " ").trim();
}

function matchesDirectorySearch(value: string, query: string) {
  if (!query) return true;
  const normalized = normalizeDirectorySearch(value);
  if (normalized.includes(query)) return true;
  const terms = query.split(" ").filter(Boolean);
  return terms.length > 1 && terms.every((term) => normalized.includes(term));
}

function subjectOf(quiz: Quiz): Filter {
  const topicTitles = Array.isArray(quiz.topics)
    ? quiz.topics.map((topic) => topic.title ?? "")
    : [quiz.topics?.title ?? ""];
  const haystack = normalizeDirectorySearch([quiz.title, ...topicTitles].join(" "));
  if (haystack.includes("tarih")) return "tarih";
  if (haystack.includes("fizik")) return "fizik";
  if (haystack.includes("turkce")) return "turkce";
  return "edebiyat";
}

export function TestDirectory({ quizzes }: { quizzes: Quiz[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = normalizeDirectorySearch(query);

  const visibleQuizzes = useMemo(() => quizzes.filter((quiz) => {
    const subject = subjectOf(quiz);
    const matchesFilter = filter === "all" || filter === subject;
    const topicTitles = Array.isArray(quiz.topics)
      ? quiz.topics.map((topic) => topic.title ?? "")
      : [quiz.topics?.title ?? ""];
    const matchesQuery = matchesDirectorySearch(
      [quiz.title, quiz.slug, quiz.description ?? "", ...topicTitles].join(" "),
      normalizedQuery
    );
    return matchesFilter && matchesQuery;
  }), [filter, normalizedQuery, quizzes]);

  const visibleDrafts = useMemo(() => draftSubjects.filter((item) => {
    const matchesFilter = filter === "all" || filter === item.subject;
    const matchesQuery = matchesDirectorySearch(
      [item.title, item.description, item.note].join(" "),
      normalizedQuery
    );
    return matchesFilter && matchesQuery;
  }), [filter, normalizedQuery]);

  const counts = useMemo(() => {
    const published = {
      all: quizzes.length,
      edebiyat: quizzes.filter((quiz) => subjectOf(quiz) === "edebiyat").length,
      tarih: quizzes.filter((quiz) => subjectOf(quiz) === "tarih").length,
      fizik: quizzes.filter((quiz) => subjectOf(quiz) === "fizik").length,
      turkce: quizzes.filter((quiz) => subjectOf(quiz) === "turkce").length
    };
    const drafts = {
      all: draftSubjects.length,
      edebiyat: draftSubjects.filter((item) => item.subject === "edebiyat").length,
      tarih: draftSubjects.filter((item) => item.subject === "tarih").length,
      fizik: draftSubjects.filter((item) => item.subject === "fizik").length,
      turkce: draftSubjects.filter((item) => item.subject === "turkce").length
    };
    return {
      all: published.all + drafts.all,
      edebiyat: published.edebiyat + drafts.edebiyat,
      tarih: published.tarih + drafts.tarih,
      fizik: published.fizik + drafts.fizik,
      turkce: published.turkce + drafts.turkce
    };
  }, [quizzes]);

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <label htmlFor="quiz-search" className="mb-2 block text-xs font-bold uppercase tracking-[.14em] text-slate-500">Test ve deneme ara</label>
        <div className="flex h-12 items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
          <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
          <input
            id="quiz-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Örn. Tanzimat, fiilimsiler, fizik..."
            aria-label="Test, ders ve konu ara"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Aramayı temizle" className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-violet-700 dark:hover:bg-slate-800">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Ders filtresi">
          {filters.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              aria-pressed={filter === item.id}
              className={filter === item.id
                ? "rounded-full bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm"
                : "rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-violet-300 hover:text-violet-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"}
            >
              {item.label}
              <span className={filter === item.id ? "ml-2 text-violet-100" : "ml-2 text-slate-400"}>{counts[item.id]}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800">
          <span>Sayılar yayındaki testleri ve incelemedeki taslak paketleri birlikte gösterir.</span>
          <span>{visibleQuizzes.length} yayında · {visibleDrafts.length} incelemede</span>
        </div>
      </div>

      {visibleDrafts.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-amber-600" aria-hidden="true" />
            <h2 className="text-sm font-bold uppercase tracking-[.12em] text-slate-600 dark:text-slate-300">Yeni dersler · inceleme aşamasında</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {visibleDrafts.map(({ id, title, count, duration, description, note, Icon }) => (
              <article key={id} className="rounded-3xl border border-dashed border-amber-300 bg-amber-50/70 p-5 dark:border-amber-900 dark:bg-amber-950/20">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-amber-700 shadow-sm dark:bg-slate-900 dark:text-amber-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-900/50 dark:text-amber-200">İnceleme bekliyor</span>
                </div>
                <h3 className="mt-4 text-xl font-extrabold text-slate-900 dark:text-white">{title} Soru Paketi</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <span>{count} özgün taslak soru</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {duration} dk hedef süre</span>
                </div>
                <p className="mt-4 border-t border-amber-200 pt-3 text-xs leading-5 text-amber-900 dark:border-amber-900 dark:text-amber-200">{note} Bu sorular editoryal onay tamamlanmadan test motorunda açılmaz.</p>
              </article>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-bold uppercase tracking-[.12em] text-slate-600 dark:text-slate-300">Yayındaki testler ve denemeler</h2>
          <span className="text-xs text-slate-500">{visibleQuizzes.length} kayıt</span>
        </div>
        {visibleQuizzes.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {visibleQuizzes.map((quiz) => {
              const subject = subjectOf(quiz);
              const questionCount = quiz.quiz_questions?.[0]?.count ?? 0;
              const difficulty = quiz.difficulty_distribution ?? { easy: 0, medium: 0, hard: 0 };
              const difficultyTotal = difficulty.easy + difficulty.medium + difficulty.hard;
              const Icon = subject === "tarih" ? Landmark : subject === "fizik" ? Atom : BookOpen;
              return (
                <article key={quiz.id} className="group flex min-h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-700 dark:bg-violet-400/10 dark:text-violet-300"><Icon className="h-5 w-5" /></span>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">Yayında</span>
                  </div>
                  <h3 className="mt-4 text-lg font-extrabold leading-snug text-slate-900 dark:text-white">{quiz.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{quiz.description}</p>
                  <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500 dark:border-slate-800">
                    <span>{subject === "edebiyat" ? "Edebiyat" : subject === "tarih" ? "Tarih" : subject === "fizik" ? "Fizik" : "TYT Türkçe"}</span>
                    <span>{questionCount} soru</span>
                    <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{quiz.duration_minutes} dk</span>
                    <span>{quiz.kind === "deneme" ? "Deneme" : "Konu testi"}</span>
                  </div>
                  <div className="mt-4 space-y-2" aria-label="Soru zorluk dağılımı">
                    {difficultyTotal > 0 ? (
                      <>
                        <div
                          className="flex h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
                          role="img"
                          aria-label={`Kolay ${difficulty.easy}, orta ${difficulty.medium}, zor ${difficulty.hard} soru`}
                        >
                          <span className="bg-emerald-400" style={{ width: `${(difficulty.easy / difficultyTotal) * 100}%` }} />
                          <span className="bg-amber-400" style={{ width: `${(difficulty.medium / difficultyTotal) * 100}%` }} />
                          <span className="bg-rose-400" style={{ width: `${(difficulty.hard / difficultyTotal) * 100}%` }} />
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          <span>Kolay {difficulty.easy}</span>
                          <span>Orta {difficulty.medium}</span>
                          <span>Zor {difficulty.hard}</span>
                        </div>
                      </>
                    ) : (
                      <p className="text-xs text-slate-400">Zorluk dağılımı henüz alınamadı.</p>
                    )}
                  </div>
                  <Link href={`/testler/${quiz.slug}`} className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-violet-600 px-4 text-sm font-bold text-white transition hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2">
                    Teste başla
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
            Aramana uygun yayındaki test bulunamadı.
          </div>
        )}
      </div>
    </section>
  );
}
