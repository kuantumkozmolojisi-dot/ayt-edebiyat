"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { deleteLegacyMember, updateMemberDisplayName } from "../uye-actions";

export type ManagedMember = {
  user_id: string;
  email: string;
  display_name: string | null;
  role: string;
  created_at: string;
  last_sign_in_at: string | null;
  // Kept only to identify legacy, never-confirmed accounts eligible for safe cleanup.
  email_confirmed: boolean;
};

type Filter = "all" | "active" | "new" | "admins";

function formatDate(value: string | null) {
  if (!value) return "Henüz giriş yapmadı";
  return new Intl.DateTimeFormat("tr-TR", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Istanbul",
  }).format(new Date(value));
}

export function MemberManagement({
  members,
  currentUserId
}: {
  members: ManagedMember[];
  currentUserId: string;
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    return members.filter((member) => {
      const matchesSearch = !term ||
        member.email.toLocaleLowerCase("tr-TR").includes(term) ||
        (member.display_name ?? "").toLocaleLowerCase("tr-TR").includes(term) ||
        member.user_id.toLocaleLowerCase("tr-TR").includes(term);
      const matchesFilter =
        filter === "all" ||
        (filter === "active" && Boolean(member.last_sign_in_at)) ||
        (filter === "new" && !member.last_sign_in_at) ||
        (filter === "admins" && member.role === "admin");
      return matchesSearch && matchesFilter;
    });
  }, [members, search, filter]);

  const activeCount = members.filter((member) => Boolean(member.last_sign_in_at)).length;
  const newCount = members.length - activeCount;
  const adminCount = members.filter((member) => member.role === "admin").length;

  const filters: { value: Filter; label: string }[] = [
    { value: "all", label: "Tüm üyeler" },
    { value: "active", label: "En az bir kez giriş yapan" },
    { value: "new", label: "Henüz giriş yapmayan" },
    { value: "admins", label: "Yöneticiler" },
  ];

  async function removeLegacyMember(member: ManagedMember) {
    if (deletingId) return;
    const label = member.display_name || member.email;
    const accepted = window.confirm(
      `“${label}” hesabı kalıcı olarak silinsin mi? Bu işlem geri alınamaz. Yalnızca hiç giriş yapmamış, eski doğrulama döneminden kalmış hesaplar silinebilir.`
    );
    if (!accepted) return;

    setDeletingId(member.user_id);
    setNotice("");
    setError("");
    try {
      const result = await deleteLegacyMember(member.user_id);
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setNotice("Eski, tamamlanmamış hesap güvenli şekilde silindi.");
      router.refresh();
    } catch {
      setError("Hesap silinirken beklenmeyen bir hata oluştu. Tekrar deneyebilirsin.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Toplam hesap</p><p className="mt-1 text-3xl font-bold tabular-nums">{members.length}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Giriş yapmış</p><p className="mt-1 text-3xl font-bold tabular-nums">{activeCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">İlk girişini yapmamış</p><p className="mt-1 text-3xl font-bold tabular-nums">{newCount}</p></CardContent></Card>
        <Card><CardContent className="p-4"><p className="text-sm text-muted-foreground">Yönetici hesabı</p><p className="mt-1 text-3xl font-bold tabular-nums">{adminCount}</p></CardContent></Card>
      </div>

      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">{notice}</p>}
      {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-200">{error}</p>}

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
        {filtered.map((member) => {
          const canRemoveLegacyAccount =
            member.user_id !== currentUserId &&
            member.role !== "admin" &&
            !member.email_confirmed &&
            !member.last_sign_in_at;

          return (
            <Card key={member.user_id}>
              <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-lg font-bold text-primary">
                  {(member.display_name || member.email || "Ü").trim().slice(0, 1).toLocaleUpperCase("tr-TR")}
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{member.display_name || "İsimsiz üye"}</p>
                    <span className="rounded-full bg-muted px-2.5 py-1 text-xs">{member.role === "admin" ? "Yönetici" : "Üye"}</span>
                    <span className={member.last_sign_in_at ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs text-emerald-700 dark:text-emerald-400" : "rounded-full bg-slate-500/10 px-2.5 py-1 text-xs text-muted-foreground"}>
                      {member.last_sign_in_at ? "Kullanıma başlamış" : "Henüz giriş yapmamış"}
                    </span>
                  </div>
                  <p className="break-all text-sm text-muted-foreground">{member.email}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>Kayıt: {formatDate(member.created_at)}</span>
                    <span>Son giriş: {formatDate(member.last_sign_in_at)}</span>
                  </div>
                  <p className="break-all font-mono text-[10px] text-muted-foreground/70">ID: {member.user_id}</p>
                </div>
                <div className="flex w-full flex-col gap-2 lg:w-auto">
                  <form action={updateMemberDisplayName} className="flex w-full gap-2 lg:min-w-72">
                    <input type="hidden" name="user_id" value={member.user_id} />
                    <input name="display_name" defaultValue={member.display_name || ""} required minLength={2} maxLength={40} aria-label={member.display_name ? "Görünen adı düzenle" : "Görünen ad belirle"} placeholder="Görünen ad" className="h-10 min-w-0 flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                    <button type="submit" className="shrink-0 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">Kaydet</button>
                  </form>
                  {canRemoveLegacyAccount && (
                    <button
                      type="button"
                      onClick={() => removeLegacyMember(member)}
                      disabled={deletingId !== null}
                      className="h-10 rounded-xl border border-rose-200 px-4 text-sm font-semibold text-rose-700 transition hover:bg-rose-50 disabled:opacity-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/10"
                    >
                      {deletingId === member.user_id ? "Siliniyor..." : "Eski hesabı sil"}
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
        {filtered.length === 0 && <Card><CardContent className="p-8 text-center text-sm text-muted-foreground">Bu aramayla eşleşen üye bulunamadı.</CardContent></Card>}
      </div>
      <p className="text-xs text-muted-foreground">Güvenlik: E-posta doğrulaması bu projede kayıt şartı değildir. Bu ekrandan yalnızca eski sistemden kalan, hiç giriş yapmamış ve doğrulaması tamamlanmamış öğrenci hesapları temizlenebilir. Yönetici hesapları ve aktif kullanıcılar silinemez.</p>
    </div>
  );
}
