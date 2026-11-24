"use client";

import { useTransition } from "react";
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
  initial
}: {
  resource: "topics" | "authors" | "works" | "questions";
  fields: Field[];
  initial?: Record<string, any>;
}) {
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const id = initial?.id;

    startTransition(async () => {
      if (id) await updateResource(resource, id, formData);
      else await createResource(resource, formData);
    });
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-lg border p-4">
      {fields.map((field) => (
        <div key={field.name} className="space-y-1">
          {field.type === "checkbox" ? (
            <label className="flex items-center gap-2 text-sm font-medium" htmlFor={field.name}>
              <input
                id={field.name}
                name={field.name}
                type="checkbox"
                defaultChecked={initial ? Boolean(initial[field.name]) : field.defaultChecked}
                className="h-4 w-4 rounded border-slate-300 accent-violet-600"
              />
              {field.label}
            </label>
          ) : (
            <>
              <label className="text-sm font-medium" htmlFor={field.name}>{field.label}</label>
              {field.multiline ? (
                <textarea
                  id={field.name}
                  name={field.name}
                  required={field.required}
                  defaultValue={initial?.[field.name] ?? ""}
                  rows={7}
                  spellCheck={false}
                  className="w-full rounded-md border bg-background px-3 py-2 font-mono text-xs leading-5"
                />
              ) : (
                <input
                  id={field.name}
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
