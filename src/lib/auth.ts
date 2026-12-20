import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  return { user, profile };
}

export async function requireAdmin() {
  const current = await getCurrentUser();
  if (!current || current.profile?.role !== "admin") {
    throw new Error("Bu işlem için yönetici yetkisi gerekir.");
  }
  return current;
}
