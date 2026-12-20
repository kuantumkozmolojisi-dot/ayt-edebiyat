import { $, supabase, root, state } from "./context.js";
import { toast, needLogin, updateProfileBar } from "./ui.js";
import { nav, render } from "./router.js";
import { showTopic, showLesson, startQuiz, showQuestion, submitQuiz, openLessonReader, closeLessonReader, adjustReaderFont, toggleReaderTheme } from "./learning.js";
import { profilePage, saveProfile } from "./student.js";
import { openChat, sendMessage, toggleLike, comments, reportPost, markRead, addPost } from "./social.js";
import { setAuthMode, returnToEmailStep } from "./auth-ui.js";
import { startSocialLogin, sendPasswordReset, updateRecoveredPassword, login, logout } from "./auth.js";

export function registerAppEvents() {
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
      else if(a==="lesson-reader"){await showLesson(id);openLessonReader();}
      else if(a==="complete-lesson"){if(needLogin()){const now=new Date().toISOString();const r=await supabase.from("lesson_progress").upsert({user_id:state.user.id,lesson_id:id,status:"completed",completion_percent:100,started_at:now,completed_at:now},{onConflict:"user_id,lesson_id"});if(r.error)throw r.error;toast("Konu ilerlemene kaydedildi.");await showLesson(id);}}
      else if(a==="start-quiz") await startQuiz(id);
      else if(a==="choose"){state.answers[state.questions[state.qIndex].id]=id;showQuestion();}
      else if(a==="previous"){state.qIndex=Math.max(0,state.qIndex-1);showQuestion();}
      else if(a==="next"){state.qIndex=Math.min(state.questions.length-1,state.qIndex+1);showQuestion();}
      else if(a==="submit-quiz") await submitQuiz();
      else if(a==="open-reader") openLessonReader();
      else if(a==="close-reader") closeLessonReader();
      else if(a==="reader-font-down") adjustReaderFont(-2);
      else if(a==="reader-font-up") adjustReaderFont(2);
      else if(a==="reader-theme") toggleReaderTheme();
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
}
