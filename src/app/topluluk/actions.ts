"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

function inviteCode() {
  return randomBytes(6).toString("base64url").replace(/[-_]/g, "A").slice(0, 8).toUpperCase();
}

async function requireUser() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/giris");
  return { supabase, user };
}

export async function createStudyGroup(formData: FormData) {
  const { supabase, user } = await requireUser();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (name.length < 3 || name.length > 40 || description.length > 240) {
    redirect("/topluluk?error=validation");
  }

  const { data: profile } = await supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle();
  const displayName = (profile?.display_name || user.email?.split("@")[0] || "Öğrenci").slice(0, 40);
  const { data: group, error } = await supabase.from("study_groups").insert({
    name, description, invite_code: inviteCode(), owner_id: user.id
  }).select("id").single();
  if (error || !group) {
    console.error("Grup oluşturulamadı:", error?.message);
    redirect("/topluluk?error=create");
  }

  const { error: memberError } = await supabase.from("study_group_members").insert({
    group_id: group.id, user_id: user.id, display_name: displayName, member_role: "owner"
  });
  if (memberError) {
    await supabase.from("study_groups").delete().eq("id", group.id).eq("owner_id", user.id);
    console.error("Grup üyeliği oluşturulamadı:", memberError.message);
    redirect("/topluluk?error=create");
  }
  revalidatePath("/topluluk");
  redirect(`/topluluk/${group.id}`);
}

export async function joinStudyGroup(formData: FormData) {
  const { supabase } = await requireUser();
  const code = String(formData.get("invite_code") ?? "").trim().toUpperCase();
  if (!/^[A-Z0-9]{8}$/.test(code)) redirect("/topluluk?error=code");
  const { data: groupId, error } = await supabase.rpc("join_study_group", { p_invite_code: code });
  if (error || !groupId) {
    console.error("Gruba katılma başarısız:", error?.message);
    redirect("/topluluk?error=join");
  }
  revalidatePath("/topluluk");
  redirect(`/topluluk/${groupId}`);
}

export async function removeGroupMember(groupId: string, memberId: string) {
  const { supabase, user } = await requireUser();
  if (!/^[0-9a-f-]{36}$/i.test(groupId) || !/^[0-9a-f-]{36}$/i.test(memberId)) {
    redirect("/topluluk");
  }

  const { data: group, error: groupError } = await supabase
    .from("study_groups").select("owner_id").eq("id", groupId).maybeSingle();
  if (groupError || !group || group.owner_id !== user.id || memberId === user.id) {
    redirect(`/topluluk/${groupId}?error=permission`);
  }

  const { data: removed, error } = await supabase
    .from("study_group_members").delete()
    .eq("group_id", groupId).eq("user_id", memberId).eq("member_role", "member")
    .select("user_id").maybeSingle();

  if (error || !removed) {
    console.error("Üye çıkarılamadı:", error?.message);
    redirect(`/topluluk/${groupId}?error=remove`);
  }

  revalidatePath("/topluluk");
  revalidatePath(`/topluluk/${groupId}`);
  redirect(`/topluluk/${groupId}`);
}

export async function leaveStudyGroup(groupId: string) {
  const { supabase, user } = await requireUser();
  const { data: group } = await supabase.from("study_groups").select("owner_id").eq("id", groupId).maybeSingle();
  if (!group) redirect("/topluluk");
  if (group.owner_id === user.id) {
    const { error } = await supabase.from("study_groups").delete().eq("id", groupId).eq("owner_id", user.id);
    if (error) throw new Error("Grup silinemedi: " + error.message);
  } else {
    const { error } = await supabase.from("study_group_members").delete().eq("group_id", groupId).eq("user_id", user.id);
    if (error) throw new Error("Gruptan ayrılamadın: " + error.message);
  }
  revalidatePath("/topluluk");
  redirect("/topluluk");
}
