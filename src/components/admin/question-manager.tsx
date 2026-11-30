"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { publishQuestionAfterReview, unpublishQuestion } from "@/app/admin/actions";

type QuestionRow = {
  id: string;
  body: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
  correct_option?: string;
  explanation?: string;
  option_explanations?: Record<string, string> | null;
  difficulty: string;
  question_type: string | null;
  learning_objective: string | null;
  source_title: string | null;
  source_url?: string | null;
  source_verified: boolean;
  needs_review: boolean;
  published: boolean;
  created_at: string;
};

const editFields = [
  { name: "body", label: "Soru metni", required: true, multiline: true },
  { name: "option_a", label: "A seçeneği", required: true },
  { name: "option_b", label: "B seçeneği", required: true },
  { name: "option_c", label: "C seçeneği", required: true },
  { name: "option_d", label: "D seçeneği", required: true },
  { name: "option_e", label: "E seçeneği", required: true },
  { name: "correct_option", label: "Doğru cevap (A-E)", required: true },
  { name: "difficulty", label: "Zorluk (easy / medium / hard)", required: true },
  { name: "question_type", label: "Beceri türü", required: true },
  { name: "learning_objective", label: "Ölçülen kazanım", required: true },
  { name: "explanation", label: "Genel çözüm", required: true, multiline: true },
  { name: "option_explanations", label: "A-E seçenek açıklamaları (JSON)", required: true, multiline: true },
  { name: "source_title", label: "Kaynak başlığı", required: true },
  { name: "source_url", label: "HTTPS kaynak bağlantısı", type: "url", required: true }
];

function statusLabel(question: QuestionRow) {
  if (question.published) return "Yayında";
  if (question.needs_review || !question.source_verified) return "İnceleme bekliyor";
  return "Taslak";
}

export function QuestionManager({ rows, answerDataAvailable }: {
  rows: QuestionRow[];
  answerDataAvailable: boolean;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    if (!term) return rows;
    return rows.filter((row) => [
      row.body, row.source_title ?? "", row.learning_objective ?? "",
      row.question_type ?? "", row.id
    ].join(" ").toLocaleLowerCase("tr-TR").includes(term));
  }, [rows, search]);

  const editing = rows.find((row) => row.id === editingId) ?? null;

  async function togglePublication(row: QuestionRow) {
    if (pendingId) return;
    setPendingId(row.id);
    setNotice("");
    setError("");
    try {
      if (row.published) {
        await unpublishQuestion(row.id);
        setNotice("Soru yayından kaldırıldı.");
      } else {
        await publishQuestionAfterReview(row.id);
        setNotice("Soru kaynak ve editoryal yayın kapısından geçti; yayımlandı.");
      }
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "İşlem tamamlanamadı.");
    } finally {
      setPendingId(null);
    }
  }

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border bg-card p-4">
        <label htmlFor="question-search" className="mb-2 block text-sm font-bold">Soru ara</label>
        <input
          id="question-search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Soru metni, kaynak, kazanım veya kayıt kimliği..."
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Son {rows.length} kayıt içinde {filtered.length} sonuç. Cevap anahtarı yalnızca güvenli yönetici RPC'sinden gelir.
        </p>
      </div>

      {notice ? <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{notice}</p> : null}
      {error ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p> : null}

      {editing ? (
        <div className="space-y-3 rounded-2xl border-2 border-primary/30 bg-card p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3 className="font-extrabold">Soruyu düzenle</h3>
              <p className="text-xs text-muted-foreground">Kaydedilen her değişiklik soruyu yeniden taslağa alır ve editoryal onayı sıfırlar.</p>
            </div>
            <button type="button" onClick={() => { setEditingId(null); setError(""); }} className="rounded-lg border px-3 py-2 text-xs font-bold">Vazgeç</button>
          </div>
          <ResourceForm
            resource="questions"
            idPrefix={"edit-" + editing.id}
            initial={{
              ...editing,
              option_explanations: JSON.stringify(editing.option_explanations ?? {}, null, 2)
            }}
            fields={editFields}
            onSaved={() => { setEditingId(null); setNotice("Soru güncellendi ve yeniden inceleme bekleyen taslağa alındı."); setError(""); router.refresh(); }}
            onError={setError}
          />
        </div>
      ) : null}

      <div className="space-y-3">
        {filtered.map((row) => (
          <article key={row.id} className="rounded-2xl border bg-card p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={"rounded-full px-2.5 py-1 text-xs font-bold " + (row.published ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/10 text-amber-700 dark:text-amber-300")}>{statusLabel(row)}</span>
                <span className="text-xs text-muted-foreground">{row.difficulty || "Zorluk atanmamış"} · {row.question_type || "Beceri türü yok"}</span>
              </div>
              <span className="font-mono text-[10px] text-muted-foreground">{row.id.slice(0, 8)}</span>
            </div>
            <h3 className="mt-3 text-sm font-bold leading-6">{row.body}</h3>
            <div className="mt-2 grid gap-1 text-xs text-muted-foreground sm:grid-cols-2">
              <p><strong className="text-foreground">Cevap:</strong> {row.correct_option ?? "Anahtar alınamadı"}</p>
              <p><strong className="text-foreground">Kaynak:</strong> {row.source_title || "Eksik"}</p>
              <p className="sm:col-span-2"><strong className="text-foreground">Kazanım:</strong> {row.learning_objective || "Eksik"}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => { setEditingId(row.id); setError(""); setNotice(""); }} className="min-h-10 rounded-xl border px-3 py-2 text-xs font-bold hover:bg-muted">Düzenle</button>
              {row.published || answerDataAvailable ? (
                <button
                  type="button"
                  onClick={() => void togglePublication(row)}
                  disabled={pendingId !== null || (!row.published && !answerDataAvailable)}
                  className={"min-h-10 rounded-xl px-3 py-2 text-xs font-bold disabled:opacity-50 " + (row.published ? "border border-rose-200 text-rose-700 hover:bg-rose-50 dark:border-rose-400/20 dark:text-rose-300" : "bg-primary text-primary-foreground hover:opacity-90")}
                >
                  {pendingId === row.id ? "İşleniyor..." : row.published ? "Yayından kaldır" : "İnceledim · Yayımla"}
                </button>
              ) : null}
            </div>
            {!row.published ? <p className="mt-2 text-[11px] leading-5 text-muted-foreground">Yayımlama düğmesi, kaynak bağlantısı ile cevap anahtarı ve beş seçenek açıklamasını bizzat kontrol edip editoryal incelemeyi tamamladığını beyan ettiğinde kullanılmalıdır. Veritabanı koşulları ayrıca denetler.</p> : null}
          </article>
        ))}
        {filtered.length === 0 ? <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-muted-foreground">Aramayla eşleşen soru bulunamadı.</div> : null}
      </div>
    </section>
  );
}
