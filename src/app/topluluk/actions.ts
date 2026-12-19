"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { APPWRITE_DATABASE_ID, createAppwriteSessionClient, getAppwriteSessionSecret, ID, Permission, Query, Role, TablesDB } from "@/lib/appwrite/server";
import { appwriteAdminFetch, appwritePath } from "@/lib/appwrite/admin";
import { getCurrentUser } from "@/lib/auth";

function inviteCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(8);
  return Array.from(bytes, (value) => alphabet[value % alphabet.length]).join("");
}
function safeId(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9][a-zA-Z0-9._-]{0,35}$/.test(value);
}
function groupPath(groupId: string, table: string) {
  return `/databases/${APPWRITE_DATABASE_ID}/tables/${table}/rows?queries%5B%5D=${encodeURIComponent(JSON.stringify({method:"equal",attribute:"group_id",values:[groupId]}))}&queries%5B%5D=${encodeURIComponent(JSON.stringify({method:"limit",values:[100]}))}`;
}
function memberPermissions(userIds: string[], ownerId: string, rowUserId: string) {
  const permissions = [...new Set(userIds)].map((id) => `read("user:${id}")`);
  permissions.push(`update("user:${rowUserId}")`, `delete("user:${rowUserId}")`);
  if (ownerId !== rowUserId) permissions.push(`update("user:${ownerId}")`, `delete("user:${ownerId}")`);
  return permissions;
}
async function syncGroupPermissions(groupId: string, ownerId: string, members: any[]) {
  const userIds = [...new Set(members.map((member) => String(member.user_id)))];
  const groupPermissions = userIds.map((id) => `read("user:${id}")`);
  groupPermissions.push(`update("user:${ownerId}")`, `delete("user:${ownerId}")`);
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_groups/rows/${appwritePath(groupId)}`, {
    method: "PATCH", body: JSON.stringify({ permissions: groupPermissions }),
  });
  await Promise.all(members.map((member) => appwriteAdminFetch(
    `/databases/${APPWRITE_DATABASE_ID}/tables/study_group_members/rows/${appwritePath(member.$id)}`,
    { method: "PATCH", body: JSON.stringify({ permissions: memberPermissions(userIds, ownerId, member.user_id) }) },
  )));
  const messageResponse = await appwriteAdminFetch<{ rows?: any[] }>(groupPath(groupId, "study_group_messages"));
  await Promise.all((messageResponse.rows ?? []).map((message) => {
    const permissions = userIds.map((id) => `read("user:${id}")`);
    permissions.push(`delete("user:${message.user_id}")`, `delete("user:${ownerId}")`);
    return appwriteAdminFetch(
      `/databases/${APPWRITE_DATABASE_ID}/tables/study_group_messages/rows/${appwritePath(message.$id)}`,
      { method: "PATCH", body: JSON.stringify({ permissions }) },
    );
  }));
}

async function requireUser() {
  const current = await getCurrentUser();
  const secret = await getAppwriteSessionSecret();
  if (!current || !secret) redirect("/giris");
  return { current, tables: new TablesDB(createAppwriteSessionClient(secret)) };
}

export async function createStudyGroup(formData: FormData) {
  const { current, tables } = await requireUser();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (name.length < 3 || name.length > 40 || description.length > 240) redirect("/topluluk?error=validation");

  const groupId = ID.unique();
  const code = inviteCode();
  const userId = current.user.id;
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_groups",
    rowId: groupId,
    data: { owner_id: userId, name, description, invite_code: code, created_at: new Date().toISOString() },
    permissions: [
      Permission.read(Role.user(userId)),
      Permission.update(Role.user(userId)),
      Permission.delete(Role.user(userId)),
    ],
  });
  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_group_members",
    rowId: ID.unique(),
    data: { group_id: groupId, user_id: userId, display_name: current.profile?.display_name || current.user.name || "Öğrenci", member_role: "owner", created_at: new Date().toISOString() },
    permissions: [Permission.read(Role.user(userId)), Permission.update(Role.user(userId)), Permission.delete(Role.user(userId))],
  });

  revalidatePath("/topluluk");
  redirect(`/topluluk/${groupId}`);
}

export async function joinStudyGroup(formData: FormData) {
  const { current } = await requireUser();
  const code = String(formData.get("invite_code") ?? "").trim().toUpperCase();
  if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code)) redirect("/topluluk?error=code");

  try {
    const query = encodeURIComponent(JSON.stringify({method:"equal",attribute:"invite_code",values:[code]}));
    const limit = encodeURIComponent(JSON.stringify({method:"limit",values:[1]}));
    const response = await appwriteAdminFetch<{ rows?: any[] }>(
      `/databases/${APPWRITE_DATABASE_ID}/tables/study_groups/rows?queries%5B%5D=${query}&queries%5B%5D=${limit}`
    );
    const group = response.rows?.[0];
    if (!group) redirect("/topluluk?error=join");

    const membersResult = await appwriteAdminFetch<{ rows?: any[] }>(groupPath(group.$id, "study_group_members"));
    const members = membersResult.rows ?? [];
    if (members.some((member) => member.user_id === current.user.id)) redirect(`/topluluk/${group.$id}`);

    const nextMember = {
      $id: ID.unique(),
      user_id: current.user.id,
      display_name: current.profile?.display_name || current.user.name || "Öğrenci",
      member_role: "member",
    };
    const ids = [...members.map((member) => String(member.user_id)), current.user.id];
    await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_group_members/rows`, {
      method: "POST",
      body: JSON.stringify({
        rowId: nextMember.$id,
        data: { group_id: group.$id, user_id: nextMember.user_id, display_name: nextMember.display_name, member_role: nextMember.member_role, created_at: new Date().toISOString() },
        permissions: memberPermissions(ids, group.owner_id, current.user.id),
      }),
    });
    await syncGroupPermissions(group.$id, group.owner_id, [...members, nextMember]);
    revalidatePath("/topluluk");
    redirect(`/topluluk/${group.$id}`);
  } catch (error) {
    if (error && typeof error === "object" && "digest" in error) throw error;
    console.error("Appwrite grup katılımı başarısız:", error);
    redirect("/topluluk?error=join");
  }
}

export async function removeGroupMember(groupId: string, memberId: string) {
  const { current } = await requireUser();
  if (!safeId(groupId) || !safeId(memberId) || memberId === current.user.id) redirect("/topluluk");
  const group = await appwriteAdminFetch<any>(`/databases/${APPWRITE_DATABASE_ID}/tables/study_groups/rows/${appwritePath(groupId)}`);
  if (group.owner_id !== current.user.id) redirect(`/topluluk/${groupId}?error=permission`);

  const memberResponse = await appwriteAdminFetch<{ rows?: any[] }>(groupPath(groupId, "study_group_members"));
  const members = memberResponse.rows ?? [];
  const target = members.find((member) => member.user_id === memberId && member.member_role !== "owner");
  if (!target) redirect(`/topluluk/${groupId}?error=remove`);
  await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_group_members/rows/${appwritePath(target.$id)}`, { method: "DELETE" });
  const remaining = members.filter((member) => member.$id !== target.$id);
  await syncGroupPermissions(groupId, group.owner_id, remaining);
  revalidatePath("/topluluk");
  revalidatePath(`/topluluk/${groupId}`);
  redirect(`/topluluk/${groupId}`);
}

export async function leaveStudyGroup(groupId: string) {
  const { current } = await requireUser();
  if (!safeId(groupId)) redirect("/topluluk");
  const group = await appwriteAdminFetch<any>(`/databases/${APPWRITE_DATABASE_ID}/tables/study_groups/rows/${appwritePath(groupId)}`);
  const memberResponse = await appwriteAdminFetch<{ rows?: any[] }>(groupPath(groupId, "study_group_members"));
  const members = memberResponse.rows ?? [];
  const own = members.find((member) => member.user_id === current.user.id);
  if (!own) redirect("/topluluk");

  if (group.owner_id === current.user.id) {
    const messageResponse = await appwriteAdminFetch<{ rows?: any[] }>(groupPath(groupId, "study_group_messages"));
    await Promise.all([
      ...(messageResponse.rows ?? []).map((row) => appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_group_messages/rows/${appwritePath(row.$id)}`, {method:"DELETE"})),
      ...members.map((row) => appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_group_members/rows/${appwritePath(row.$id)}`, {method:"DELETE"})),
    ]);
    await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_groups/rows/${appwritePath(groupId)}`, {method:"DELETE"});
  } else {
    await appwriteAdminFetch(`/databases/${APPWRITE_DATABASE_ID}/tables/study_group_members/rows/${appwritePath(own.$id)}`, {method:"DELETE"});
    await syncGroupPermissions(groupId, group.owner_id, members.filter((member) => member.$id !== own.$id));
  }
  revalidatePath("/topluluk");
  redirect("/topluluk");
}

export async function sendStudyGroupMessage(groupId: string, rawBody: string) {
  const { current, tables } = await requireUser();
  if (!safeId(groupId)) throw new Error("Geçersiz grup.");
  const body = String(rawBody ?? "").trim();
  if (!body || body.length > 1000) throw new Error("Mesaj 1–1000 karakter arasında olmalı.");

  const membersResponse = await tables.listRows({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_group_members",
    queries: [Query.equal("group_id", groupId), Query.limit(100)],
  });
  const members = membersResponse.rows ?? [];
  if (!members.some((member: any) => member.user_id === current.user.id)) throw new Error("Bu grubun sohbetine erişimin yok.");
  const permissions = [...new Set(members.map((member) => String(member.user_id)))].map((id) => Permission.read(Role.user(id)));
  permissions.push(Permission.delete(Role.user(current.user.id)));
  permissions.push(Permission.delete(Role.user(String(members.find((member) => member.member_role === "owner")?.user_id ?? current.user.id))));

  await tables.createRow({
    databaseId: APPWRITE_DATABASE_ID,
    tableId: "study_group_messages",
    rowId: ID.unique(),
    data: {
      group_id: groupId,
      user_id: current.user.id,
      display_name: current.profile?.display_name || current.user.name || "Öğrenci",
      body,
      created_at: new Date().toISOString(),
    },
    permissions,
  });
  revalidatePath(`/topluluk/${groupId}`);
}
