"use client";

import { useEffect, useState, type FormEvent } from "react";
import { FilePlus2, NotebookPen, Save, Trash2 } from "lucide-react";
import { deleteOfflineNote, listOfflineNotes, saveOfflineNote, type OfflineNote } from "@/lib/offline-storage";

function createNoteId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return "note-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

export function OfflineNotes() {
  const [notes, setNotes] = useState<OfflineNote[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    void listOfflineNotes().then((saved) => {
      if (active) setNotes(saved);
    }).catch(() => {
      if (active) setError("Notların okunamadı. Tarayıcı depolamasını kontrol et.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  function startNewNote() {
    setSelectedId(null);
    setTitle("");
    setBody("");
    setMessage("");
    setError("");
  }

  function selectNote(note: OfflineNote) {
    setSelectedId(note.id);
    setTitle(note.title);
    setBody(note.body);
    setMessage("");
    setError("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!body.trim()) {
      setError("Önce notunun içeriğini yaz.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
    try {
      const note: OfflineNote = {
        id: selectedId ?? createNoteId(),
        title: title.trim() || "Başlıksız not",
        body: body.trim(),
        updatedAt: new Date().toISOString()
      };
      const updated = await saveOfflineNote(note);
      setNotes(updated);
      setSelectedId(note.id);
      setTitle(note.title);
      setMessage("Notun bu cihaza kaydedildi.");
    } catch {
      setError("Not kaydedilemedi. Cihazında yeterli depolama alanı olmayabilir.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(noteId: string) {
    if (!window.confirm("Bu notu bu cihazdan silmek istiyor musun?")) return;
    try {
      const updated = await deleteOfflineNote(noteId);
      setNotes(updated);
      if (selectedId === noteId) startNewNote();
      setMessage("Not cihazından silindi.");
    } catch {
      setError("Not silinemedi.");
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(260px,.8fr)]">
      <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 className="font-black">Not defterin</h2>
            <p className="mt-1 text-xs text-muted-foreground">{notes.length} kayıt · yalnızca bu cihazda</p>
          </div>
          <button type="button" onClick={startNewNote} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-violet-700 px-3 py-2 text-xs font-extrabold text-white hover:bg-violet-800">
            <FilePlus2 className="h-4 w-4" /> Yeni not
          </button>
        </div>

        {loading ? (
          <p className="rounded-xl bg-muted p-4 text-sm text-muted-foreground">Notların yükleniyor...</p>
        ) : notes.length ? (
          <div className="space-y-2">
            {notes.map((note) => (
              <div key={note.id} className={"flex items-center gap-2 rounded-xl border p-3 " + (selectedId === note.id ? "border-violet-400 bg-violet-50/70 dark:bg-violet-400/10" : "border-border")}>
                <button type="button" onClick={() => selectNote(note)} className="min-w-0 flex-1 text-left">
                  <strong className="block truncate text-sm">{note.title}</strong>
                  <span className="mt-1 block truncate text-xs text-muted-foreground">{note.body}</span>
                  <span className="mt-1 block text-[10px] text-muted-foreground">{new Date(note.updatedAt).toLocaleString("tr-TR")}</span>
                </button>
                <button type="button" onClick={() => void handleDelete(note.id)} aria-label={note.title + " notunu sil"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-400/10">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-5 text-sm text-muted-foreground">
            Henüz not eklemedin. Sağdaki alana ders çalışırken önemli gördüğün bilgileri yazabilirsin.
          </div>
        )}
      </section>

      <section className="rounded-2xl border bg-card p-4 shadow-sm sm:p-5">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"><NotebookPen className="h-5 w-5" /></span>
          <div>
            <h2 className="font-black">{selectedId ? "Notu düzenle" : "Yeni çalışma notu"}</h2>
            <p className="text-xs text-muted-foreground">İnternet olmadan da kaydedebilirsin.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-3">
          <div>
            <label htmlFor="offline-note-title" className="mb-1.5 block text-xs font-bold">Not başlığı</label>
            <input id="offline-note-title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={90} placeholder="Örn. Tanzimat Edebiyatı" className="min-h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200" />
          </div>
          <div>
            <label htmlFor="offline-note-body" className="mb-1.5 block text-xs font-bold">Notun</label>
            <textarea id="offline-note-body" value={body} onChange={(event) => setBody(event.target.value)} maxLength={12000} rows={11} placeholder="Önemli bilgileri, eserleri veya kendi hatırlatmalarını yaz..." className="w-full resize-y rounded-xl border bg-background px-3 py-3 text-sm leading-6 outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-200" />
            <p className="mt-1 text-right text-[10px] text-muted-foreground">{body.length} / 12000</p>
          </div>
          {error && <p role="alert" className="text-xs font-semibold text-destructive">{error}</p>}
          {message && <p role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{message}</p>}
          <button type="submit" disabled={saving || !body.trim()} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-violet-700 px-4 py-2 text-sm font-extrabold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-50">
            <Save className="h-4 w-4" /> {saving ? "Kaydediliyor..." : "Notu kaydet"}
          </button>
        </form>
      </section>

      <p className="text-xs leading-5 text-muted-foreground lg:col-span-2">
        Gizlilik notu: Bu sayfadaki notlar Supabase hesabına gönderilmez; yalnızca kullandığın cihazın ve tarayıcının depolamasında saklanır. Tarayıcı verilerini silersen notların da silinebilir.
      </p>
    </div>
  );
}
