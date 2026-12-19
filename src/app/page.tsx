import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  BookText,
  ExternalLink,
  CheckCircle2,
  ClipboardList,
  Dna,
  Flame,
  FlaskConical,
  Gamepad2,
  Lightbulb,
  LibraryBig,
  Swords,
  Target,
  Trophy
} from "lucide-react";
import { getHomeData } from "@/lib/queries";
import { getCurrentUser } from "@/lib/auth";
import { APPWRITE_DATABASE_ID, createAppwritePublicClient, createAppwriteSessionClient, getAppwriteSessionSecret } from "@/lib/appwrite/server";
import { Query, TablesDB } from "node-appwrite";

type Tile = {
  href: string;
  title: string;
  description: string;
  eyebrow: string;
  art: string;
  icon: React.ComponentType<{ className?: string }>;
  tone: "violet" | "blue" | "amber" | "rose" | "green" | "indigo";
};

const studentTiles: Tile[] = [
  { href: "/sozluk", title: "Edebiyat Sözlüğü", description: "Edebiyat terimlerini ve kavramları keşfet", eyebrow: "KAVRAMLAR", art: "📖", icon: BookText, tone: "green" },
  { href: "/yazim-rehberi", title: "Doğru Yazım", description: "1.500 kelime, TDK anlamları ve karıştırılanlar", eyebrow: "SÖZ VARLIĞI", art: "🔤", icon: BookOpen, tone: "indigo" },
  { href: "/konular", title: "Dersler", description: "Edebiyat konu anlatımları", eyebrow: "ÖĞREN", art: "📚", icon: BookOpen, tone: "blue" },
  { href: "/fizik", title: "Fizik", description: "2027 TYT ve AYT fizik özetleri, konu anlatımları ve okuma modu", eyebrow: "FEN BİLİMLERİ", art: "⚛️", icon: Atom, tone: "indigo" },
  { href: "/biyoloji", title: "Biyoloji", description: "TYT ve AYT biyoloji konu haritaları, MEB temaları ve tam ekran okuma", eyebrow: "FEN BİLİMLERİ", art: "🧬", icon: Dna, tone: "green" },
  { href: "/kimya", title: "Kimya", description: "MEB kapsamına göre TYT ve AYT kimya konu anlatımları ve örnekler", eyebrow: "FEN BİLİMLERİ", art: "🧪", icon: FlaskConical, tone: "blue" },
  { href: "/testler", title: "Testler", description: "Süreli testlerle bilgini ölç", eyebrow: "ÖLÇ", art: "📝", icon: ClipboardList, tone: "violet" },
  { href: "/yanlislarim", title: "Hatalarım", description: "Yanlış sorularını yeniden çöz", eyebrow: "TEKRAR", art: "🧩", icon: CheckCircle2, tone: "amber" },
  { href: "/oyunlar/duello", title: "Düello", description: "Bilgini arkadaşlarınla yarıştır", eyebrow: "YARIŞ", art: "⚔️", icon: Swords, tone: "rose" }
];

const extraTiles: Tile[] = [
  { href: "/oyunlar", title: "Oyunlar", description: "Eğlenerek tekrar et", eyebrow: "PEKİŞTİR", art: "🎮", icon: Gamepad2, tone: "blue" }
];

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

export default async function HomePage() {
  const current = await getCurrentUser();
  const { stats, latestTopics, featuredQuizzes } = await getHomeData();

  if (!current) {
    return (
      <LearningHub
        displayName={null}
        publicStats={stats}
        topicTotal={stats.topics}
        attemptTotal={0}
        completedTopics={0}
        streak={0}
        activeDays={0}
        latestTopics={latestTopics}
        featuredQuizzes={featuredQuizzes}
      />
    );
  }

  const secret = await getAppwriteSessionSecret();
  if (!secret) {
    return (
      <LearningHub
        displayName={current.profile?.display_name || "Öğrenci"}
        topicTotal={stats.topics}
        attemptTotal={0}
        completedTopics={0}
        streak={0}
        activeDays={0}
        latestTopics={latestTopics}
        featuredQuizzes={featuredQuizzes}
      />
    );
  }

  const tables = new TablesDB(createAppwriteSessionClient(secret));
  const userId = current.user.id;
  const [attemptResponse, progressResponse, activityResponse] = await Promise.all([
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "quiz_attempts", queries: [Query.equal("user_id", userId), Query.orderDesc("completed_at"), Query.limit(100)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "topic_progress", queries: [Query.equal("user_id", userId), Query.limit(100)] }),
    tables.listRows({ databaseId: APPWRITE_DATABASE_ID, tableId: "activity_days", queries: [Query.equal("user_id", userId), Query.orderDesc("activity_date"), Query.limit(370)] }),
  ]);

  const attempts = await Promise.all((attemptResponse.rows ?? []).slice(0, 4).map(async (attempt: any) => {
    let quiz: any = null;
    try {
      quiz = await new TablesDB(createAppwritePublicClient()).getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "tests", rowId: attempt.test_id });
    } catch {}
    return { ...attempt, quizzes: quiz ? { title: quiz.title, slug: quiz.$id } : null, finished_at: attempt.completed_at };
  }));

  const progressRows = await Promise.all((progressResponse.rows ?? []).map(async (progress: any) => {
    let topic: any = null;
    try {
      topic = await new TablesDB(createAppwritePublicClient()).getRow({ databaseId: APPWRITE_DATABASE_ID, tableId: "topics", rowId: progress.topic_id });
    } catch {}
    return { ...progress, status: progress.status, topics: topic ? { title: topic.title, slug: topic.slug } : null, last_viewed_at: progress.last_studied_at };
  }));

  const activityDays = (activityResponse.rows ?? []).map((item: any) => String(item.activity_date));
  const activitySet = new Set(activityDays);
  const today = turkeyDate(new Date());
  let cursor = activitySet.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activitySet.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }

  return (
    <LearningHub
      displayName={current.profile?.display_name || "Öğrenci"}
      publicStats={stats}
      topicTotal={stats.topics}
      attemptTotal={attemptResponse.total ?? attempts.length}
      completedTopics={progressRows.filter((item: any) => item.status === "completed").length}
      streak={streak}
      activeDays={activitySet.size}
      attempts={attempts}
      progressRows={progressRows}
      latestTopics={latestTopics}
      featuredQuizzes={featuredQuizzes}
    />
  );
}

function LearningHub({
  displayName,
  publicStats,
  topicTotal,
  attemptTotal,
  completedTopics,
  streak,
  activeDays,
  attempts = [],
  progressRows = [],
  latestTopics,
  featuredQuizzes
}: {
  displayName: string | null;
  publicStats?: { topics: number; authors: number; works: number; questions: number };
  topicTotal: number;
  attemptTotal: number;
  completedTopics: number;
  streak: number;
  activeDays: number;
  attempts?: any[];
  progressRows?: any[];
  latestTopics: any[];
  featuredQuizzes: any[];
}) {
  const signedIn = Boolean(displayName);
  const firstName = displayName?.trim().split(/\s+/)[0] || "Öğrenci";
  const initial = firstName.charAt(0).toLocaleUpperCase("tr-TR") || "A";
  const topicProgress = topicTotal ? Math.min(100, Math.round((completedTopics / topicTotal) * 100)) : 0;

  const inProgressRow = progressRows.find((item) => item.status === "in_progress") ?? progressRows[0] ?? null;
  const activeTopic = inProgressRow
    ? (Array.isArray(inProgressRow.topics) ? inProgressRow.topics[0] : inProgressRow.topics)
    : null;
  const latestAttempt = attempts[0] ?? null;
  const latestQuiz = latestAttempt
    ? (Array.isArray(latestAttempt.quizzes) ? latestAttempt.quizzes[0] : latestAttempt.quizzes)
    : null;

  return (
    <div className="mx-auto max-w-6xl space-y-5 pb-8 sm:space-y-7">
      <section className="dashboard-welcome relative overflow-hidden rounded-[1.65rem] border border-violet-100 bg-gradient-to-br from-[#faf8ff] via-white to-[#f0f8ff] p-4 shadow-[0_18px_55px_-38px_rgba(91,65,180,.38)] dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 sm:p-6">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-violet-200/70 shadow-[0_0_0_18px_rgba(139,92,246,.035),0_0_0_38px_rgba(139,92,246,.025)] dark:border-violet-400/10" />
        <div className="relative flex items-center gap-3.5 sm:gap-5">
          <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[1.25rem] bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 text-2xl font-black text-white shadow-xl shadow-violet-700/20 sm:h-20 sm:w-20 sm:text-3xl">
            {signedIn ? initial : <LibraryBig className="h-8 w-8" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300 sm:text-[10px]">NETROTA · ÇALIŞMA ALANI</p>
            <h1 className="mt-1.5 text-xl font-black tracking-tight text-slate-950 dark:text-white sm:text-2xl">
              {signedIn ? "Hoş geldin, " + firstName + "!" : "Bugün ne çalışmak istersin?"}
            </h1>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300 sm:text-sm">
              {signedIn ? "Çalışma alanların ve ilerlemen burada." : "Ders içeriklerine, testlere ve çalışma araçlarına buradan ulaş."}
            </p>
          </div>
          {signedIn ? (
            <Link href="/panel" aria-label="Hesabım" className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-violet-200 bg-white/90 text-violet-700 shadow-sm transition hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-200">
              <Trophy className="h-[18px] w-[18px]" />
            </Link>
          ) : (
            <Link href="/giris" className="relative z-10 rounded-xl border border-violet-200 bg-white/90 px-3 py-2 text-xs font-extrabold text-violet-700 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-violet-200">
              Giriş yap
            </Link>
          )}
        </div>
      </section>

      {signedIn ? (
        <section className="grid grid-cols-3 gap-2 sm:gap-3">
          <MiniMetric title="Günlük seri" value={streak + " gün"} detail={activeDays + " aktif gün kaydedildi"} icon={<Flame className="h-4 w-4" />} tone="orange" />
          <MiniMetric title="Konu ilerlemesi" value={completedTopics + "/" + topicTotal} icon={<BookOpen className="h-4 w-4" />} tone="green" />
          <MiniMetric title="Çözülen test" value={attemptTotal.toLocaleString("tr-TR")} icon={<Target className="h-4 w-4" />} tone="violet" />
        </section>
      ) : (
        <section className="grid grid-cols-4 gap-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
          <PublicMetric label="Konu" value={publicStats?.topics} />
          <PublicMetric label="Yazar" value={publicStats?.authors} />
          <PublicMetric label="Eser" value={publicStats?.works} />
          <PublicMetric label="Soru" value={publicStats?.questions} />
        </section>
      )}

      <section className="space-y-3">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[9px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300">HIZLI ERİŞİM</p>
            <h2 className="mt-1 text-lg font-black tracking-tight sm:text-xl">Çalışma alanlarını seç</h2>
          </div>
          {signedIn && <Link href="/istatistikler" className="text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300">İstatistiklerim <ArrowRight className="ml-1 inline h-3 w-3" /></Link>}
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {studentTiles.map((tile) => <DashboardTile key={tile.href} tile={tile} />)}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          {extraTiles.map((tile) => <CompactTile key={tile.href} tile={tile} />)}
        </div>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5" aria-label="Türk Dil Kurumu sözlükleri">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[9px] font-black tracking-[.16em] text-violet-700 dark:text-violet-300">RESMÎ DİL KAYNAKLARI</p>
            <h2 className="mt-1 text-base font-black tracking-tight">TDK sözlükleri</h2>
            <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500 dark:text-slate-400">Güncel Türkçe Sözlük yanında atasözleri, deyimler, ağız söz varlığı, tarihî söz varlığı ve terim kaynaklarına da ulaş.</p>
          </div>
          <a href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 hover:underline dark:text-violet-300">Tüm sözlükleri aç <ExternalLink className="h-3 w-3" /></a>
        </div>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <a href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-violet-950/30">
            <span><span className="block">Güncel Türkçe Sözlük</span><span className="mt-1 block text-[10px] font-normal text-slate-500">Kelime ve anlam arama</span></span><ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
          <a href="https://sozluk.gov.tr/atas%C3%B6zleri" target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-violet-950/30">
            <span><span className="block">Atasözleri ve Deyimler</span><span className="mt-1 block text-[10px] font-normal text-slate-500">Kalıplaşmış söz varlığı</span></span><ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
          <a href="https://turkterm.tdk.gov.tr/" target="_blank" rel="noreferrer" className="flex min-h-14 items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-bold text-slate-800 transition hover:border-violet-300 hover:bg-violet-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-violet-950/30">
            <span><span className="block">Türk Dilleri Terim Bankası</span><span className="mt-1 block text-[10px] font-normal text-slate-500">Terim ve kavram arama</span></span><ExternalLink className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>
        <p className="mt-2 text-[10px] leading-4 text-slate-500 dark:text-slate-400">Tarama, Derleme, Köken Bilgisi ve Bilim-Sanat Terimleri gibi diğer TDK sözlükleri için ana TDK portalındaki sözlük seçimini kullanabilirsin.</p>
      </section>

      {signedIn ? (
        <>
          <section className="dashboard-continue flex items-center gap-3 rounded-2xl border border-sky-100 bg-gradient-to-r from-sky-50 to-violet-50 p-4 dark:border-slate-700 dark:from-slate-900 dark:to-violet-950/20 sm:p-5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm dark:bg-slate-800 dark:text-sky-200">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">KALDIĞIN YERDEN</p>
              <p className="mt-1 truncate text-sm font-extrabold sm:text-base">{activeTopic?.title ?? (latestQuiz?.title ? "Son testine dön" : "İlk konunu seç")}</p>
              <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                {activeTopic?.title ? (inProgressRow?.status === "completed" ? "Konuyu tekrar aç" : "Konu çalışmana devam et") : latestQuiz?.title ? "Son testini yeniden çöz" : "İlk çalışma adımını başlat"}
              </p>
            </div>
            <Link
              href={activeTopic?.slug ? "/konular/" + activeTopic.slug : latestQuiz?.slug ? "/testler/" + latestQuiz.slug : "/konular"}
              aria-label="Kaldığın yerden devam et"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-700 text-white shadow-md transition hover:bg-sky-800"
            >
              <ArrowRight className="h-4 w-4" />
            </Link>
          </section>

          <section className="grid gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div><p className="text-[9px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">SON DENEMELER</p><h2 className="mt-1 text-sm font-black">Test geçmişin</h2></div>
                <Link href="/testler" className="text-[10px] font-bold text-violet-700 dark:text-violet-300">Tüm testler</Link>
              </div>
              {attempts.length ? (
                <div className="mt-3 space-y-2.5">
                  {attempts.slice(0, 2).map((attempt: any) => {
                    const quiz = Array.isArray(attempt.quizzes) ? attempt.quizzes[0] : attempt.quizzes;
                    const total = (attempt.correct_count ?? 0) + (attempt.wrong_count ?? 0) + (attempt.blank_count ?? 0);
                    return (
                      <div key={attempt.id} className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                        <p className="min-w-0 flex-1 truncate text-xs font-bold">{quiz?.title ?? "Test"}</p>
                        <span className="shrink-0 text-xs font-black tabular-nums">{Number(attempt.net ?? 0).toFixed(2)} net</span>
                        <span className="shrink-0 text-[9px] text-slate-500">{attempt.correct_count}/{total}</span>
                      </div>
                    );
                  })}
                </div>
              ) : <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">İlk testini çözdüğünde sonuçların burada görünecek.</p>}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between gap-2">
                <div><p className="text-[9px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">KONU İLERLEMEN</p><h2 className="mt-1 text-sm font-black">Çalıştığın konular</h2></div>
                <span className="text-[10px] font-bold text-slate-500">{completedTopics}/{topicTotal}</span>
              </div>
              {progressRows.length ? (
                <div className="mt-3 space-y-2">
                  {progressRows.slice(0, 2).map((row: any, index: number) => {
                    const topic = Array.isArray(row.topics) ? row.topics[0] : row.topics;
                    if (!topic?.slug) return null;
                    return (
                      <Link key={topic.slug} href={"/konular/" + topic.slug} className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-slate-800">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-xs font-black text-violet-700 dark:bg-violet-400/15 dark:text-violet-200">{row.status === "completed" ? "✓" : index + 1}</span>
                        <span className="min-w-0 flex-1 truncate text-xs font-bold">{topic.title}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                      </Link>
                    );
                  })}
                </div>
              ) : <p className="mt-3 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">Bir konu açtığında ilerlemen burada listelenecek.</p>}
            </div>
          </section>
        </>
      ) : (
        <section className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-4 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900">
            <p className="text-[9px] font-black tracking-[.15em] text-violet-700 dark:text-violet-300">YENİ BAŞLAYANLAR İÇİN</p>
            <h2 className="mt-1 text-base font-black">Konu özetleriyle başla</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">Önce kısa özetleri incele, ardından testlerle öğrendiklerini kontrol et.</p>
            <Link href="/ozetler" className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-violet-700 dark:text-violet-300">Özetlere git <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-gradient-to-br from-sky-50 to-white p-4 dark:border-slate-800 dark:from-slate-900 dark:to-slate-900">
            <p className="text-[9px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">KİŞİSEL İLERLEME</p>
            <h2 className="mt-1 text-base font-black">Çalışmanı kaydet</h2>
            <p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">Hesap oluşturarak test geçmişini, konu ilerlemeni ve yanlışlarını sakla.</p>
            <Link href="/kayit" className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold text-sky-700 dark:text-sky-300">Ücretsiz kayıt ol <ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
        </section>
      )}

      <footer className="pb-2 text-center text-[10px] font-medium text-slate-400">
        NetRota · TYT ve AYT için ders ve çalışma araçları
      </footer>
    </div>
  );
}

function DashboardTile({ tile }: { tile: Tile }) {
  const Icon = tile.icon;
  return (
    <Link href={tile.href} className={"dashboard-launch-tile dashboard-tone-" + tile.tone + " group relative flex aspect-[1.06/1] min-h-[148px] flex-col justify-between overflow-hidden rounded-[1.35rem] border p-3.5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-[.985] sm:min-h-[190px] sm:p-5"}>
      <div aria-hidden="true" className="absolute -right-6 -top-7 h-24 w-24 rounded-full border border-current opacity-[.09] shadow-[0_0_0_12px_currentColor,0_0_0_24px_currentColor]" />
      <div className="relative flex items-start justify-between gap-2">
        <span className="dashboard-tile-art">{tile.art}</span>
        <span className="dashboard-tile-icon"><Icon className="h-4 w-4" /></span>
      </div>
      <div className="relative">
        <p className="mb-1 text-[8px] font-black tracking-[.17em] opacity-60 sm:text-[9px]">{tile.eyebrow}</p>
        <h3 className="text-base font-black leading-tight tracking-tight sm:text-xl">{tile.title}</h3>
        <p className="mt-1 text-[10px] font-medium leading-4 opacity-75 sm:text-xs">{tile.description}</p>
      </div>
      <span className="absolute bottom-3.5 right-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/70 shadow-sm transition group-hover:translate-x-0.5 dark:bg-slate-950/25 sm:bottom-5 sm:right-5">
        <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </Link>
  );
}

function CompactTile({ tile }: { tile: Tile }) {
  const Icon = tile.icon;
  return (
    <Link href={tile.href} className="flex min-h-[62px] items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm transition hover:border-violet-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <span className={"flex h-9 w-9 shrink-0 items-center justify-center rounded-lg dashboard-icon-" + tile.tone}>
        <Icon className="h-[18px] w-[18px]" />
      </span>
      <span className="min-w-0 flex-1"><span className="block text-xs font-extrabold">{tile.title}</span><span className="mt-0.5 block truncate text-[9px] text-slate-500 dark:text-slate-400">{tile.description}</span></span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
    </Link>
  );
}

function MiniMetric({ title, value, detail, icon, tone }: { title: string; value: string; detail?: string; icon: React.ReactNode; tone: "orange" | "green" | "violet" }) {
  const toneClass = tone === "orange" ? "text-orange-600 bg-orange-50 dark:bg-orange-400/10 dark:text-orange-200" : tone === "green" ? "text-emerald-700 bg-emerald-50 dark:bg-emerald-400/10 dark:text-emerald-200" : "text-violet-700 bg-violet-50 dark:bg-violet-400/10 dark:text-violet-200";
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-200 bg-white p-2.5 dark:border-slate-800 dark:bg-slate-900 sm:p-3">
      <span className={"flex h-8 w-8 shrink-0 items-center justify-center rounded-lg " + toneClass}>{icon}</span>
      <span className="min-w-0"><span className="block truncate text-[9px] font-semibold text-slate-500 dark:text-slate-400">{title}</span><span className="mt-0.5 block truncate text-sm font-black tabular-nums sm:text-base">{value}</span>{detail && <span className="mt-0.5 block truncate text-[8px] text-slate-400">{detail}</span>}</span>
    </div>
  );
}

function PublicMetric({ label, value }: { label: string; value?: number }) {
  return (
    <div className="min-w-0 text-center">
      <p className="truncate text-lg font-black tabular-nums text-slate-900 dark:text-white sm:text-xl">{value === undefined ? "—" : value.toLocaleString("tr-TR")}</p>
      <p className="mt-0.5 truncate text-[9px] font-semibold text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}
