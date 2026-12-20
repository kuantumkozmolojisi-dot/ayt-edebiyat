import { supabase, root, state } from "./modules/core.js";
import { toast, avatar, updateProfileBar, needLogin, nav, render } from "./modules/ui.js";
import { courses, showTopic, showLesson, startQuiz, showQuestion, submitQuiz } from "./modules/learning.js";
import { profilePage, saveProfile } from "./modules/profile.js";
import { openChat, sendMessage } from "./modules/messaging.js";
import { community, toggleLike, reportPost, comments, addPost } from "./modules/community.js";
import { markRead } from "./modules/notifications.js";
import { setAuthMode, returnToEmailStep, startSocialLogin, sendPasswordReset, updateRecoveredPassword, login, logout, boot } from "./modules/auth.js";

document.addEventListener("click",async event=>{
  const authModeButton=event.target.closest("[data-auth-mode]");
  if(authModeButton){setAuthMode(authModeButton.dataset.authMode);return;}
  if(event.target.closest("#auth-password-back")){event.preventDefault();returnToEmailStep();return;}
  const page=event.target.closest("[data-page]");
  if(page){nav(page.dataset.page);return;}
  const close=event.target.closest("[data-close]");
  if(close){document.getElementById(close.dataset.close)?.close();return;}
  const b=event.target.closest("[data-action]");
  if(!b)return;
  const a=b.dataset.action,id=b.dataset.id;b.disabled=true;
  try {
    if(a==="refresh") await render();
    else if(a==="subject"||a==="filter-subject"){state.subjectFilter=id;nav("courses");}
    else if(a==="topic-lessons") await showTopic(id);
    else if(a==="lesson") await showLesson(id);
    else if(a==="complete-lesson"){if(needLogin()){const now=new Date().toISOString();const r=await supabase.from("lesson_progress").upsert({user_id:state.user.id,lesson_id:id,status:"completed",completion_percent:100,started_at:now,completed_at:now},{onConflict:"user_id,lesson_id"});if(r.error)throw r.error;toast("Konu ilerlemene kaydedildi.");await showLesson(id);}}
    else if(a==="start-quiz") await startQuiz(id);
    else if(a==="choose"){state.answers[state.questions[state.qIndex].id]=id;showQuestion();}
    else if(a==="previous"){state.qIndex=Math.max(0,state.qIndex-1);showQuestion();}
    else if(a==="next"){state.qIndex=Math.min(state.questions.length-1,state.qIndex+1);showQuestion();}
    else if(a==="submit-quiz") await submitQuiz();
    else if(a==="start-chat") await openChat(id);
    else if(a==="open-chat"){const m=await supabase.from("conversation_members").select("user_id").eq("conversation_id",id).neq("user_id",state.user.id);if(m.error)throw m.error;if(!m.data?.[0])throw new Error("Konuşma üyesi bulunamadı.");await openChat(m.data[0].user_id,id);}
    else if(a==="like") await toggleLike(id);
    else if(a==="comments") await comments(id);
    else if(a==="report") await reportPost(id);
    else if(a==="mark-read") await markRead();
  } catch(e){console.error(e);toast(e.message||"İşlem tamamlanamadı.",true);}
  finally {b.disabled=false;}
});
// Bind OAuth buttons directly so their click never falls through to the email form.
document.querySelectorAll("[data-auth-provider]").forEach(button => {
  button.dataset.label = button.querySelector(".oauth-title")?.textContent?.trim() || button.textContent.trim();
  button.addEventListener("click", async event => {
    event.preventDefault();
    event.stopPropagation();
    await startSocialLogin(button.dataset.authProvider, button);
  });
});

$("#auth-forgot-password").addEventListener("click", () => void sendPasswordReset());
$("#auth-recovery-submit").addEventListener("click", () => void updateRecoveredPassword());
$("#auth-recovery-cancel").addEventListener("click", () => setAuthMode("login"));


document.addEventListener("submit",async event=>{
  const f=event.target;
  try {
    if(f.id==="auth-form"){event.preventDefault();await login(event);}
    else if(f.id==="profile-form"){event.preventDefault();await saveProfile(f);}
    else if(f.id==="chat-form"){event.preventDefault();await sendMessage(f);}
    else if(f.id==="post-form"){event.preventDefault();await addPost(f);}
  } catch(e){console.error(e);toast(e.message||"İşlem tamamlanamadı.",true);}
});
document.addEventListener("change",async event=>{
  if(event.target.id==="avatar-file"){
    try {
      const f=event.target.files?.[0];if(!f)return;
      if(f.size>2*1024*1024)throw new Error("Fotoğraf en fazla 2 MB olabilir.");
      if(!["image/jpeg","image/png","image/webp","image/avif"].includes(f.type))throw new Error("Desteklenmeyen fotoğraf türü.");
      const path=state.user.id+"/"+Date.now()+"."+(f.name.split(".").pop()||"jpg");
      const u=await supabase.storage.from("avatars").upload(path,f,{upsert:true,contentType:f.type});if(u.error)throw u.error;
      const url=supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
      const p=await supabase.from("profiles").update({avatar_path:url}).eq("user_id",state.user.id).select().single();if(p.error)throw p.error;
      state.profile=p.data;updateProfileBar();toast("Profil fotoğrafın güncellendi.");await profilePage();
    } catch(e){toast(e.message||"Fotoğraf yüklenemedi.",true);}
  }
});
$("#login-open").addEventListener("click",async()=>{if(state.user){try{await logout();}catch(e){toast(e.message,true);}}else {setAuthMode("login");$("#auth-dialog").showModal();}});
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
root.addEventListener("click",async event=>{
  if(event.target.id==="community-login"){setAuthMode("login");$("#auth-dialog").showModal();}
  if(event.target.id==="logout-button"){try{await logout();}catch(e){toast(e.message,true);}}
});
root.addEventListener("input",event=>{
  if(event.target.id==="people-search"){
    const term=event.target.value.toLocaleLowerCase("tr-TR");
    document.querySelectorAll("#people-list .person-row").forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase("tr-TR").includes(term));
  }
});

// PWA installation: browsers expose the native install prompt through this event.

let deferredInstallPrompt = null;
const installAppButton = document.querySelector("#install-app-button");
const isAppInstalled = () =>
  window.matchMedia?.("(display-mode: standalone)")?.matches ||
  window.navigator.standalone === true;

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  if (installAppButton) {
    installAppButton.hidden = false;
    installAppButton.textContent = "↓ Uygulamayı yükle";
  }
});

window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  if (installAppButton) installAppButton.textContent = "✓ Uygulama yüklendi";
  toast("NetRota ana ekranına eklendi. İyi çalışmalar!");
});

if (installAppButton) {
  installAppButton.addEventListener("click", async () => {
    if (isAppInstalled()) {
      toast("NetRota zaten cihazına yüklenmiş. Ana ekrandaki simgesinden açabilirsin.");
      return;
    }

    if (deferredInstallPrompt) {
      installAppButton.disabled = true;
      try {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice?.outcome === "accepted") {
          installAppButton.textContent = "✓ Yükleme seçildi";
          toast("NetRota yükleniyor. İşlem tamamlanınca ana ekranında görünecek.");
        } else {
          toast("Yükleme iptal edildi. İstediğin zaman tekrar deneyebilirsin.");
        }
      } catch (error) {
        console.warn("NetRota install prompt failed:", error);
        toast("Otomatik yükleme açılamadı. Tarayıcı menüsünden 'Ana ekrana ekle' seçeneğini kullan.", true);
      } finally {
        deferredInstallPrompt = null;
        installAppButton.disabled = false;
      }
      return;
    }

    const ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) {
      toast("iPhone/iPad: Safari'de Paylaş düğmesine bas, ardından 'Ana Ekrana Ekle'yi seç.");
    } else if (/Android/i.test(ua)) {
      toast("Tarayıcı menüsünü (⋮) aç ve 'Uygulamayı yükle' veya 'Ana ekrana ekle' seçeneğine dokun. Seçenek görünmüyorsa sayfayı yenileyip tekrar dene.");
    } else {
      toast("Tarayıcı menüsünden 'Uygulamayı yükle' veya 'Kısayol oluştur' seçeneğini kullan.");
    }
  });
}


void boot();
