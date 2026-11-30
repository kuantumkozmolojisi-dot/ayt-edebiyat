"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { createResource, updateResource } from "@/app/admin/actions";

type Field = {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  multiline?: boolean;
  defaultChecked?: boolean;
};

export function ResourceForm({
  resource,
  fields,
  initial,
  idPrefix,
  onSaved,
  onError
}: {
  resource: "topics" | "authors" | "works" | "questions";
  fields: Field[];
  initial?: Record<string, any>;
  idPrefix?: string;
  onSaved?: () => void;
  onError?: (message: string) => void;
}) {
  const [pending, startTransition] = useTransition();
  const [formError, setFormError] = useState("");
  const router = useRouter();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    const id = initial?.id;
    setFormError("");

    startTransition(async () => {
      try {
        if (id) await updateResource(resource, id, formData);
        else await createResource(resource, formData);
        if (!id) formElement.reset();
        setFormError("");
        router.refresh();
        onSaved?.();
      } catch (cause) {
        const message = cause instanceof Error ? cause.message : "Kayıt sırasında beklenmeyen bir hata oluştu.";
        setFormError(message);
        onError?.(message);
      }
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border p-4">
      {formError ? <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{formError}</p> : null}
      {fields.map((field) => (
        <div key={field.name} className="space-y-1">
          {field.type === "checkbox" ? (
            <label className="flex items-center gap-2 text-sm font-medium" htmlFor={idPrefix ? `${idPrefix}-${field.name}` : field.name}>
              <input
                id={idPrefix ? `${idPrefix}-${field.name}` : field.name}
                name={field.name}
                type="checkbox"
                defaultChecked={initial ? Boolean(initial[field.name]) : field.defaultChecked}
                className="h-4 w-4 rounded border-slate-300 accent-violet-600"
              />
              {field.label}
            </label>
          ) : (
            <>
              <label className="text-sm font-medium" htmlFor={idPrefix ? `${idPrefix}-${field.name}` : field.name}>{field.label}</label>
              {field.multiline ? (
                <textarea
                  id={idPrefix ? `${idPrefix}-${field.name}` : field.name}
                  name={field.name}
                  required={field.required}
                  defaultValue={initial?.[field.name] ?? ""}
                  rows={7}
                  spellCheck={false}
                  className="w-full rounded-md border bg-background px-3 py-2 font-mono text-xs leading-5"
                />
              ) : (
                <input
                  id={idPrefix ? `${idPrefix}-${field.name}` : field.name}
                  name={field.name}
                  type={field.type ?? "text"}
                  required={field.required}
                  defaultValue={initial?.[field.name] ?? ""}
                  className="w-full rounded-md border px-3 py-2"
                />
              )}
            </>
          )}
        </div>
      ))}
      <Button type="submit" disabled={pending}>{pending ? "Kaydediliyor..." : initial?.id ? "Güncelle" : "Ekle"}</Button>
    </form>
  );
}
