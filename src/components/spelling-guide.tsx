"use client";

import { useMemo, useState } from "react";
import { Search, Check, X, BookOpen, Sparkles, ExternalLink } from "lucide-react";

type Entry = {
  category: "Bağlaçlar" | "Ekler" | "Bitişik / ayrı" | "Sık karıştırılan";
  correct: string;
  commonWrong?: string;
  explanation: string;
  example?: string;
  keywords?: string;
};

const entries: Entry[] = [
  { category: "Bağlaçlar", correct: "Ben de geleceğim.", commonWrong: "Ben'de geleceğim.", explanation: "Bağlaç olan de/da, “dahi, bile” anlamı katar ve ayrı yazılır. Önündeki kelimeye kesme işaretiyle bağlanmaz.", example: "Sen de bizimle gel. / Kitabı da çantaya koy." },
  { category: "Bağlaçlar", correct: "Gidip de görmelisin.", commonWrong: "Gidip te görmelisin.", explanation: "Bağlaç olan de/da hiçbir zaman te/ta biçimine dönüşmez; ayrı yazılır.", example: "Güç de olsa denemelisin." },
  { category: "Ekler", correct: "Evde kaldım.", commonWrong: "Ev de kaldım.", explanation: "Bulunma hâli eki -da/-de/-ta/-te kelimeye bitişik yazılır. Ünsüz uyumuna göre -ta/-te olabilir.", example: "Sınıfta, sokakta, okulda, işte." },
  { category: "Bağlaçlar", correct: "Ya da", commonWrong: "Yada", explanation: "“Ya da” bağlacı ayrı yazılır.", example: "Bugün ya da yarın görüşürüz." },
  { category: "Bağlaçlar", correct: "Biliyorum ki başaracaksın.", commonWrong: "Biliyorumki başaracaksın.", explanation: "Bağlaç olan ki, cümleleri veya yargıları birbirine bağladığında genellikle ayrı yazılır.", example: "Demek ki doğru düşünmüşüz. / Kaldı ki bunu daha önce konuşmuştuk." },
  { category: "Bağlaçlar", correct: "Oysaki", commonWrong: "Oysa ki", explanation: "Kalıplaşmış bağlaçlardan oysaki bitişik yazılır.", example: "Oysaki her şey çok güzel başlamıştı." },
  { category: "Bağlaçlar", correct: "Mademki", commonWrong: "Madem ki", explanation: "Mademki, bağlaç olan ki'nin bitişik yazıldığı kalıplaşmış örneklerdendir.", example: "Mademki karar verdin, çalışmaya başla." },
  { category: "Bağlaçlar", correct: "Sanki", commonWrong: "San ki", explanation: "Sanki kalıplaşmış biçimde bitişik yazılır.", example: "Sanki az önce buradaydı." },
  { category: "Bağlaçlar", correct: "Belki", commonWrong: "Bel ki", explanation: "Belki bitişik yazılan kalıplaşmış örneklerdendir.", example: "Belki yarın uğrarım." },
  { category: "Bağlaçlar", correct: "Çünkü", commonWrong: "Çün ki", explanation: "Çünkü bitişik yazılır; bağlaç olan ki'nin kalıplaşmış örneklerindendir.", example: "Gelemedim çünkü hastaydım." },
  { category: "Bağlaçlar", correct: "Hâlbuki", commonWrong: "Hâl bu ki", explanation: "Hâlbuki bitişik yazılır. Güncel yazımda şapka işaretine de dikkat edilir.", example: "Hâlbuki seni beklemiştik." },
  { category: "Bağlaçlar", correct: "Meğerki", commonWrong: "Meğer ki", explanation: "Meğerki, bitişik yazılan kalıplaşmış bağlaç örneklerindendir.", example: "Meğerki başka bir çözüm bulasın." },
  { category: "Ekler", correct: "Masadaki kitap", commonWrong: "Masada ki kitap", explanation: "İsimlere gelerek yer, zaman veya benzerlik ilgisi kuran -ki eki bitişik yazılır.", example: "Evdeki hesap, dünkü maç, yarınki toplantı." },
  { category: "Ekler", correct: "Gelecek misin?", commonWrong: "Gelecekmisin?", explanation: "Soru eki mı/mi/mu/mü ayrı yazılır. Soru ekinden sonra gelen kişi veya zaman eki ise ona bitişir.", example: "Biliyor muyuz? / Güzelmiş mi? / Okuyor musunuz?" },
  { category: "Bitişik / ayrı", correct: "Birçok", commonWrong: "Bir çok", explanation: "Birçok belirsizlik sıfatı gelenekleşmiş olarak bitişik yazılır.", example: "Birçok öğrenci bu konuyu tekrar etti." },
  { category: "Bitişik / ayrı", correct: "Birkaç", commonWrong: "Bir kaç", explanation: "Birkaç bitişik yazılır.", example: "Birkaç gün sonra yeniden dene." },
  { category: "Bitişik / ayrı", correct: "Hiçbir", commonWrong: "Hiç bir", explanation: "Hiçbir bitişik yazılır. Ardından gelen şey sözcüğü ise ayrı kalır.", example: "Hiçbir şey söylemedi." },
  { category: "Bitişik / ayrı", correct: "Herhangi", commonWrong: "Her hangi", explanation: "Herhangi bitişik yazılır.", example: "Herhangi bir sorunda haber ver." },
  { category: "Bitişik / ayrı", correct: "Birtakım sorunlar", explanation: "“Bazı” anlamındaki birtakım bitişik yazılır. “Bir takım” ise bir ekip veya set anlatılıyorsa ayrı yazılır.", example: "Birtakım sorunlar çıktı. / Bir takım kurduk." },
  { category: "Bitişik / ayrı", correct: "Her şey", commonWrong: "Herşey", explanation: "Şey sözcüğü birçok birleşik ifadede ayrı yazılır.", example: "Her şey yolunda. / Bir şey soracağım. / Hiçbir şey unutma." },
  { category: "Bitişik / ayrı", correct: "Art arda", commonWrong: "Ardarda", explanation: "İkileme biçimindeki bu ifade ayrı yazılır.", example: "Soruları art arda çözdü." },
  { category: "Bitişik / ayrı", correct: "Peş peşe", commonWrong: "Peşpeşe", explanation: "İkilemeler ayrı yazılır.", example: "Peş peşe iki deneme yaptı." },
  { category: "Bitişik / ayrı", correct: "Baş başa", commonWrong: "Başbaşa", explanation: "İkileme yapısındaki bu söz ayrı yazılır.", example: "Konuyu baş başa konuşalım." },
  { category: "Bitişik / ayrı", correct: "Fark etmek", commonWrong: "Farketmek", explanation: "Yardımcı fiille kurulan birleşik fiilde ses düşmesi veya türemesi yoksa ayrı yazılır.", example: "Yanlışını fark etti." },
  { category: "Bitişik / ayrı", correct: "Affetmek", commonWrong: "Af etmek", explanation: "Birleşme sırasında ses düşmesi veya türemesi olan bazı yardımcı fiilli birleşik fiiller bitişik yazılır.", example: "Hatasını affetmek istedi." },
  { category: "Sık karıştırılan", correct: "Doküman", commonWrong: "Döküman", explanation: "Kelimenin doğru yazımında ilk ünlü o'dur: doküman.", keywords: "belge evrak" },
  { category: "Sık karıştırılan", correct: "Yalnız", commonWrong: "Yanlız", explanation: "Doğru yazım yalnızdır; “yanlız” biçimi yanlıştır.", keywords: "tek başına" },
  { category: "Sık karıştırılan", correct: "Herkes", commonWrong: "Herkez", explanation: "Kelimenin son sesi s'dir: herkes.", keywords: "bütün kişiler" },
  { category: "Sık karıştırılan", correct: "Orijinal", commonWrong: "Orjinal", explanation: "Doğru biçim orijinaldir; i harfi atlanmaz.", keywords: "özgün" },
  { category: "Sık karıştırılan", correct: "Sürpriz", commonWrong: "Süpriz", explanation: "Doğru yazım “sürpriz” biçimindedir; iki r harfi de korunur.", keywords: "beklenmedik" },
  { category: "Sık karıştırılan", correct: "Şoför", commonWrong: "Şöför", explanation: "Kelimenin doğru yazımı “şoför” biçimindedir; ilk ünlü o, ikinci ünlü ö'dür.", keywords: "araç kullanan" },
  { category: "Sık karıştırılan", correct: "Egzoz", commonWrong: "Eksoz", explanation: "Kelimenin doğru yazımı egzozdur.", keywords: "araç, gaz" },
  { category: "Sık karıştırılan", correct: "Eşofman", commonWrong: "Eşortman", explanation: "Doğru biçim eşofmandır.", keywords: "spor kıyafeti" },
  { category: "Sık karıştırılan", correct: "Kirpik", commonWrong: "Kiprik", explanation: "Doğru biçim kirpiktir; hece içindeki r harfinin yeri değişmez.", keywords: "göz" },
  { category: "Sık karıştırılan", correct: "Makine", commonWrong: "Makina", explanation: "Standart yazım makinedir.", keywords: "araç düzenek" },
  { category: "Sık karıştırılan", correct: "Poğaça", commonWrong: "Poğça", explanation: "Doğru biçim “poğaça”dır; g değil ğ kullanılır.", keywords: "yiyecek" },
  { category: "Sık karıştırılan", correct: "Aferin", commonWrong: "Aferim", explanation: "Doğru yazım aferindir.", keywords: "övgü" }
];

const categories = ["Tümü", "Bağlaçlar", "Ekler", "Bitişik / ayrı", "Sık karıştırılan"] as const;
type Category = typeof categories[number];

function normalize(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFC");
}

export function SpellingGuide() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("Tümü");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return entries.filter((entry) => {
      const matchesCategory = category === "Tümü" || entry.category === category;
      const text = normalize([entry.correct, entry.commonWrong ?? "", entry.explanation, entry.example ?? "", entry.keywords ?? ""].join(" "));
      return matchesCategory && (!q || text.includes(q));
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-indigo-50 p-5 dark:border-violet-900 dark:from-violet-950/30 dark:via-slate-900 dark:to-indigo-950/20 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-black uppercase tracking-[.16em] text-violet-700 dark:text-violet-300">Türkçe yazım çalışma alanı</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-slate-950 dark:text-white sm:text-3xl">Karıştırdığın yazımı anında bul.</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Kuralı oku, yanlış biçimi gör, doğru kullanımı örnek cümle içinde öğren. Arama; doğru yazımı, sık yapılan yanlışı ve açıklamayı birlikte tarar.</p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-violet-700 shadow-sm dark:bg-slate-800 dark:text-violet-300">
            <BookOpen className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-white px-3 py-2 text-violet-800 shadow-sm dark:bg-slate-800 dark:text-violet-200">Bağlaçlar</span>
          <span className="rounded-full bg-white px-3 py-2 text-violet-800 shadow-sm dark:bg-slate-800 dark:text-violet-200">Ekler</span>
          <span className="rounded-full bg-white px-3 py-2 text-violet-800 shadow-sm dark:bg-slate-800 dark:text-violet-200">Bitişik / ayrı</span>
          <span className="rounded-full bg-white px-3 py-2 text-violet-800 shadow-sm dark:bg-slate-800 dark:text-violet-200">Sık karıştırılan kelimeler</span>
        </div>
      </section>

      <section className="grid gap-3 lg:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-extrabold"><span className="rounded-lg bg-emerald-50 p-2 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">de / da</span> Bağlaç mı, ek mi?</div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><strong>Bağlaçsa ayrı:</strong> “Ben de geldim.” <strong>Bulunma ek işlemiyse bitişik:</strong> “Evde kaldım.” Bağlaç olan de/da, ta/te biçimine dönüşmez ve kesmeyle ayrılmaz.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-extrabold"><span className="rounded-lg bg-sky-50 p-2 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300">ki</span> Bağlaç mı, ek mi?</div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300"><strong>Bağlaç genellikle ayrı:</strong> “Biliyorum ki…” <strong>Ek bitişik:</strong> “evdeki”. Kalıplaşan bitişik örnekleri: belki, çünkü, hâlbuki, mademki, meğerki, oysaki, sanki.</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-sm font-extrabold"><span className="rounded-lg bg-amber-50 p-2 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">mı / mi</span> Soru eki</div>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Soru eki ayrı yazılır: “Gelecek misin?” Kendinden sonra ek alırsa soru ekine bitişir: “Geliyor muyuz?”, “Gelecek miydi?”</p>
        </article>
      </section>

      <section className="space-y-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
          <label htmlFor="spelling-search" className="mb-2 block text-xs font-black uppercase tracking-[.14em] text-slate-500">Yazım kuralı veya kelime ara</label>
          <div className="flex h-12 items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 focus-within:border-violet-400 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-slate-700 dark:bg-slate-950">
            <Search className="h-5 w-5 shrink-0 text-violet-500" aria-hidden="true" />
            <input id="spelling-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Örn. doküman, mademki, her şey, de/da..." className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" />
            {query && <button type="button" onClick={() => setQuery("")} className="rounded-lg px-2 py-1 text-xs font-bold text-violet-700 hover:bg-violet-50 dark:text-violet-300 dark:hover:bg-violet-400/10">Temizle</button>}
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Yazım kategorisi">
            {categories.map((item) => (
              <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={category === item ? "rounded-full bg-violet-600 px-3.5 py-2 text-xs font-bold text-white" : "rounded-full border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-violet-300 dark:border-slate-700 dark:text-slate-300"}>{item}</button>
            ))}
          </div>
          <p className="mt-3 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800"><strong className="text-slate-900 dark:text-white">{filtered.length}</strong> / {entries.length} kayıt gösteriliyor</p>
        </div>

        {filtered.length ? (
          <div className="grid gap-3 md:grid-cols-2">
            {filtered.map((entry) => (
              <article key={entry.correct + entry.category} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{entry.category}</span>
                  {entry.commonWrong && <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-300">Sık yapılan yazım hatası</span>}
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300"><Check className="h-4 w-4" /></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Doğru kullanım</p>
                    <p className="mt-1 font-extrabold text-slate-950 dark:text-white">{entry.correct}</p>
                  </div>
                </div>
                {entry.commonWrong && (
                  <div className="mt-3 flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-700 dark:bg-rose-400/10 dark:text-rose-300"><X className="h-4 w-4" /></span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wide text-rose-700 dark:text-rose-300">Yanlış / önerilmeyen biçim</p>
                      <p className="mt-1 text-sm font-semibold text-slate-500 line-through dark:text-slate-400">{entry.commonWrong}</p>
                    </div>
                  </div>
                )}
                <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{entry.explanation}</p>
                {entry.example && <p className="mt-3 rounded-xl bg-violet-50 p-3 text-xs leading-5 text-violet-950 dark:bg-violet-400/10 dark:text-violet-100"><strong>Örnek:</strong> {entry.example}</p>}
                {entry.category === "Sık karıştırılan" && <a className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 hover:underline dark:text-violet-300" href={`https://sozluk.gov.tr/?aranan=${encodeURIComponent(entry.correct)}`} target="_blank" rel="noreferrer">TDK sözlükte kontrol et <ExternalLink className="h-3 w-3" /></a>}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-slate-700">Bu aramayla eşleşen bir kayıt bulamadım. Kelimenin doğru biçimini TDK Güncel Türkçe Sözlük'ten de kontrol edebilirsin.</div>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white"><Sparkles className="h-4 w-4 text-violet-600" /> Güvenilir kaynağa git</div>
        <p className="mt-2 text-xs leading-5 text-slate-600 dark:text-slate-300">Bu çalışma alanı pratik tekrar içindir. Özel adlar, terimler ve bağlama göre değişebilen kullanımlarda son kontrolü TDK'nin güncel kaynaklarından yap.</p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold">
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://yazim.tdk.gov.tr/content" target="_blank" rel="noreferrer">TDK Yazım Kılavuzu <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-da-denin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan de/da <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://tdk.gov.tr/icerik/yazim-kurallari/baglac-olan-kinin-yazilisi/" target="_blank" rel="noreferrer">Bağlaç olan ki <ExternalLink className="h-3 w-3" /></a>
          <a className="inline-flex items-center gap-1 text-violet-700 hover:underline dark:text-violet-300" href="https://sozluk.gov.tr/" target="_blank" rel="noreferrer">Güncel Türkçe Sözlük <ExternalLink className="h-3 w-3" /></a>
        </div>
      </section>
    </div>
  );
}
