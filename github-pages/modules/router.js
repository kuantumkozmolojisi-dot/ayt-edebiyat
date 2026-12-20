import { $, root, esc, state, names, supabase } from "./context.js";
import { empty } from "./ui.js";
import { home, courses, tests } from "./learning.js";
import { progress, profilePage } from "./student.js";
import { messagesPage, community, notifications } from "./social.js";

export function nav(page) {
  if (!names[page]) return;
  if (state.channel) { supabase.removeChannel(state.channel); state.channel=null; }
  state.page=page; state.quiz=null; state.questions=[]; state.expandedPost=null;
  $("#page-title").textContent=names[page];
  document.querySelectorAll(".nav-item,.bottom-nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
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
    else if(state.page==="mistakes") root.innerHTML=empty("Hatalarım","Yanlış cevaplarını konu ve test bazında tekrar edebileceğin alan. Bu Pages sürümünde yanlış cevap verisi henüz bağlanmadı.")+'<button class="primary-button" data-page="tests">Test çöz →</button>';
    else if(state.page==="duel") root.innerHTML=empty("Düello alanı","Canlı düello arayüzü bu Pages sürümünde henüz etkin değil. Öğrenci hesabın ve mevcut kayıtların korunur.")+'<button class="secondary-button" data-page="community">Topluluğa git →</button>';
    else if(state.page==="games") root.innerHTML=empty("Oyun alanı","Eğitsel oyunlar bölümü bu Pages sürümünde henüz etkin değil. Yeni oyunlar bağlandığında burada görünecek.")+'<button class="secondary-button" data-page="courses">Derslere dön →</button>';
  } catch(e) {
    console.error(e);
    root.innerHTML=empty("Bu bölüm yüklenemedi",e.message || "Bağlantını kontrol edip yeniden dene.")+'<button class="secondary-button" data-action="refresh">Yenile</button>';
  }
}
