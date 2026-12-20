import { supabase, root, date, state } from "./core.js";
import { empty, needLogin } from "./ui.js";

export async function markRead() {
  if(!needLogin()) return;
  const {error}=await supabase.from("notifications").update({is_read:true}).eq("user_id",state.user.id).eq("is_read",false);
  if(error) throw error; await notifications();
}
