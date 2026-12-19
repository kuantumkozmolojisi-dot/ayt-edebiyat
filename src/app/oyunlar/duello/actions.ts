"use server";

const MESSAGE = "Canlı düello, Supabase bağımlılığını kaldırmak ve Appwrite gerçek zamanlı oda altyapısını tamamlamak için geçici olarak durduruldu. Bu sırada tek kişilik testleri ve edebiyat oyunlarını kullanabilirsin.";

type CreateDuelActionResult =
  | { ok: true; data: { code: string } }
  | { ok: false; error: string };

export async function createDuelAction(_input: unknown): Promise<CreateDuelActionResult> {
  return { ok: false, error: MESSAGE };
}
export async function joinDuelAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
export async function getDuelStateAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
export async function setDuelReadyAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
export async function submitDuelAnswerAction(_code: string, _position: number, _selectedOption: string | null) {
  return { ok: false as const, error: MESSAGE };
}
export async function advanceDuelAction(_code: string, _position: number) {
  return { ok: false as const, error: MESSAGE };
}
export async function heartbeatDuelAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
export async function forfeitDuelAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
export async function enableDuelSharingAction(_code: string) {
  return { ok: false as const, error: MESSAGE };
}
