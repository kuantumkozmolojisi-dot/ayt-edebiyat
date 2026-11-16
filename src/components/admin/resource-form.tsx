"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { createResource, updateResource } from "@/app/admin/actions";

type Field = { name: string; label: string; type?: string; required?: boolean };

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
          <label className="text-sm font-medium" htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type ?? "text"}
            required={field.required}
            defaultValue={initial?.[field.name] ?? ""}
            className="w-full rounded-md border px-3 py-2"
          />
        </div>
      ))}
      <Button type="submit" disabled={pending}>{pending ? "Kaydediliyor..." : initial?.id ? "Güncelle" : "Ekle"}</Button>
    </form>
  );
}
