import { $, supabase, root, esc, state } from "./context.js";
import { setAuthMode } from "./auth-ui.js";

export function toast(message, error=false) {
  const n=document.createElement("div"); n.className="toast"+(error?" error":""); n.textContent=message;
  $("#toast-region").append(n); setTimeout(()=>n.remove(),4200);
}
export function empty(title, description) {
  return '<div class="empty-state"><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p></div>';
}
export function setOnline(online, label) {
  $(".connection-pill").classList.toggle("online",!!online);
  $("#connection-label").textContent=label;
}
export function avatar(p) {
  if (p && p.avatar_path) return '<span class="avatar"><img src="'+esc(p.avatar_path)+'" alt=""></span>';
  const name=(p && (p.display_name||p.username)) || "Ö";
  return '<span class="avatar">'+esc(name.trim().split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toLocaleUpperCase("tr-TR"))+'</span>';
}
export function updateProfileBar() {
  const name=state.profile?.display_name || (state.user ? "Öğrenci" : "Misafir öğrenci");
  $("#side-name").textContent=name;
  $("#side-status").textContent=state.user ? "Öğrenci hesabı" : "Oturum açılmadı";
  $("#side-avatar").innerHTML=avatar(state.profile || {display_name:name});
  $("#login-open").textContent=state.user ? "Çıkış yap" : "Giriş / Kayıt";
}
export async function loadProfile() {
  if (!state.user) { state.profile=null; updateProfileBar(); return; }
  const {data,error}=await supabase.from("profiles")
    .select("user_id,username,display_name,avatar_path,bio,school_grade,role,is_public")
    .eq("user_id",state.user.id).maybeSingle();
  if (error) console.warn(error.message);
  state.profile=data || null; updateProfileBar();
}
export function needLogin() {
  if (state.user) return true;
  root.innerHTML=empty("Giriş yapmalısın","Bu özelliği kullanmak için NetRota hesabına giriş yap.");
  setAuthMode("login"); $("#auth-dialog").showModal(); toast("Bu özellik için giriş yapmalısın.",true); return false;
}
