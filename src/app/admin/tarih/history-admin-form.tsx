"use client";

import { useState, useTransition } from "react";
import {
  createHistoryRecord,
  deleteHistoryRecord,
  updateHistoryRecord,
  type HistoryResource
} from "@/app/admin/tarih/actions";

export type HistoryAdminField = {
  name: string;
  label: string;
  type?: "text" | "number" | "url" | "select" | "checkbox";
  multiline?: boolean;
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  defaultChecked?: boolean;
};

function initialValue(initial: Record<string, any> | undefined, name: string) {
  const value = initial?.[name];
  if (name === "sources") return JSON.stringify(value ?? [], null, 2);
  if (name === "alternate_terms") return Array.isArray(value) ? value.join("\n") : "";
  return value === null || value === undefined ? "" : String(value);
}

export function HistoryAdminForm({
  resource,
  fields,
  initial
}: {
  resource: HistoryResource;
  fields: HistoryAdminField[];
  initial?: Record<string, any>;
}) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    setError("");
    setMessage("");
    startTransition(async () => {
      try {
        if (initial?.id) await updateHistoryRecord(resource, String(initial.id), formData);
        else await createHistoryRecord(resource, formData);
        setMessage(initial?.id ? "Kayıt güncellendi." : "Yeni kayıt oluşturuldu.");
        if (!initial?.id) formElement.reset();
      } catch (err) {
        setError(err instanceof Error ? err.message : "İşlem tamamlanamadı.");
      }
    });
  }

  function remove() {
    if (!initial?.id || !window.confirm("Bu Tarih içeriğini silmek istediğinize emin misiniz?")) return;
    setError("");
    setMessage("");
    startTransition(async () => {
      try {
        await deleteHistoryRecord(resource, String(initial.id));
        setMessage("Kayıt silindi. Listeyi yenileyebilirsiniz.");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Kayıt silinemedi.");
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.multiline ? "space-y-1 sm:col-span-2" : "space-y-1"}>
            {field.type === "checkbox" ? (
              <label className="flex min-h-10 items-center gap-2 text-sm font-semibold">
                <input
                  name={field.name}
                  type="checkbox"
                  defaultChecked={initial ? Boolean(initial[field.name]) : field.defaultChecked}
                  className="h-4 w-4 rounded border-slate-300 accent-amber-700"
                />
                {field.label}
              </label>
            ) : (
              <>
                <label htmlFor={field.name + (initial?.id ?? "new")} className="block text-xs font-bold text-slate-600 dark:text-slate-300">{field.label}</label>
                {field.multiline ? (
                  <textarea
                    id={field.name + (initial?.id ?? "new")}
                    name={field.name}
                    required={field.required}
                    rows={field.name === "lesson_content" ? 12 : 5}
                    defaultValue={initialValue(initial, field.name)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-6 dark:border-slate-700 dark:bg-slate-950"
                  />
                ) : field.type === "select" ? (
                  <select
                    id={field.name + (initial?.id ?? "new")}
                    name={field.name}
                    required={field.required}
                    defaultValue={initialValue(initial, field.name)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  >
                    <option value="">Seçiniz</option>
                    {(field.options ?? []).map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                  </select>
                ) : (
                  <input
                    id={field.name + (initial?.id ?? "new")}
                    name={field.name}
                    type={field.type ?? "text"}
                    required={field.required}
                    defaultValue={initialValue(initial, field.name)}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
                  />
                )}
              </>
            )}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="submit" disabled={pending} className="min-h-10 rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white disabled:opacity-50 dark:bg-amber-300 dark:text-slate-950">
          {pending ? "Kaydediliyor…" : initial?.id ? "Değişiklikleri kaydet" : "Taslağı oluştur"}
        </button>
        {initial?.id ? <button type="button" disabled={pending} onClick={remove} className="min-h-10 rounded-xl border border-red-200 px-4 py-2 text-sm font-bold text-red-700 disabled:opacity-50 dark:border-red-900 dark:text-red-300">Sil</button> : null}
        {message ? <span role="status" className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{message}</span> : null}
        {error ? <span role="alert" className="text-xs font-semibold text-red-700 dark:text-red-300">{error}</span> : null}
      </div>
    </form>
  );
}
