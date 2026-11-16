"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { deleteResource } from "@/app/admin/actions";

type Resource = "topics" | "authors" | "works" | "questions";

export function ResourceTable({
  resource,
  rows,
  columns
}: {
  resource: Resource;
  rows: any[];
  columns: { key: string; label: string }[];
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="p-3 text-left font-medium">{column.label}</th>
            ))}
            <th className="p-3 text-right">İşlem</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t">
              {columns.map((column) => (
                <td key={column.key} className="p-3">{String(row[column.key] ?? "-").slice(0, 120)}</td>
              ))}
              <td className="p-3 text-right">
                <Button
                  variant="destructive"
                  size="sm"
                  disabled={pending}
                  onClick={() => startTransition(() => deleteResource(resource, row.id))}
                >
                  Sil
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
