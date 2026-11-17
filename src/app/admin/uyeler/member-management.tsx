"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { updateMemberDisplayName } from "../uye-actions";

export type ManagedMember = {
  user_id: string;
  email: string;
  display_name: string | null;
  role: string;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed: boolean | string | number | null;
};

type Filter = "all" | "confirmed" | "pending" | "active" | "inactive" | "admins" | "students";
type Sort = "newest" | "oldest" | "recent" | "name";

function isConfirmed(value: ManagedMember["email_confirmed"]) {
  return value === true || value === "true" || value === "t" || value === 1;
}

function normalizeSearch(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function csvCell(value: unknown) {
  const text = String(value ?? "");
  const safe = /^[\s]*[=+@\-]/.test(text) ? "\t" + text : text;
  return '"' + safe.replace(/"/g, '""') + '"';
}

function formatDate(value: string | null) {
  if (!value) return "Henüz giriş yapmadı";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Bilinmiyor";
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(date);
}

function downloadCsv(members: ManagedMember[]) {
  const headers = ["E-posta", "Görünen ad", "Rol", "E-posta doğrulandı", "Kayıt tarihi", "Son giriş", "Üye ID"];
  const rows = members.map((member) => [
    member.email,
    member.display_name ?? "",
    member.role === "admin" ? "Yönetici" : "Üye",
    isConfirmed(member.email_confirmed) ? "Evet" : "Hayır",
    member.created_at,
    member.last_sign_in_at ?? "",
    member.user_id,
  ]);
  const csv = [headers, ...rows]
    .map((row) => row.map(csvCell).join(";"))
    .join("\r\n");
  const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `ayt-edebiyat-uyeler-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

export function MemberManagement({ members }: { members: ManagedMember[] }) {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(search), 250);
    return () => window.clearTimeout(timeout);
  }, [search]);
  const [filter, setFilter] = useState<Filter>("all");
  const [sort, setSort] = useState<Sort>("newest");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const stats = useMemo(() => ({
    total: members.length,
    confirmed: members.filter((member) => isConfirmed(member.email_confirmed)).length,
    pending: members.filter((member) => !isConfirmed(member.email_confirmed)).length,
    admins: members.filter((member) => member.role === "admin").length,
    active: members.filter((member) => Boolean(member.last_sign_in_at)).length,
  }), [members]);

  const filtered = useMemo(() => {
    const term = normalizeSearch(debouncedSearch.trim());
    const result = members.filter((member) => {
      const matchesSearch = !term ||
        normalizeSearch(member.email ?? "").includes(term) ||
        normalizeSearch(member.display_name ?? "").includes(term) ||
        member.user_id.toLowerCase().includes(term);
      const confirmed = isConfirmed(member.email_confirmed);
      const matchesFilter =
        filter === "all" ||
        (filter === "confirmed" && confirmed) ||
        (filter === "pending" && !confirmed) ||
        (filter === "active" && Boolean(member.last_sign_in_at)) ||
        (filter === "inactive" && !member.last_sign_in_at) ||
        (filter === "admins" && member.role === "admin") ||
        (filter === "students" && member.role !== "admin");
      return matchesSearch && matchesFilter;
    });

    return result.sort((a, b) => {
      const byId = () => a.user_id.localeCompare(b.user_id);
      if (sort === "oldest") return new Date(a.created_at).getTime() - new Date(b.created_at).getTime() || byId();
      if (sort === "recent") return new Date(b.last_sign_in_at ?? 0).getTime() - new Date(a.last_sign_in_at ?? 0).getTime() || byId();
      if (sort === "name") return (a.display_name ?? a.email).localeCompare(b.display_name ?? b.email, "tr") || byId();
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime() || byId();
    });
  }, [members, debouncedSearch, filter, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Tüm üyeler" },
    { value: "confirmed", label: "E-postası doğrulanmış" },
    { value: "pending", label: "Doğrulama bekleyen" },
    { value: "active", label: "Giriş yapmış" },
    { value: "inactive", label: "Henüz giriş yapmamış" },
    { value: "admins", label: "Yöneticiler" },
    { value: "students", label: "Öğrenciler" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {[
          { label: "Toplam hesap", value: stats.total },
          { label: "Doğrulanmış", value: stats.confirmed },
          { label: "Doğrulama bekliyor", value: stats.pending },
          { label: "Giriş yapmış", value: stats.active },
          { label: "Yönetici", value: stats.admins },
        ].map((item) => (
          <Card key={item.label}><CardContent className="p-4">
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">{item.value}</p>
          </CardContent></Card>
        ))}
      </div>

      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
            <div className="min-w-0 flex-1">
              <label htmlFor="member-search" className="mb-1.5 block text-sm font-medium">Üye ara</label>
              <input id="member-search" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="E-posta, görünen ad veya üye kimliği..." className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </div>
            <div className="grid grid-cols-2 gap-2 lg:w-[25rem]">
              <div>
                <label htmlFor="member-filter" className="mb-1.5 block text-sm font-medium">Durum</label>
                <select id="member-filter" value={filter} onChange={(event) => { setFilter(event.target.value as Filter); setPage(1); }} className="h-10 w-full rounded-md border border-input bg-background px-2 text-sm">
                  {filters.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="member-sort" className="mb-1.5 block text-sm font-medium">Sıralama</label>
                <select id="member-sort" value={sort} onChange={(event) => { setSort(event.target.value as Sort); setPage(1); }} className="h-10 w-full rounded-md border border-input bg-background px-2 text-sm">
                  <option value="newest">En yeni kayıt</option>
                  <option value="oldest">En eski kayıt</option>
                  <option value="recent">Son giriş yapan</option>
                  <option value="name">İsme göre</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3 text-sm text-muted-foreground">
            <span>{filtered.length} sonuç · {stats.total} toplam hesap</span>
            <div className="flex flex-wrap gap-2">
              {(search || filter !== "all" || sort !== "newest") && (
                <button type="button" onClick={() => { setSearch(""); setFilter("all"); setSort("newest"); setPage(1); }} className="rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-muted">Filtreleri sıfırla</button>
              )}
              <button type="button" onClick={() => downloadCsv(filtered)} disabled={!filtered.length} className="rounded-lg border px-3 py-2 text-xs font-semibold hover:bg-muted disabled:opacity-40">CSV dışa aktar</button>
              <button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90">Listeyi yenile</button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {visible.map((member) => {
          const confirmed = isConfirmed(member.email_confirmed);
          return (
            <Card key={member.user_id}>
              <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                  {(member.display_name || member.email || "Ü").trim().slice(0, 1).toLocaleUpperCase("tr-TR")}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{member.display_name || "İsimsiz üye"}</p>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{member.role === "admin" ? "Yönetici" : "Öğrenci"}</span>
                    <span className={confirmed ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-400" : "rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-700 dark:text-amber-400"}>
                      {confirmed ? "E-posta doğrulandı" : "Doğrulama bekliyor"}
                    </span>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{member.last_sign_in_at ? "Giriş yapmış" : "İlk giriş bekleniyor"}</span>
                  </div>
                  <p className="break-all text-sm text-muted-foreground">{member.email}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>Kayıt: {formatDate(member.created_at)}</span>
                    <span>Son giriş: {formatDate(member.last_sign_in_at)}</span>
                  </div>
                  <button type="button" onClick={() => navigator.clipboard?.writeText(member.user_id)} className="break-all font-mono text-[10px] text-muted-foreground/70 hover:text-primary">ID: {member.user_id} · kopyala</button>
                </div>
                <form action={updateMemberDisplayName} className="flex w-full gap-2 lg:w-auto lg:min-w-72">
                  <input type="hidden" name="user_id" value={member.user_id} />
                  <input name="display_name" defaultValue={member.display_name || ""} required minLength={2} maxLength={40} aria-label={member.display_name ? "Görünen adı düzenle" : "Görünen ad belirle"} placeholder="Görünen ad" className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                  <button type="submit" className="shrink-0 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Kaydet</button>
                </form>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Bu filtrelerle eşleşen üye bulunamadı.</CardContent></Card>}
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Sayfa {page} / {totalPages}</p>
        <div className="flex gap-2">
          <button type="button" disabled={page <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40">Önceki</button>
          <button type="button" disabled={page >= totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40">Sonraki</button>
        </div>
      </div>
      <p className="text-xs text-muted-foreground">Güvenlik: E-posta ve hesap bilgileri yalnızca yönetici yetkisiyle sunucudan alınır. Şifreler görüntülenemez; bu ekrandan hesap silme veya rol yükseltme yapılamaz.</p>
    </div>
  );
}
