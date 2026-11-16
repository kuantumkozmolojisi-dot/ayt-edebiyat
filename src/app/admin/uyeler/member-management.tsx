"use client";

import { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { updateMemberDisplayName } from "../uye-actions";

export type ManagedMember = {
  user_id: string;
  email: string;
  display_name: string | null;
  role: string;
  created_at: string;
  last_sign_in_at: string | null;
  email_confirmed: boolean;
};

type Filter = "all" | "confirmed" | "pending" | "inactive" | "admins";

function formatDate(value: string | null) {
  if (!value) return "Henüz giriş yapmadı";
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(new Date(value));
}

export function MemberManagement({ members }: { members: ManagedMember[] }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    return members.filter((member) => {
      const matchesSearch = !term ||
        member.email.toLocaleLowerCase("tr-TR").includes(term) ||
        (member.display_name ?? "").toLocaleLowerCase("tr-TR").includes(term) ||
        member.user_id.toLocaleLowerCase("tr-TR").includes(term);
      const matchesFilter =
        filter === "all" ||
        (filter === "confirmed" && member.email_confirmed) ||
        (filter === "pending" && !member.email_confirmed) ||
        (filter === "inactive" && !member.last_sign_in_at) ||
        (filter === "admins" && member.role === "admin");
      return matchesSearch && matchesFilter;
    });
  }, [members, search, filter]);

  const confirmedCount = members.filter((member) => member.email_confirmed).length;
  const pendingCount = members.length - confirmedCount;
  const adminCount = members.filter((member) => member.role === "admin").length;

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Tüm üyeler" },
    { value: "confirmed", label: "Doğrulanmış" },
    { value: "pending", label: "Doğrulanmamış" },
    { value: "inactive", label: "Henüz giriş yapmayan" },
    { value: "admins", label: "Yöneticiler" },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Toplam hesap</p><p className="mt-1 text-3xl font-bold tabular-nums">{members.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Doğrulanmış e-posta</p><p className="mt-1 text-3xl font-bold tabular-nums">{confirmedCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Doğrulama bekliyor</p><p className="mt-1 text-3xl font-bold tabular-nums">{pendingCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Yönetici hesabı</p><p className="mt-1 text-3xl font-bold tabular-nums">{adminCount}</p></CardContent></Card>
      </div>

      <Card>
        <CardContent className="space-y-4 p-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="flex-1">
              <label htmlFor="member-search" className="mb-1.5 block text-sm font-medium">Üye ara</label>
              <input id="member-search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="E-posta, görünen ad veya üye kimliği..." className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
            </div>
            <div className="md:w-64">
              <label htmlFor="member-filter" className="mb-1.5 block text-sm font-medium">Üyeleri filtrele</label>
              <select id="member-filter" value={filter} onChange={(event) => setFilter(event.target.value as Filter)} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                {filters.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
            <span>{filtered.length} / {members.length} üye gösteriliyor</span>
            {(search || filter !== "all") && <button type="button" onClick={() => { setSearch(""); setFilter("all"); }} className="font-semibold text-primary hover:underline">Filtreleri temizle</button>}
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        {filtered.map((member) => (
          <Card key={member.user_id}>
            <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                {(member.display_name || member.email || "Ü").trim().slice(0, 1).toLocaleUpperCase("tr-TR")}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-semibold">{member.display_name || "İsimsiz üye"}</p>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{member.role === "admin" ? "Yönetici" : "Üye"}</span>
                  <span className={member.email_confirmed ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-400" : "rounded-full bg-amber-500/10 px-2.5 py-1 text-xs text-amber-700 dark:text-amber-400"}>
                    {member.email_confirmed ? "E-posta doğrulandı" : "Doğrulama bekliyor"}
                  </span>
                </div>
                <p className="break-all text-sm text-muted-foreground">{member.email}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  <span>Kayıt: {formatDate(member.created_at)}</span>
                  <span>Son giriş: {formatDate(member.last_sign_in_at)}</span>
                </div>
                <p className="break-all font-mono text-[10px] text-muted-foreground/70">ID: {member.user_id}</p>
              </div>
              <form action={updateMemberDisplayName} className="flex w-full gap-2 lg:w-auto lg:min-w-72">
                <input type="hidden" name="user_id" value={member.user_id} />
                <input name="display_name" defaultValue={member.display_name || ""} required minLength={2} maxLength={40} aria-label={member.display_name ? "Görünen adı düzenle" : "Görünen ad belirle"} placeholder="Görünen ad" className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                <button type="submit" className="shrink-0 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Kaydet</button>
              </form>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Bu aramayla eşleşen üye bulunamadı.</CardContent></Card>}
      </div>
      <p className="text-xs text-muted-foreground">Güvenlik: Bu ekrandaki e-posta ve hesap bilgileri yalnızca yönetici yetkisiyle sunucudan alınır. Üye şifreleri hiçbir koşulda görüntülenmez.</p>
    </div>
  );
}
