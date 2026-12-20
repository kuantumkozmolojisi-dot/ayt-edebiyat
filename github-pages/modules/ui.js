import { supabase, root, $, esc, state, names } from "./core.js";
import { home, courses, tests, progress } from "./learning.js";
import { profilePage } from "./profile.js";
import { messagesPage } from "./messaging.js";
import { community } from "./community.js";
import { notifications } from "./notifications.js";
import { setAuthMode, login } from "./auth.js";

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

export function nav(page) {
  if (!names[page]) return;
  if (state.channel) { supabase.removeChannel(state.channel); state.channel=null; }
  state.page=page; state.quiz=null; state.questions=[]; state.expandedPost=null;
  $("#page-title").textContent=names[page];
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
  $("#sidebar").classList.remove("open");
  void render();
}

export async function render() {
  root.innerHTML='<div class="loading-card"><span class="spinner"></span><b>'+esc(names[state.page])+' yükleniyor…</b><p>Supabase verileri getiriliyor.</p></div>';
  try {
    if(state.page==="home") await home();
    else if(state.page==="courses") await courses();
    else if(state.page==="tests") await tests();
    else if(state.page==="progress") await progress();
    else if(state.page==="profile") await profilePage();
    else if(state.page==="messages") await messagesPage();
    else if(state.page==="community") await community();
    else if(state.page==="notifications") await notifications();
  } catch(e) {
    console.error(e);
    root.innerHTML=empty("Bu bölüm yüklenemedi",e.message || "Bağlantını kontrol edip yeniden dene.")+'<button class="secondary-button" data-action="refresh">Yenile</button>';
  }
}
