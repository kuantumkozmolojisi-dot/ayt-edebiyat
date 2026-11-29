"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth";

type CreateInput = {
  subject: "ayt_edebiyat" | "tyt_biyoloji";
  mode: "all" | "period" | "topic";
  periodId: string | null;
  topicId: string | null;
  difficulty: "all" | "easy" | "medium" | "hard";
  questionCount: 5 | 10 | 15;
  timeLimitSeconds: 15 | 20 | 30;
  /** 2-100 oyuncu; 0 = sınırsız. */
  maxPlayers: number;
};

async function authenticatedClient() {
  const current = await getCurrentUser();
  if (!current) return { supabase: null, error: "Düello için önce hesabına giriş yapmalısın." };
  return { supabase: createSupabaseServerClient(), error: null };
}

export async function createDuelAction(input: CreateInput) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("create_subject_duel", {
    p_subject: input.subject, p_mode: input.mode, p_period_id: input.periodId, p_topic_id: input.topicId,
    p_difficulty: input.difficulty, p_question_count: input.questionCount,
    p_time_limit_seconds: input.timeLimitSeconds, p_max_players: input.maxPlayers
  });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Düello odası oluşturulamadı." };
  return { ok: true as const, data };
}

export async function joinDuelAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("join_duel", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Düelloya katılınamadı." };
  return { ok: true as const, data };
}

export async function getDuelStateAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("get_duel_state", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Düello bilgileri alınamadı." };
  return { ok: true as const, data };
}

export async function setDuelReadyAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("set_duel_ready", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Hazır durumu kaydedilemedi." };
  return { ok: true as const, data };
}

export async function startDuelAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("start_duel", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Düello başlatılamadı." };
  return { ok: true as const, data };
}

export async function submitDuelAnswerAction(code: string, position: number, selectedOption: string | null) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("submit_duel_answer", {
    p_code: code.trim().toUpperCase(), p_position: position, p_selected_option: selectedOption
  });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Cevap gönderilemedi." };
  return { ok: true as const, data };
}

export async function advanceDuelAction(code: string, position: number) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("advance_duel", { p_code: code.trim().toUpperCase(), p_position: position });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Sonraki soruya geçilemedi." };
  return { ok: true as const, data };
}

export async function heartbeatDuelAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("heartbeat_duel", { p_code: code.trim().toUpperCase() });
  if (error) return { ok: false as const, error: error.message };
  return { ok: true as const, data };
}

export async function forfeitDuelAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("forfeit_duel", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Düellodan çıkılamadı." };
  return { ok: true as const, data };
}

export async function enableDuelSharingAction(code: string) {
  const { supabase, error: authError } = await authenticatedClient();
  if (!supabase) return { ok: false as const, error: authError };
  const { data, error } = await supabase.rpc("enable_duel_sharing", { p_code: code.trim().toUpperCase() });
  if (error || !data) return { ok: false as const, error: error?.message ?? "Paylaşım kartı oluşturulamadı." };
  return { ok: true as const, data };
}
