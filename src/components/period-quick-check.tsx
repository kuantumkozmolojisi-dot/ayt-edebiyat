"use client";

import { useMemo, useState } from "react";
import { checkPeriodQuickQuestion } from "@/app/period-actions";
import { CheckCircle2, RotateCcw, XCircle, ChevronRight, Trophy } from "lucide-react";

type QuizQuestion = {
  id: string;
  body: string;
  options: string[];
  answer?: number;
  explanation?: string;
  difficulty?: string;
  source?: string | null;
};
type Props = { periodName: string; periodSlug: string; questions: QuizQuestion[] };

const fallback: Record<string, QuizQuestion[]> = {
  "islamiyet-oncesi": [
    { id:"ip-2", body:"Orhun Yazıtları'nın Türk edebiyatı açısından en belirgin özelliği hangisidir?", options:["İlk mesnevi örneği olması","Söylev ve tarih anlatımını birleştiren güçlü düzyazı örnekleri olması","Aruz ölçüsüyle yazılması","Arap alfabesiyle yazılması","Tiyatro türünde kaleme alınması"], answer:1, explanation:"Orhun Yazıtları, Türkçenin en eski yazılı metinleri arasında yer alır; hitabet gücü yüksek düzyazı ve tarih anlatımı içerir." },
    { id:"ip-3", body:"Aşağıdakilerden hangisi İslamiyet öncesi sözlü edebiyat geleneğinde ölüm törenlerinde söylenen şiir türüdür?", options:["Koşuk","Sav","Sagu","Destan","Semai"], answer:2, explanation:"Sagu, yuğ adı verilen ölüm törenlerinde ölen kişinin ardından söylenen ağıt niteliğindeki şiirdir." },
    { id:"ip-4", body:"Uygur dönemi eserlerinin önemli bir bölümünde hangi özellik öne çıkar?", options:["Batı etkisiyle roman tekniğinin gelişmesi","Dinî ve öğretici çeviri metinlerinin yaygınlaşması","Divan şiirinin mazmunlarının kullanılması","Hece ölçüsünün terk edilmesi","Tanzimat düşüncesinin işlenmesi"], answer:1, explanation:"Uygurların Maniheizm ve Budizm gibi dinleri benimsemesiyle dinî-öğretici metinler ve çeviriler öne çıkmıştır." }
  ],
  "halk-edebiyati": [
    { id:"hl-1", body:"Âşık tarzı halk şiirinde aşk, doğa ve yiğitlik konularının işlendiği; genellikle 11'li hece ölçüsüyle söylenen nazım biçimi hangisidir?", options:["Gazel","Koşma","Kaside","Rubai","Terkibibent"], answer:1, explanation:"Koşma, âşık edebiyatının temel nazım biçimidir; çoğunlukla 11'li hece ölçüsüyle söylenir." },
    { id:"hl-2", body:"Aşağıdaki eşleştirmelerden hangisi doğrudur?", options:["Semai – 8'li hece ölçüsü","Varsağı – aruz ölçüsü","Destan – yalnızca iki dörtlük","Mani – beyitlerle kurulma","Koşuk – divan edebiyatı nazım biçimi"], answer:0, explanation:"Semai çoğunlukla 8'li hece ölçüsüyle söylenir. Varsağı da hece ölçüsüne dayanır; destan uzun dörtlüklerden oluşabilir." },
    { id:"hl-3", body:"Tekke-tasavvuf edebiyatında Allah sevgisi ve tasavvufi düşünceyi sade bir dille işleyen şair kimdir?", options:["Nedim","Yunus Emre","Baki","Şeyh Galip","Tevfik Fikret"], answer:1, explanation:"Yunus Emre, tasavvufi düşünceyi yalın ve etkili Türkçeyle dile getiren önemli bir mutasavvıf şairdir." }
  ],
  "divan-edebiyati": [
    { id:"dv-1", body:"Divan şiirinde aşk, sevgili ve şarap gibi temaların sembolik bir dille işlendiği; genellikle beyitlerle kurulan nazım biçimi hangisidir?", options:["Koşma","Gazel","Mani","Semai","Türkü"], answer:1, explanation:"Gazel, divan şiirinde aşk ve güzellik temalarının sık işlendiği, beyitlerle kurulan nazım biçimidir." },
    { id:"dv-2", body:"Hicivleriyle tanınan ve özellikle kasidelerinde güçlü söyleyişiyle öne çıkan divan şairi kimdir?", options:["Nedim","Nef'i","Fuzuli","Baki","Nabi"], answer:1, explanation:"Nef'i, kasideleri ve yergi türündeki şiirleriyle tanınır." },
    { id:"dv-3", body:"Mahallîleşme akımının ve şarkı nazım biçiminin öne çıkan temsilcisi aşağıdakilerden hangisidir?", options:["Fuzuli","Nedim","Nef'i","Şeyh Galip","Baki"], answer:1, explanation:"Nedim, Lale Devri'nin eğlence hayatını ve İstanbul'u şiirine taşımasıyla mahallîleşmenin önemli temsilcisidir." }
  ],
  "milli-edebiyat": [
    { id:"mi-1", body:"Millî Edebiyat anlayışının dil konusundaki temel hedefi aşağıdakilerden hangisidir?", options:["Ağır ve sanatlı Osmanlı Türkçesini yaygınlaştırmak","Yalnızca aruz ölçüsünü kullanmak","Konuşma diline dayalı sade bir Türkçe kullanmak","Fransızca sözcükleri artırmak","Şiiri tamamen bırakmak"], answer:2, explanation:"Millî Edebiyat sanatçıları, İstanbul Türkçesini esas alan sade ve anlaşılır bir dil kullanmayı savunmuştur." }
  ],
  "fecr-i-ati": [
    { id:"fa-1", body:"Fecr-i Âti topluluğunun edebiyat anlayışını özetleyen slogan hangisidir?", options:["Sanat toplum içindir","Sanat şahsi ve muhteremdir","Halka doğru","Millî edebiyat, millî dil","Sanat sanat içindir değil, fayda içindir"], answer:1, explanation:"Fecr-i Âti sanatçıları 'Sanat şahsi ve muhteremdir.' anlayışını benimsemiştir." }
  ],
  "cumhuriyet": [
    { id:"cu-1", body:"Garip hareketinin şiirde karşı çıktığı anlayış aşağıdakilerden hangisidir?", options:["Gündelik konuşma dili","Ölçü ve uyağın zorunlu görülmesi, süslü söyleyiş","Sıradan insanın şiire girmesi","Günlük yaşamın konu edilmesi","Serbest şiir"], answer:1, explanation:"Garipçiler ölçü, uyak ve geleneksel şiir süslerine karşı çıkarak gündelik dili ve sıradan insanı şiire taşımıştır." },
    { id:"cu-2", body:"'Tutunamayanlar' romanının yazarı kimdir?", options:["Peyami Safa","Oğuz Atay","Orhan Kemal","Yaşar Kemal","Ahmet Hamdi Tanpınar"], answer:1, explanation:"Tutunamayanlar, Oğuz Atay'ın modernist/postmodern anlatım özellikleri taşıyan romanıdır." },
    { id:"cu-3", body:"Toplumcu gerçekçi roman ve öykülerinde Çukurova insanını, ağalık düzenini ve doğayı işleyen yazar kimdir?", options:["Orhan Veli","Yaşar Kemal","Cemal Süreya","Ahmet Haşim","Necip Fazıl"], answer:1, explanation:"Yaşar Kemal, özellikle Çukurova'yı ve toplumsal ilişkileri anlattığı romanlarıyla tanınır." }
  ]
};

export function PeriodQuickCheck({ periodName, periodSlug, questions }: Props) {
  const quiz = useMemo(() => {
    const combined = [...questions];
    for (const q of fallback[periodSlug] ?? []) {
      if (!combined.some((item) => item.body === q.body) && combined.length < 5) combined.push(q);
    }
    return combined.slice(0, 5);
  }, [periodSlug, questions]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; correctOption: string; explanation: string } | null>(null);
  const [checking, setChecking] = useState(false);
  const [checkError, setCheckError] = useState("");
  const current = quiz[index]!;
  const revealed = selected !== null;
  const finished = index >= quiz.length;

  if (!quiz.length) return <div className="rounded-3xl border bg-muted/40 p-6 sm:p-8"><h2 className="text-2xl font-bold">Kendini dene</h2><p className="mt-2 text-sm text-muted-foreground">Bu dönem için doğrulanmış soru henüz eklenmedi. Soru havuzu hazırlanıyor.</p></div>;

  const chooseAnswer = async (selectedIndex: number) => {
    if (selected !== null || checking) return;
    setSelected(selectedIndex);
    setCheckError("");

    // Small, authored fallback examples already carry their local feedback.
    // Published database questions are checked only after the learner chooses.
    if (typeof current.answer === "number") {
      const correctOption = String.fromCharCode(65 + current.answer);
      setFeedback({
        isCorrect: selectedIndex === current.answer,
        correctOption,
        explanation: current.explanation ?? ""
      });
      return;
    }

    setChecking(true);
    try {
      const result = await checkPeriodQuickQuestion(current.id, String.fromCharCode(65 + selectedIndex));
      setFeedback({
        isCorrect: Boolean(result.isCorrect),
        correctOption: String(result.correctOption),
        explanation: String(result.explanation ?? "")
      });
    } catch (error) {
      setSelected(null);
      setCheckError(error instanceof Error ? error.message : "Cevap kontrol edilemedi. Yeniden dene.");
    } finally {
      setChecking(false);
    }
  };

  const next = () => {
    if (selected === null || !feedback || checking) return;
    setAnswers((old) => [...old, feedback.isCorrect]);
    setSelected(null);
    setFeedback(null);
    setIndex((old) => old + 1);
  };
  const restart = () => {
    setIndex(0);
    setSelected(null);
    setFeedback(null);
    setAnswers([]);
    setChecking(false);
    setCheckError("");
  };

  if (finished) {
    const score = answers.filter(Boolean).length;
    return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
      <div className="flex items-center gap-3"><span className="rounded-2xl bg-violet-100 p-3 text-violet-700"><Trophy size={24}/></span><div><p className="text-xs font-bold uppercase tracking-widest text-violet-700">Mini deneme tamamlandı</p><h2 className="text-2xl font-bold text-slate-950">{periodName}</h2></div></div>
      <p className="mt-5 text-4xl font-black text-slate-900">{score} / {quiz.length}</p><p className="mt-1 text-sm text-slate-600">{score === quiz.length ? "Harika! Tüm soruları doğru yaptın." : "Yanlışlarını açıklamalarıyla tekrar et; bilgini pekiştir."}</p>
      <button type="button" onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white"><RotateCcw size={16}/> Yeniden çöz</button>
    </section>;
  }

  return <section className="overflow-hidden rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-700">AYT mini deneme</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Bilgini ölç · {periodName}</h2></div><span className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">Soru {index + 1} / {quiz.length}</span></div>
    <div className="mt-5 h-2 overflow-hidden rounded-full bg-violet-100"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 transition-all" style={{width:`${((index + 1) / quiz.length) * 100}%`}}/></div>
    <div className="mt-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-500"><span className="rounded-full bg-white px-2.5 py-1">{current.difficulty === "hard" ? "Zor" : current.difficulty === "easy" ? "Temel" : "Orta"}</span><span>·</span><span>5 seçenekli soru</span></div>
    <h3 className="mt-4 text-base font-semibold leading-7 text-slate-900 sm:text-lg">{current.body}</h3>
    <div className="mt-4 grid gap-2">{current.options.map((option, i) => {
      const letter = String.fromCharCode(65 + i);
      const correct = revealed && feedback?.correctOption === letter;
      const wrong = revealed && feedback && i === selected && !feedback.isCorrect;
      return <button key={i} type="button" disabled={revealed} onClick={() => void chooseAnswer(i)} className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm leading-6 transition ${correct ? "border-emerald-500 bg-emerald-50 text-emerald-950" : wrong ? "border-rose-400 bg-rose-50 text-rose-950" : selected === i ? "border-violet-500 bg-violet-50 ring-2 ring-violet-200" : "border-slate-200 bg-white/90 hover:border-violet-300 hover:bg-white"}`}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-black">{letter}</span><span className="flex-1">{option}</span>{correct && <CheckCircle2 className="mt-1 shrink-0 text-emerald-700" size={18} />}{wrong && <XCircle className="mt-1 shrink-0 text-rose-700" size={18}/>}</button>;
    })}</div>
    {checking && <p role="status" className="mt-4 text-sm text-slate-600">Cevabın kontrol ediliyor...</p>}
    {checkError && <p role="alert" className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{checkError}</p>}
    {revealed && feedback && <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm leading-6"><p className={feedback.isCorrect ? "font-bold text-emerald-700" : "font-bold text-rose-700"}>{feedback.isCorrect ? "Doğru cevap!" : `Doğru cevap: ${feedback.correctOption}`}</p><p className="mt-1 text-slate-700">{feedback.explanation}</p>{current.source && <p className="mt-2 text-xs text-slate-500">Kaynak: {current.source}</p>}</div>}
    <div className="mt-5 flex items-center justify-between gap-3"><p className="text-xs text-slate-500">Doğru: {answers.filter(Boolean).length} · Yanlış: {answers.filter((x) => !x).length}</p><button type="button" disabled={selected === null || !feedback || checking} onClick={next} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{index === quiz.length - 1 ? "Sonucu gör" : "Sonraki soru"}<ChevronRight size={16}/></button></div>
  </section>;
}
