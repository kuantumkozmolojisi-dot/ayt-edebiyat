import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.1";

const cfg = window.NETROTA_CONFIG || {};
const supabase = createClient(cfg.SUPABASE_URL || "", cfg.SUPABASE_PUBLISHABLE_KEY || "", {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, flowType: "pkce", storage: window.localStorage }
});
const root = document.getElementById("app-root");
const $ = (s, el = document) => el.querySelector(s);
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const rel = (v) => Array.isArray(v) ? (v[0] || null) : v;
const date = (v) => v ? new Intl.DateTimeFormat("tr-TR", { day:"numeric",month:"short",hour:"2-digit",minute:"2-digit" }).format(new Date(v)) : "";
const state = { user:null, profile:null, page:"home", authMode:"login", authStep:"email", subjects:[], topics:[], quiz:null, questions:[], answers:{}, qIndex:0, conversation:null, peer:null, channel:null, expandedPost:null };
const names = { home:"Genel Bakış",courses:"Dersler ve Konular",tests:"Soru Bankası",progress:"İlerlemem",messages:"Mesajlar",community:"Topluluk",notifications:"Bildirimler",profile:"Öğrenci Profilim" };

function toast(message, error=false) {
  const n=document.createElement("div"); n.className="toast"+(error?" error":""); n.textContent=message;
  $("#toast-region").append(n); setTimeout(()=>n.remove(),4200);
}
function empty(title, description) {
  return '<div class="empty-state"><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p></div>';
}
function setOnline(online, label) {
  $(".connection-pill").classList.toggle("online",!!online);
  $("#connection-label").textContent=label;
}
function avatar(p) {
  if (p && p.avatar_path) return '<span class="avatar"><img src="'+esc(p.avatar_path)+'" alt=""></span>';
  const name=(p && (p.display_name||p.username)) || "Ö";
  return '<span class="avatar">'+esc(name.trim().split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toLocaleUpperCase("tr-TR"))+'</span>';
}
function updateProfileBar() {
  const name=state.profile?.display_name || (state.user ? "Öğrenci" : "Misafir öğrenci");
  $("#side-name").textContent=name;
  $("#side-status").textContent=state.user ? "Öğrenci hesabı" : "Oturum açılmadı";
  $("#side-avatar").innerHTML=avatar(state.profile || {display_name:name});
  $("#login-open").textContent=state.user ? "Çıkış yap" : "Giriş / Kayıt";
}
async function loadProfile() {
  if (!state.user) { state.profile=null; updateProfileBar(); return; }
  const {data,error}=await supabase.from("profiles")
    .select("user_id,username,display_name,avatar_path,bio,school_grade,role,is_public")
    .eq("user_id",state.user.id).maybeSingle();
  if (error) console.warn(error.message);
  state.profile=data || null; updateProfileBar();
}
function needLogin() {
  if (state.user) return true;
  root.innerHTML=empty("Giriş yapmalısın","Bu özelliği kullanmak için NetRota hesabına giriş yap.");
  setAuthMode("login"); $("#auth-dialog").showModal(); toast("Bu özellik için giriş yapmalısın.",true); return false;
}
function nav(page) {
  if (!names[page]) return;
  if (state.channel) { supabase.removeChannel(state.channel); state.channel=null; }
  state.page=page; state.quiz=null; state.questions=[]; state.expandedPost=null;
  $("#page-title").textContent=names[page];
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===page));
  $("#sidebar").classList.remove("open");
  void render();
}
async function render() {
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
async function home() {
  const results=await Promise.all([
    supabase.from("subjects").select("id,name,slug,description").eq("is_published",true).order("sort_order"),
    supabase.from("topics").select("id",{count:"exact",head:true}).eq("is_published",true),
    supabase.from("lessons").select("id",{count:"exact",head:true}).eq("is_published",true),
    supabase.from("quizzes").select("id",{count:"exact",head:true}).eq("is_published",true)
  ]);
  state.subjects=results[0].data || [];
  let attempts=0,complete=0;
  if(state.user) {
    const a=await supabase.from("quiz_attempts").select("id",{count:"exact",head:true}).eq("user_id",state.user.id);
    const p=await supabase.from("lesson_progress").select("lesson_id",{count:"exact",head:true}).eq("user_id",state.user.id).eq("status","completed");
    attempts=a.count||0; complete=p.count||0;
  }
  const first=(state.profile?.display_name||"Öğrenci").split(/\s+/)[0];
  const icons={edebiyat:"📚",turkce:"✍️",tarih:"🏛️",fizik:"⚛️",biyoloji:"🌿",kimya:"⚗️"};
  const cards=state.subjects.map(s=>'<button class="course-card" data-action="subject" data-id="'+s.id+'"><div class="course-top"><span class="course-icon">'+(icons[s.slug]||"▤")+'</span><span class="course-count">Ders alanı ↗</span></div><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p><span class="course-link">Konuları görüntüle →</span></button>').join("");
  root.innerHTML='<section class="hero"><div><div class="eyebrow">BUGÜN KENDİN İÇİN BİR ADIM</div><h1>'+(state.user?"Hoş geldin, "+esc(first)+".":"Hedefine giden rota burada başlar.")+'</h1><p>NetRota; konu öğrenme, soru çözme, ilerlemeni izleme ve diğer öğrencilerle birlikte çalışma alanın. İstediğin dersten başla, ritmini kendin belirle.</p><div class="hero-actions"><button class="gold-button" data-page="courses">Dersleri keşfet →</button><button class="secondary-button" data-page="tests">Soru çöz</button></div></div><div class="hero-visual"><div class="orbit"><div class="orbit-mark">N</div><span class="orbit-dot one">✦</span><span class="orbit-dot two">↗</span><span class="orbit-dot three">✓</span></div><span class="hero-note">Öğren · Uygula · İlerle</span></div></section>'+
  '<section class="stats-grid"><article class="stat-card"><div class="stat-top">Aktif ders</div><div class="stat-value">'+state.subjects.length+'</div><div class="stat-foot">Öğrenme alanı</div></article><article class="stat-card"><div class="stat-top">Konu başlığı</div><div class="stat-value">'+(results[1].count||0)+'</div><div class="stat-foot">Yayınlanmış konu</div></article><article class="stat-card"><div class="stat-top">Konu anlatımı</div><div class="stat-value">'+(results[2].count||0)+'</div><div class="stat-foot">Çalışmaya hazır içerik</div></article><article class="stat-card"><div class="stat-top">Test / deneme</div><div class="stat-value">'+(results[3].count||0)+'</div><div class="stat-foot">'+(state.user?attempts+" tamamladığın test":"Giriş yapınca geçmişin kaydedilir")+'</div></article></section>'+
  '<div class="section-head"><div><div class="section-kicker">KEŞFET</div><h2>Ders alanları</h2><p>İlgilendiğin dersi seçerek konulara geç.</p></div><button class="text-link" data-page="courses">Tüm dersler →</button></div><section class="course-grid">'+(cards||empty("Henüz ders eklenmemiş","Ders içerikleri yayımlandığında burada görünecek."))+'</section>'+
  '<div class="section-head"><div><div class="section-kicker">ÖĞRENCİ ALANI</div><h2>Çalışma alanın</h2><p>'+(state.user?complete+" tamamlanmış konu · "+attempts+" test kaydı":"Çalışma geçmişini kaydetmek için hesabına giriş yap.")+'</p></div></div><section class="grid-2"><article class="panel"><h3>İlerlemeni takip et</h3><p class="panel-sub">Tamamladığın konular ve test sonuçların kişisel hesabında saklanır.</p><button class="primary-button" style="margin-top:14px" data-page="progress">İlerlememi gör</button></article><article class="panel"><h3>Birlikte öğren</h3><p class="panel-sub">Diğer öğrencilerle mesajlaş, topluluk gönderilerini oku ve fikir paylaş.</p><button class="secondary-button" style="margin-top:14px" data-page="community">Topluluğa katıl</button></article></section>';
}
async function courses(subjectId) {
  const [s,t]=await Promise.all([
    supabase.from("subjects").select("id,name,slug,description").eq("is_published",true).order("sort_order"),
    supabase.from("topics").select("id,subject_id,slug,title,summary").eq("is_published",true).order("sort_order")
  ]);
  if(s.error) throw s.error; if(t.error) throw t.error;
  state.subjects=s.data||[]; state.topics=t.data||[];
  const selected=subjectId || state.subjectFilter || "all"; state.subjectFilter=selected;
  const visible=selected==="all"?state.topics:state.topics.filter(x=>x.subject_id===selected);
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">ÖĞRENME KÜTÜPHANESİ</div><h1>Dersler ve konu anlatımları</h1><p>Önce dersi seç, sonra konu anlatımını aç. Tamamladığın konuları öğrenci panelinde takip edebilirsin.</p></div></div>'+
  '<div class="filter-bar"><button class="filter-chip '+(selected==="all"?"active":"")+'" data-action="filter-subject" data-id="all">Tüm dersler</button>'+state.subjects.map(x=>'<button class="filter-chip '+(selected===x.id?"active":"")+'" data-action="filter-subject" data-id="'+x.id+'">'+esc(x.name)+'</button>').join("")+'</div>'+
  '<section class="course-grid">'+state.subjects.filter(x=>selected==="all"||x.id===selected).map(x=>'<button class="course-card" data-action="filter-subject" data-id="'+x.id+'"><div class="course-icon">▤</div><h3>'+esc(x.name)+'</h3><p>'+esc(x.description)+'</p><span class="course-link">Konuları görüntüle →</span></button>').join("")+'</section>'+
  '<div class="section-head"><div><div class="section-kicker">KONU LİSTESİ</div><h2>'+(selected==="all"?"Yayınlanmış konular":esc(state.subjects.find(x=>x.id===selected)?.name||"Ders konuları"))+'</h2><p>'+visible.length+' konu başlığı</p></div></div><section class="panel">'+(visible.map((x,i)=>'<div class="topic-row"><span class="topic-bullet">'+String(i+1).padStart(2,"0")+'</span><div class="row-main"><b>'+esc(x.title)+'</b><small>'+esc(x.summary)+'</small></div><button class="text-link" data-action="topic-lessons" data-id="'+x.id+'">Anlatımı aç →</button></div>').join("")||empty("Bu derste henüz konu yok","Yeni konu anlatımları eklendikçe burada listelenecek."))+'</section>';
}
async function showTopic(id) {
  const {data,error}=await supabase.from("lessons").select("id,title,summary,estimated_minutes,topics(title,subjects(name))").eq("topic_id",id).eq("is_published",true).order("sort_order");
  if(error) throw error;
  if(!data?.length) { toast("Bu konuya henüz anlatım eklenmemiş."); return; }
  const topic=rel(data[0].topics);
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">'+esc(rel(topic?.subjects)?.name||"DERS")+'</div><h1>'+esc(topic?.title||"Konu anlatımı")+'</h1><p>Konu anlatımlarını seçerek çalış.</p></div><button class="secondary-button" data-page="courses">← Konulara dön</button></div><section class="panel">'+data.map(l=>'<div class="lesson-row"><span class="topic-bullet">▤</span><div class="row-main"><b>'+esc(l.title)+'</b><small>'+esc(l.summary)+' · '+l.estimated_minutes+' dk</small></div><button class="primary-button" data-action="lesson" data-id="'+l.id+'">Oku</button></div>').join("")+'</section>';
}
async function showLesson(id) {
  const {data:l,error}=await supabase.from("lessons").select("id,title,summary,content_markdown,key_points,estimated_minutes,topic_id,topics(title,subjects(name))").eq("id",id).eq("is_published",true).single();
  if(error) throw error;
  let progress=null;
  if(state.user) { const p=await supabase.from("lesson_progress").select("status").eq("user_id",state.user.id).eq("lesson_id",id).maybeSingle(); progress=p.data; }
  const t=rel(l.topics), points=Array.isArray(l.key_points)?l.key_points:[];
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">'+esc(rel(t?.subjects)?.name||"DERS")+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.summary)+'</p></div><button class="secondary-button" data-action="topic-lessons" data-id="'+l.topic_id+'">← Konuya dön</button></div><article class="content-card"><span class="badge gold">'+l.estimated_minutes+' dakikalık çalışma</span><div class="lesson-content">'+markdown(l.content_markdown)+'</div>'+(points.length?'<div class="section-head"><div><div class="section-kicker">HIZLI TEKRAR</div><h2>Aklında kalması gerekenler</h2></div></div><div class="key-points">'+points.map(x=>'<div class="key-point">'+esc(x)+'</div>').join("")+'</div>':"")+'<div class="quiz-actions"><span class="badge '+(progress?.status==="completed"?"green":"gray")+'">'+(progress?.status==="completed"?"Tamamlandı":"Çalışma kaydı")+'</span><button class="primary-button" data-action="complete-lesson" data-id="'+l.id+'">'+(progress?.status==="completed"?"Tamamlandı ✓":"Konuyu tamamladım")+'</button></div></article>';
}
function markdown(text) {
  const lines=esc(text||"").split(/\r?\n/); let html="",list=false;
  for(const line of lines) { const t=line.trim(); if(!t) { if(list){html+="</ul>";list=false;} continue; }
    if(t.startsWith("## ")) { if(list){html+="</ul>";list=false;} html+="<h2>"+t.slice(3)+"</h2>"; }
    else if(t.startsWith("### ")) { if(list){html+="</ul>";list=false;} html+="<h3>"+t.slice(4)+"</h3>"; }
    else if(t.startsWith("- ")) { if(!list){html+="<ul>";list=true;} html+="<li>"+t.slice(2)+"</li>"; }
    else { if(list){html+="</ul>";list=false;} html+="<p>"+t.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")+"</p>"; }
  }
  if(list) html+="</ul>"; return html;
}
async function completeLesson(id) {
  if(!needLogin()) return;
  const now=new Date().toISOString();
  const {error}=await supabase.from("lesson_progress").upsert({user_id:state.user.id,lesson_id:id,status:"completed",completion_percent:100,started_at:now,completed_at:now},{onConflict:"user_id,lesson_id"});
  if(error) throw error; toast("Konu ilerlemene kaydedildi."); await showLesson(id);
}
async function tests() {
  const {data,error}=await supabase.from("quizzes").select("id,title,description,duration_minutes,kind,subjects(name),quiz_questions(question_id)").eq("is_published",true).order("created_at",{ascending:false});
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">SORU BANKASI</div><h1>Testler ve denemeler</h1><p>Dersini seç, süreli mini testleri çöz ve sonuçlarını öğrenci hesabında biriktir.</p></div><span class="badge gold">'+(data?.length||0)+' yayınlanmış test</span></div><section class="course-grid">'+(data||[]).map(q=>'<article class="course-card"><div class="course-top"><span class="course-icon">◫</span><span class="badge">'+esc(rel(q.subjects)?.name||"Genel")+'</span></div><h3>'+esc(q.title)+'</h3><p>'+esc(q.description)+'</p><div class="course-link">'+(q.quiz_questions?.length||0)+' soru · '+q.duration_minutes+' dk</div><button class="primary-button" style="margin-top:12px" data-action="start-quiz" data-id="'+q.id+'">Teste başla →</button></article>').join("")||empty("Henüz test yayımlanmamış","Soru bankasına yeni testler eklendiğinde burada görünecek.")+'</section>';
}
async function startQuiz(id) {
  if(!needLogin()) return;
  const [{data:q,error:e},{data:rows,error:r}]=await Promise.all([
    supabase.from("quizzes").select("id,title,description,duration_minutes").eq("id",id).eq("is_published",true).single(),
    supabase.from("quiz_questions").select("question_id,sort_order").eq("quiz_id",id).order("sort_order")
  ]);
  if(e) throw e; if(r) throw r;
  const ids=(rows||[]).map(x=>x.question_id);
  if(!ids.length) throw new Error("Bu testte henüz soru bulunmuyor.");
  const [qs,os]=await Promise.all([
    supabase.from("question_delivery").select("id,prompt,difficulty").in("id",ids),
    supabase.from("question_options").select("id,question_id,option_label,option_text,sort_order").in("question_id",ids).order("sort_order")
  ]);
  if(qs.error) throw qs.error; if(os.error) throw os.error;
  const qm=new Map((qs.data||[]).map(x=>[x.id,x])), om=new Map();
  (os.data||[]).forEach(x=>{if(!om.has(x.question_id))om.set(x.question_id,[]);om.get(x.question_id).push(x);});
  state.quiz=q; state.questions=ids.map(x=>Object.assign({},qm.get(x),{options:om.get(x)||[]})).filter(x=>x.id);
  state.answers={}; state.qIndex=0; state.started=Date.now(); showQuestion();
}
function showQuestion() {
  const q=state.questions[state.qIndex],total=state.questions.length;
  root.innerHTML='<div class="quiz-shell"><div class="page-heading"><div><div class="eyebrow">SÜRELİ ÇALIŞMA</div><h1>'+esc(state.quiz.title)+'</h1><p>'+esc(state.quiz.description)+'</p></div><button class="secondary-button" data-page="tests">Testlerden çık</button></div><div class="question-meta"><span>Soru '+(state.qIndex+1)+' / '+total+'</span><span>'+esc(q.difficulty||"Orta")+' seviye</span></div><div class="quiz-progress"><span style="width:'+((state.qIndex+1)/total*100)+'%"></span></div><article class="question-card"><div class="eyebrow">SORU '+String(state.qIndex+1).padStart(2,"0")+'</div><h2>'+esc(q.prompt)+'</h2><div class="option-list">'+q.options.map(o=>'<button class="option-button '+(state.answers[q.id]===o.id?"selected":"")+'" data-action="choose" data-id="'+o.id+'"><span class="option-letter">'+esc(o.option_label)+'</span><span>'+esc(o.option_text)+'</span></button>').join("")+'</div><div class="quiz-actions"><button class="secondary-button" data-action="previous" '+(state.qIndex===0?"disabled":"")+'>← Önceki</button>'+(state.qIndex<total-1?'<button class="primary-button" data-action="next">Sonraki soru →</button>':'<button class="primary-button" data-action="submit-quiz">Testi bitir ve sonucu gör</button>')+'</div></article></div>';
}
async function submitQuiz() {
  const answers=state.questions.map(q=>({question_id:q.id,selected_option_id:state.answers[q.id]||null}));
  const elapsed=Math.max(0,Math.round((Date.now()-state.started)/1000));
  const {data:id,error}=await supabase.rpc("submit_quiz_attempt",{p_quiz_id:state.quiz.id,p_answers:answers,p_elapsed_seconds:elapsed});
  if(error) throw error;
  const [a,d]=await Promise.all([
    supabase.from("quiz_attempts").select("correct_count,wrong_count,skipped_count,net_score").eq("id",id).single(),
    supabase.from("quiz_attempt_answers").select("question_id,selected_option_id,is_correct,explanation_snapshot").eq("attempt_id",id)
  ]);
  if(a.error) throw a.error; if(d.error) throw d.error;
  const byId=new Map((d.data||[]).map(x=>[x.question_id,x]));
  root.innerHTML='<div class="quiz-shell"><div class="page-heading"><div><div class="eyebrow">TEST TAMAMLANDI</div><h1>'+esc(state.quiz.title)+'</h1><p>Sonucun kaydedildi. Yanıtlarını ve açıklamaları inceleyebilirsin.</p></div><button class="secondary-button" data-page="tests">Test listesine dön</button></div><article class="content-card" style="text-align:center"><div class="result-score">'+Number(a.data.net_score).toLocaleString("tr-TR",{maximumFractionDigits:2})+'</div><h2 style="margin:0">Net puanın</h2><p>'+a.data.correct_count+' doğru · '+a.data.wrong_count+' yanlış · '+a.data.skipped_count+' boş</p><span class="badge green">Sonuç kaydedildi</span></article><div class="section-head"><div><div class="section-kicker">GERİ BİLDİRİM</div><h2>Yanıtların ve çözümler</h2></div></div>'+state.questions.map((q,i)=>{const x=byId.get(q.id),o=q.options.find(z=>z.id===x?.selected_option_id);return '<article class="result-review '+(x?.is_correct?"correct":"wrong")+'"><b>'+(i+1)+'. '+esc(q.prompt)+'</b><p>'+(o?"Seçimin: "+esc(o.option_label)+" — "+esc(o.option_text):"Bu soruyu boş bıraktın.")+'</p><p><strong>'+(x?.is_correct?"Doğru":"Yanlış veya boş")+'</strong> · '+esc(x?.explanation_snapshot||"Açıklama eklenmemiş.")+'</p></article>';}).join("")+'</div>';
}
async function progress() {
  if(!needLogin()) return;
  const [a,p,b]=await Promise.all([
    supabase.from("quiz_attempts").select("id,correct_count,wrong_count,skipped_count,net_score,submitted_at,quizzes(title)").eq("user_id",state.user.id).order("submitted_at",{ascending:false}).limit(40),
    supabase.from("lesson_progress").select("lesson_id,status,completion_percent,updated_at,lessons(title,topics(title))").eq("user_id",state.user.id).order("updated_at",{ascending:false}).limit(40),
    supabase.from("bookmarks").select("id",{count:"exact",head:true}).eq("user_id",state.user.id)
  ]);
  if(a.error) throw a.error; if(p.error) throw p.error;
  const attempts=a.data||[],ps=p.data||[],done=ps.filter(x=>x.status==="completed").length,avg=attempts.length?attempts.reduce((s,x)=>s+Number(x.net_score||0),0)/attempts.length:0;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">KİŞİSEL GELİŞİM</div><h1>İlerlemem</h1><p>Çalışma geçmişin yalnızca kendi öğrenci hesabında görünür.</p></div></div><section class="stats-grid"><article class="stat-card"><div class="stat-top">Çözülen test</div><div class="stat-value">'+attempts.length+'</div></article><article class="stat-card"><div class="stat-top">Tamamlanan konu</div><div class="stat-value">'+done+'</div></article><article class="stat-card"><div class="stat-top">Ortalama net</div><div class="stat-value">'+avg.toLocaleString("tr-TR",{maximumFractionDigits:1})+'</div></article><article class="stat-card"><div class="stat-top">Favoriler</div><div class="stat-value">'+(b.count||0)+'</div></article></section><div class="section-head"><div><div class="section-kicker">TEST GEÇMİŞİ</div><h2>Sonuçların</h2></div></div><section class="panel">'+(attempts.map(x=>'<div class="test-row"><span class="topic-bullet">◫</span><div class="row-main"><b>'+esc(rel(x.quizzes)?.title||"Test")+'</b><small>'+date(x.submitted_at)+' · '+x.correct_count+' doğru · '+x.wrong_count+' yanlış · '+x.skipped_count+' boş</small></div><span class="badge green">'+Number(x.net_score).toLocaleString("tr-TR",{maximumFractionDigits:2})+' net</span></div>').join("")||empty("Henüz test sonucu yok","Soru bankasından bir mini test çözerek ilk kaydını oluştur."))+'</section><div class="section-head"><div><div class="section-kicker">KONU TAKİBİ</div><h2>Çalıştığın konular</h2></div></div><section class="panel">'+(ps.map(x=>'<div class="topic-row"><span class="topic-bullet">'+(x.status==="completed"?"✓":"◷")+'</span><div class="row-main"><b>'+esc(rel(x.lessons)?.title||"Konu")+'</b><small>'+esc(rel(rel(x.lessons)?.topics)?.title||"")+' · '+x.completion_percent+'% tamamlandı</small></div><span class="badge '+(x.status==="completed"?"green":"gray")+'">'+(x.status==="completed"?"Tamamlandı":"Devam ediyor")+'</span></div>').join("")||empty("Henüz konu ilerlemesi yok","Bir konu anlatımını tamamladığında burada görünür."))+'</section>';
}
async function profilePage() {
  if(!needLogin()) return;
  const p=state.profile||{};
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">HESAP VE KİŞİSELLEŞTİRME</div><h1>Öğrenci profilim</h1><p>Toplulukta paylaşılacak görünen bilgilerini düzenle. E-posta adresin herkese açık profilde gösterilmez.</p></div></div><section class="profile-grid"><aside class="profile-card">'+avatar(p)+'<h2>'+esc(p.display_name||"Öğrenci")+'</h2><p>@'+esc(p.username||"netrota")+'</p><label class="secondary-button" style="margin-top:16px;cursor:pointer">Fotoğraf yükle<input id="avatar-file" type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden></label><span class="muted" style="margin-top:8px">JPG, PNG, WebP veya AVIF · en fazla 2 MB</span></aside><form class="content-card" id="profile-form"><h3>Profil bilgileri</h3><div class="form-grid"><div class="wide"><label class="field-label">Görünen ad</label><input class="input" name="display_name" maxlength="80" required value="'+esc(p.display_name||"")+'"></div><div><label class="field-label">Kullanıcı adı</label><input class="input" value="@'+esc(p.username||"")+'" disabled></div><div><label class="field-label">Sınıf / hedef</label><input class="input" name="school_grade" maxlength="40" placeholder="Örn. 12. sınıf / Mezun" value="'+esc(p.school_grade||"")+'"></div><div class="wide"><label class="field-label">Kısa tanıtım</label><textarea class="textarea" name="bio" maxlength="500">'+esc(p.bio||"")+'</textarea></div><div class="wide"><label class="field-label"><input type="checkbox" name="is_public" '+(p.is_public===false?"":"checked")+'> Profilim öğrenciler tarafından bulunabilsin</label></div></div><button class="primary-button" type="submit">Profili kaydet</button><button class="secondary-button" type="button" id="logout-button" style="margin-left:7px">Oturumu kapat</button></form></section>';
}
async function saveProfile(form) {
  const d=new FormData(form),payload={display_name:String(d.get("display_name")||"").trim(),school_grade:String(d.get("school_grade")||"").trim(),bio:String(d.get("bio")||"").trim(),is_public:d.get("is_public")==="on"};
  if(!payload.display_name) throw new Error("Görünen ad boş bırakılamaz.");
  const {data,error}=await supabase.from("profiles").update(payload).eq("user_id",state.user.id).select().single();
  if(error) throw error; state.profile=data; updateProfileBar(); toast("Profilin kaydedildi."); await profilePage();
}
async function uploadAvatar(file) {
  if(!file) return;
  if(file.size>2*1024*1024) throw new Error("Fotoğraf en fazla 2 MB olabilir.");
  if(!["image/jpeg","image/png","image/webp","image/avif"].includes(file.type)) throw new Error("Desteklenmeyen fotoğraf türü.");
  const path=state.user.id+"/"+Date.now()+"."+(file.name.split(".").pop()||"jpg").toLowerCase();
  const {error}=await supabase.storage.from("avatars").upload(path,file,{upsert:true,contentType:file.type});
  if(error) throw error;
  const {data}=supabase.storage.from("avatars").getPublicUrl(path);
  const r=await supabase.from("profiles").update({avatar_path:data.publicUrl}).eq("user_id",state.user.id).select().single();
  if(r.error) throw r.error; state.profile=r.data; updateProfileBar(); toast("Profil fotoğrafın güncellendi."); await profilePage();
}
async function messagesPage() {
  if(!needLogin()) return;
  const [members,people]=await Promise.all([
    supabase.from("conversation_members").select("conversation_id,conversations(id,title,updated_at)").eq("user_id",state.user.id),
    supabase.from("profiles").select("user_id,username,display_name,avatar_path").eq("is_public",true).neq("user_id",state.user.id).order("display_name").limit(60)
  ]);
  if(members.error) throw members.error; if(people.error) throw people.error;
  const conversations=(members.data||[]).map(x=>rel(x.conversations)).filter(Boolean);
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">ÖĞRENCİDEN ÖĞRENCİYE</div><h1>Mesajlar</h1><p>Bir öğrenciyi seçerek özel konuşma başlat. Mesajların yalnızca konuşmanın üyelerine açıktır.</p></div></div><section class="message-layout"><aside class="message-sidebar"><h3>Öğrenci bul</h3><input class="search-input" id="people-search" placeholder="İsim veya kullanıcı adı ara…"><div class="message-list" id="people-list">'+(people.data||[]).map(p=>'<div class="person-row" data-action="start-chat" data-id="'+p.user_id+'">'+avatar(p)+'<div class="row-main"><b>'+esc(p.display_name)+'</b><small>@'+esc(p.username)+'</small></div></div>').join("")+'</div><div class="section-head"><div><div class="section-kicker">KONUŞMALAR</div></div></div><div class="message-list">'+conversations.map(c=>'<div class="conversation-row"><div class="row-main"><b>'+esc(c.title||"Özel sohbet")+'</b><small>'+date(c.updated_at)+'</small></div><button class="text-link" data-action="open-chat" data-id="'+c.id+'">Aç</button></div>').join("")+'</div></aside><section class="chat-panel" id="chat-panel"><div class="chat-header"><b>Özel mesajlaşma</b><small>Bir öğrenci seçtiğinde konuşma burada açılır.</small></div><div class="chat-messages" id="chat-messages">'+empty("Konuşma seçilmedi","Sol taraftan bir öğrenci seç.")+'</div><form class="chat-form" id="chat-form"><input class="input" name="content" maxlength="5000" placeholder="Mesaj yaz…" disabled><button class="primary-button" disabled>Gönder</button></form></section></section>';
}
async function openChat(peerId,conversationId) {
  if(!conversationId) {
    const r=await supabase.rpc("start_direct_conversation",{p_other_user_id:peerId});
    if(r.error) throw r.error; conversationId=r.data;
  }
  state.conversation=conversationId; state.peer=peerId;
  const [p,m]=await Promise.all([
    supabase.from("profiles").select("display_name,username").eq("user_id",peerId).maybeSingle(),
    supabase.from("messages").select("id,sender_id,content,created_at").eq("conversation_id",conversationId).order("created_at").limit(100)
  ]);
  if(p.error) throw p.error; if(m.error) throw m.error;
  $("#chat-panel .chat-header").innerHTML="<b>"+esc(p.data?.display_name||"Öğrenci")+"</b><small>@"+esc(p.data?.username||"öğrenci")+" · Özel konuşma</small>";
  $("#chat-messages").innerHTML=(m.data||[]).map(messageBubble).join("")||empty("İlk mesajı sen gönder","Bu konuşmanın başlangıcı burada.");
  $("#chat-messages").scrollTop=$("#chat-messages").scrollHeight;
  $("#chat-form input").disabled=false; $("#chat-form button").disabled=false;
  if(state.channel) supabase.removeChannel(state.channel);
  state.channel=supabase.channel("dm-"+conversationId).on("postgres_changes",{event:"INSERT",schema:"public",table:"messages",filter:"conversation_id=eq."+conversationId},payload=>{
    const box=$("#chat-messages");
    if(box && !box.querySelector('[data-message-id="'+payload.new.id+'"]')) { box.insertAdjacentHTML("beforeend",messageBubble(payload.new)); box.scrollTop=box.scrollHeight; }
  }).subscribe();
}
function messageBubble(m) {
  return '<div class="chat-bubble '+(m.sender_id===state.user.id?"mine":"")+'" data-message-id="'+m.id+'">'+esc(m.content)+'<small>'+date(m.created_at)+'</small></div>';
}
async function sendMessage(form) {
  const content=String(new FormData(form).get("content")||"").trim();
  if(!content||!state.conversation) return;
  const {error}=await supabase.from("messages").insert({conversation_id:state.conversation,sender_id:state.user.id,content});
  if(error) throw error; form.reset();
}
async function community() {
  const {data,error}=await supabase.from("community_posts").select("id,author_id,content,like_count,comment_count,created_at,profiles!community_posts_author_id_fkey(display_name,username,avatar_path)").eq("status","published").order("created_at",{ascending:false}).limit(40);
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">BİRLİKTE ÖĞREN</div><h1>Öğrenci topluluğu</h1><p>Çalışma hedeflerini paylaş, soru sor, diğer öğrencilerin gönderilerine yorum yap.</p></div><span class="badge gold">'+(data?.length||0)+' gönderi</span></div>'+(state.user?'<form class="community-composer" id="post-form"><label class="field-label">Toplulukta ne paylaşmak istersin?</label><textarea class="textarea" name="content" required maxlength="10000" placeholder="Bugünkü çalışma hedefin, takıldığın konu veya motivasyon mesajın…"></textarea><div class="quiz-actions"><span class="muted">Saygılı ve eğitim odaklı paylaşımlar yap.</span><button class="primary-button">Gönderiyi paylaş</button></div></form>':'<article class="panel"><b>Topluluğa katıl</b><p class="panel-sub">Gönderi paylaşmak ve yorum yapmak için giriş yap.</p><button class="primary-button" id="community-login">Giriş / Kayıt</button></article>')+'<div class="section-head"><div><div class="section-kicker">AKIŞ</div><h2>Son gönderiler</h2></div></div><section style="display:grid;gap:11px">'+((data||[]).map(postCard).join("")||empty("Henüz gönderi yok","Topluluğun ilk paylaşımını sen yapabilirsin."))+'</section>';
}
function postCard(p) {
  const profile=rel(p.profiles)||{};
  return '<article class="post-card"><div class="post-head">'+avatar(profile)+'<div><b>'+esc(profile.display_name||"Öğrenci")+'</b><small>@'+esc(profile.username||"öğrenci")+' · '+date(p.created_at)+'</small></div></div><div class="post-body">'+esc(p.content)+'</div><div class="post-actions"><button data-action="like" data-id="'+p.id+'">♡ '+(p.like_count||0)+' beğeni</button><button data-action="comments" data-id="'+p.id+'">Yorumlar · '+(p.comment_count||0)+'</button><button data-action="report" data-id="'+p.id+'">Bildir</button></div></article>';
}
async function toggleLike(id) {
  if(!needLogin()) return;
  const x=await supabase.from("community_likes").select("post_id").eq("post_id",id).eq("user_id",state.user.id).maybeSingle();
  if(x.error) throw x.error;
  const r=x.data?await supabase.from("community_likes").delete().eq("post_id",id).eq("user_id",state.user.id):await supabase.from("community_likes").insert({post_id:id,user_id:state.user.id});
  if(r.error) throw r.error; await community();
}
async function reportPost(id) {
  if(!needLogin()) return;
  const reason=prompt("Bu gönderiyi neden bildirmek istiyorsun?");
  if(!reason?.trim()) return;
  const {error}=await supabase.from("content_reports").insert({reporter_id:state.user.id,target_type:"post",target_id:id,reason:reason.trim()});
  if(error) throw error; toast("Bildirimin moderasyon kuyruğuna eklendi.");
}
async function comments(id) {
  if(!needLogin()) return;
  const {data,error}=await supabase.from("community_comments").select("id,content,created_at,profiles!community_comments_author_id_fkey(display_name)").eq("post_id",id).order("created_at");
  if(error) throw error;
  const content=prompt((data||[]).map(x=>(rel(x.profiles)?.display_name||"Öğrenci")+": "+x.content).join("\n\n")+"\n\nYeni yorum yaz:");
  if(!content?.trim()) return;
  const r=await supabase.from("community_comments").insert({post_id:id,author_id:state.user.id,content:content.trim()});
  if(r.error) throw r.error; await community();
}
async function addPost(form) {
  if(!needLogin()) return;
  const content=String(new FormData(form).get("content")||"").trim();
  if(!content) return;
  const {error}=await supabase.from("community_posts").insert({author_id:state.user.id,content,status:"published"});
  if(error) throw error; toast("Gönderin toplulukta paylaşıldı."); await community();
}
async function notifications() {
  if(!needLogin()) return;
  const {data,error}=await supabase.from("notifications").select("id,kind,is_read,created_at").eq("user_id",state.user.id).order("created_at",{ascending:false}).limit(50);
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">HABERDAR OL</div><h1>Bildirimler</h1><p>Yeni mesajlar ve topluluk etkileşimleri burada görünür.</p></div><button class="secondary-button" data-action="mark-read">Tümünü okundu işaretle</button></div><section class="panel">'+((data||[]).map(n=>'<div class="notification-row '+(n.is_read?"":"unread")+'"><span class="topic-bullet">'+(n.kind==="new_message"?"✉":"♢")+'</span><div class="row-main"><b>'+(n.kind==="new_message"?"Yeni mesaj":"Yeni topluluk etkileşimi")+'</b><small>'+date(n.created_at)+'</small></div><span class="badge '+(n.is_read?"gray":"gold")+'">'+(n.is_read?"Okundu":"Yeni")+'</span></div>').join("")||empty("Yeni bildirim yok","Öğrenci etkileşimleri burada listelenir."))+'</section>';
}
async function markRead() {
  if(!needLogin()) return;
  const {error}=await supabase.from("notifications").update({is_read:true}).eq("user_id",state.user.id).eq("is_read",false);
  if(error) throw error; await notifications();
}
const NETROTA_PRODUCTION_URL = "https://kuantumkozmolojisi-dot.github.io/ayt-edebiyat/";
const NETROTA_PRODUCTION = new URL(NETROTA_PRODUCTION_URL);
const oauthProviders = {
  github: { provider: "github", label: "GitHub" }
};
let authSessionReady = false;
let pendingPasswordRecovery = false;

// Listen before the initial PKCE exchange so the PASSWORD_RECOVERY event is not missed.
supabase.auth.onAuthStateChange((event, session) => {
  if (event === "PASSWORD_RECOVERY") {
    pendingPasswordRecovery = true;
    if (authSessionReady) {
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      setRecoveryMode(true);
    }
    return;
  }
  if (!authSessionReady) return;
  if (["SIGNED_IN", "SIGNED_OUT", "TOKEN_REFRESHED", "USER_UPDATED"].includes(event)) {
    queueMicrotask(() => void syncSession(session));
  }
});

function setAuthMode(mode) {
  // Always return to the normal login/signup form when changing modes.
  setRecoveryMode(false);
  state.authMode = mode === "signup" ? "signup" : "login";
  const signup = state.authMode === "signup";
  state.authStep = signup ? "signup" : "email";
  $("#auth-display-field").hidden = !signup;
  $("#auth-password-field").hidden = !signup;
  $("#auth-password-confirm-field").hidden = !signup;
  $("#auth-email").required = true;
  $("#auth-name").required = signup;
  $("#auth-forgot-password").hidden = signup;
  $("#auth-password").required = signup;
  $("#auth-password-confirm").required = signup;
  $("#auth-password").autocomplete = signup ? "new-password" : "current-password";
  $("#auth-password-back").hidden = true;
  $("#auth-title").textContent = signup ? "Hesabını oluştur" : "Tekrar hoş geldin";
  $("#auth-copy").textContent = signup
    ? "Ücretsiz NetRota hesabını oluştur ve öğrenmeye başla."
    : "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  $("#auth-submit").textContent = signup ? "Kaydol" : "Devam";
  $("#auth-footer-prompt").textContent = signup ? "Zaten hesabın var mı?" : "Hesabın yok mu?";
  $("#auth-mode-toggle").dataset.authMode = signup ? "login" : "signup";
  $("#auth-mode-toggle").textContent = signup ? "Giriş yap" : "Kaydol";
  $("#auth-message").textContent = "";
  $("#auth-social-hint").textContent = "GitHub ile giriş, NetRota'yı açtığın aynı tarayıcıda tamamlanır. Tarayıcılar arasında oturum paylaşılmaz.";
  $("#auth-password").value = "";
  $("#auth-password-confirm").value = "";
}

function setRecoveryMode(enabled) {
  const signup = state.authMode === "signup";
  $("#auth-fields").hidden = enabled;
  $("#auth-recovery-fields").hidden = !enabled;
  $("#auth-divider").hidden = enabled;
  $("#oauth-options").hidden = enabled;
  $("#auth-social-hint").hidden = enabled;
  $("#auth-footer").hidden = enabled;
  $("#auth-legal").hidden = enabled;
  $("#auth-forgot-password").hidden = enabled || signup;
  $("#auth-title").textContent = enabled
    ? "Yeni şifre belirle"
    : signup ? "Hesabını oluştur" : "Tekrar hoş geldin";
  $("#auth-copy").textContent = enabled
    ? "NetRota hesabın için yeni ve güvenli bir şifre oluştur."
    : signup
      ? "Ücretsiz NetRota hesabını oluştur ve öğrenmeye başla."
      : "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  if (enabled) {
    $("#auth-new-password").value = "";
    $("#auth-new-password-confirm").value = "";
  }
  $("#auth-message").textContent = "";
}

function showLoginPasswordStep() {
  state.authStep = "password";
  $("#auth-password-field").hidden = false;
  $("#auth-password").required = true;
  $("#auth-password").autocomplete = "current-password";
  $("#auth-password-back").hidden = false;
  $("#auth-submit").textContent = "Giriş yap";
  $("#auth-copy").textContent = "E-posta adresin hazır. Şifreni girerek NetRota'ya devam et.";
  $("#auth-message").textContent = "";
  $("#auth-password").focus();
}
function returnToEmailStep() {
  state.authStep = "email";
  $("#auth-password-field").hidden = true;
  $("#auth-password").required = false;
  $("#auth-password-back").hidden = true;
  $("#auth-submit").textContent = "Devam";
  $("#auth-copy").textContent = "NetRota hesabına giriş yaparak kaldığın yerden devam et.";
  $("#auth-message").textContent = "";
}
function cleanOAuthParams(url) {
  ["code", "sb_flow_id", "error", "error_code", "error_description", "netrota_oauth", "type"].forEach(key => url.searchParams.delete(key));
  history.replaceState({}, document.title, url.pathname + url.search + url.hash);
}
function isCanonicalPagesOrigin() {
  const currentPath = window.location.pathname.endsWith("/")
    ? window.location.pathname
    : window.location.pathname + "/";
  return window.location.origin === NETROTA_PRODUCTION.origin &&
    currentPath === NETROTA_PRODUCTION.pathname;
}
async function startSocialLogin(providerKey, activeButton) {
  const provider = oauthProviders[providerKey];
  if (!provider) {
    toast("Bilinmeyen giriş sağlayıcısı.", true);
    return;
  }

  // PKCE verifier and callback must stay in the same browser profile.
  if (!isCanonicalPagesOrigin()) {
    const target = new URL(NETROTA_PRODUCTION_URL);
    target.searchParams.set("netrota_oauth", providerKey);
    window.location.assign(target.toString());
    return;
  }

  const buttons = [...document.querySelectorAll("[data-auth-provider]")];
  const message = $("#auth-message");
  if (buttons.some(button => button.dataset.busy === "true")) return;

  buttons.forEach(button => {
    button.disabled = true;
    button.dataset.busy = "true";
    button.setAttribute("aria-busy", "true");
  });
  activeButton?.classList.add("is-loading");
  const title = activeButton?.querySelector(".oauth-title");
  if (title) title.textContent = "Bağlanıyor…";
  message.textContent = provider.label + " bağlantısı hazırlanıyor…";
  $("#auth-social-hint").textContent =
    "Güvenli giriş aynı tarayıcıda açılacak. Giriş tamamlanınca NetRota'ya otomatik döneceksin.";

  try {
    // Do not open a blank popup or ask Android to choose another browser.
    // Supabase stores the PKCE verifier, then performs a top-level redirect.
    // Ask Supabase for the authorization URL without letting the SDK choose
    // a popup or another browsing context. Navigate the current PWA window
    // explicitly so the PKCE verifier remains in this Chrome profile.
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: provider.provider,
      options: {
        redirectTo: NETROTA_PRODUCTION_URL,
        skipBrowserRedirect: true
      }
    });
    if (error) throw error;
    if (!data?.url) throw new Error("GitHub yetkilendirme bağlantısı oluşturulamadı.");
    const authorizationUrl = new URL(data.url);
    const supabaseOrigin = new URL(cfg.SUPABASE_URL).origin;
    if (authorizationUrl.origin !== supabaseOrigin || !authorizationUrl.pathname.startsWith("/auth/v1/authorize")) {
      throw new Error("Güvenli olmayan veya beklenmeyen OAuth yönlendirmesi engellendi.");
    }
    window.location.replace(authorizationUrl.toString());
  } catch (error) {
    const raw = error?.message || "Bilinmeyen bir OAuth hatası.";
    const lower = raw.toLocaleLowerCase("en");
    let explanation = raw;
    if (lower.includes("code verifier") || lower.includes("pkce") || lower.includes("verifier")) {
      explanation = "Güvenlik doğrulaması farklı bir tarayıcıda veya profilde tamamlanmış. Giriş işlemini NetRota'yı açtığın aynı tarayıcı içinde yeniden başlat.";
    } else if (lower.includes("provider") && (lower.includes("disabled") || lower.includes("not enabled"))) {
      explanation = "GitHub sağlayıcısı Supabase Auth içinde etkin değil. Auth → Providers bölümünü kontrol et.";
    } else if (lower.includes("redirect") || lower.includes("allow list")) {
      explanation = "GitHub Pages dönüş adresi Supabase izin listesinde yok. Auth → URL Configuration bölümüne " + NETROTA_PRODUCTION_URL + " adresini ekle.";
    } else if (lower.includes("client") && (lower.includes("secret") || lower.includes("id"))) {
      explanation = "OAuth Client ID / Client Secret bilgileri eksik veya hatalı.";
    }
    message.textContent = provider.label + " ile giriş başlatılamadı: " + explanation;
    $("#auth-social-hint").textContent = "Giriş başlatılamadı. Yukarıdaki açıklamayı kontrol et.";
    toast(message.textContent, true);
    buttons.forEach(button => {
      button.disabled = false;
      delete button.dataset.busy;
      button.removeAttribute("aria-busy");
      button.classList.remove("is-loading");
    });
    if (title) title.textContent = activeButton?.dataset.label || provider.label + " ile devam et";
    console.error("NetRota OAuth start failed:", provider.provider, error);
  }
}

async function sendPasswordReset() {
  const email = $("#auth-email").value.trim().toLowerCase();
  const message = $("#auth-message");
  const button = $("#auth-forgot-password");
  if (!email) {
    message.textContent = "Önce hesabına bağlı e-posta adresini yaz.";
    $("#auth-email").focus();
    return;
  }

  button.disabled = true;
  const oldLabel = button.textContent;
  button.textContent = "Bağlantı gönderiliyor…";
  message.textContent = "Şifre yenileme e-postası hazırlanıyor…";
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: NETROTA_PRODUCTION_URL
    });
    if (error) throw error;
    message.textContent = "Şifre yenileme bağlantısı gönderildiyse e-posta gelen kutunu ve spam klasörünü kontrol et.";
    toast("Şifre yenileme isteği gönderildi. E-postanı kontrol et.");
  } catch (error) {
    message.textContent = error?.message || "Şifre yenileme isteği gönderilemedi.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = oldLabel;
  }
}

async function updateRecoveredPassword() {
  const password = $("#auth-new-password").value;
  const confirmation = $("#auth-new-password-confirm").value;
  const button = $("#auth-recovery-submit");
  const message = $("#auth-message");
  if (password.length < 8) {
    message.textContent = "Yeni şifren en az 8 karakter olmalı.";
    $("#auth-new-password").focus();
    return;
  }
  if (password !== confirmation) {
    message.textContent = "Yeni şifreler birbiriyle eşleşmiyor.";
    $("#auth-new-password-confirm").focus();
    return;
  }

  button.disabled = true;
  button.textContent = "Şifre güncelleniyor…";
  try {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    $("#auth-dialog").close();
    setRecoveryMode(false);
    toast("Şifren yenilendi. NetRota hesabın açık.");
  } catch (error) {
    message.textContent = error?.message || "Şifre güncellenemedi.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = "Şifreyi kaydet";
  }
}

async function login(event) {
  if (event) event.preventDefault();
  const form = $("#auth-form");
  const values = new FormData(form);
  const email = String(values.get("email") || "").trim().toLowerCase();
  const password = String(values.get("password") || "");
  const display = String(values.get("display_name") || "").trim();
  const confirm = String(values.get("password_confirm") || "");
  const signup = state.authMode === "signup";
  const button = $("#auth-submit");
  const message = $("#auth-message");

  if (!email) {
    message.textContent = "Lütfen e-posta adresini yaz.";
    $("#auth-email").focus();
    return;
  }
  if (!signup && state.authStep === "email") {
    showLoginPasswordStep();
    return;
  }
  if (!password) {
    message.textContent = "Lütfen şifreni yaz.";
    $("#auth-password").focus();
    return;
  }

  button.disabled = true;
  button.textContent = signup ? "Hesap oluşturuluyor…" : "Giriş yapılıyor…";
  try {
    if (signup) {
      if (password.length < 8) throw new Error("Şifren en az 8 karakter olmalı.");
      if (password !== confirm) throw new Error("Şifreler birbiriyle eşleşmiyor.");
      if (!display) throw new Error("Lütfen görünen adını yaz.");
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: display } }
      });
      if (error) throw error;
      if (data.session) {
        $("#auth-dialog").close();
        toast("Hesabın oluşturuldu. NetRota'ya hoş geldin!");
        await syncSession(data.session);
      } else {
        message.textContent = "Kayıt alındı ancak oturum açılmadı. Supabase'de Email → Confirm email ayarının kapalı olduğunu kontrol et.";
        toast("Kayıt tamamlandı; oturum açılamadı.", true);
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      $("#auth-dialog").close();
      toast("Tekrar hoş geldin!");
      await syncSession(data.session);
    }
  } catch (error) {
    message.textContent = error?.message || "İşlem tamamlanamadı.";
    toast(message.textContent, true);
  } finally {
    button.disabled = false;
    button.textContent = signup ? "Kaydol" : state.authStep === "email" ? "Devam" : "Giriş yap";
  }
}
async function logout() {
  const {error}=await supabase.auth.signOut(); if(error) throw error;
  state.user=null;state.profile=null;updateProfileBar();toast("Oturum kapatıldı.");nav("home");
}
async function syncSession(session) {
  const next=session?.user||null,changed=next?.id!==state.user?.id;state.user=next;
  if(changed||!state.profile) await loadProfile();
  updateProfileBar();setOnline(true,state.user?"Supabase'e bağlı":"Genel içerikler açık");
  await render();
}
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

async function boot() {
  setAuthMode("login");
  if (!cfg.SUPABASE_URL || !cfg.SUPABASE_PUBLISHABLE_KEY) {
    root.innerHTML = empty("Supabase yapılandırması eksik", "github-pages/config.js içindeki URL ve publishable anahtarı kontrol et.");
    setOnline(false, "Yapılandırma eksik");
    return;
  }

  const startupUrl = new URL(window.location.href);
  const pendingProvider = startupUrl.searchParams.get("netrota_oauth");
  if (pendingProvider) cleanOAuthParams(startupUrl);

  try {
    let session = null;
    let callbackError = null;
    const callbackUrl = new URL(window.location.href);
    const oauthError = callbackUrl.searchParams.get("error_description") ||
      callbackUrl.searchParams.get("error");
    const code = callbackUrl.searchParams.get("code");
    const flowId = callbackUrl.searchParams.get("sb_flow_id");
    const recoveryType = callbackUrl.searchParams.get("type") === "recovery";

    if (oauthError) {
      callbackError = oauthError;
      cleanOAuthParams(callbackUrl);
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      session = data.session;
    } else if (code) {
      const { data, error } = await supabase.auth.exchangeCodeForSession(
        code,
        flowId ? { flowId } : undefined
      );
      cleanOAuthParams(callbackUrl);
      if (error) throw error;
      session = data.session;
      if (!session) throw new Error("Sağlayıcı doğrulandı fakat NetRota oturumu oluşturulamadı.");
    } else {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      session = data.session;
    }

    await syncSession(session);
    authSessionReady = true;
    setOnline(true, state.user ? "NetRota hesabına bağlı" : "Genel içerikler açık");
    if (recoveryType || pendingPasswordRecovery) {
      setRecoveryMode(true);
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
    }

    if (callbackError) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      $("#auth-message").textContent = "Sosyal giriş tamamlanmadı: " + callbackError;
      $("#auth-social-hint").textContent = "Sağlayıcı hesabındaki izin veya geri dönüş ayarını kontrol et.";
      toast("Sosyal giriş tamamlanmadı: " + callbackError, true);
    } else if (session?.user && code && !recoveryType) {
      $("#auth-dialog").close();
      toast("Giriş başarılı. NetRota'ya hoş geldin!");
    }

    if (pendingProvider && oauthProviders[pendingProvider]) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      const button = document.querySelector('[data-auth-provider="' + pendingProvider + '"]');
      await startSocialLogin(pendingProvider, button);
    } else if (pendingProvider) {
      setAuthMode("login");
      if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
      $("#auth-message").textContent = "Tanımlanmamış giriş sağlayıcısı.";
    }
  } catch (error) {
    console.error("NetRota auth initialization/callback failed:", error);
    authSessionReady = true;
    setOnline(false, "Giriş doğrulanamadı");
    setAuthMode("login");
    if (!$("#auth-dialog").open) $("#auth-dialog").showModal();
    $("#auth-message").textContent = error?.message || "Oturum doğrulanamadı. Sosyal giriş işlemini yeniden başlat.";
    $("#auth-social-hint").textContent = "Giriş akışı tamamlanamadı. NetRota'nın yayın adresinden yeniden dene.";
    try {
      const { data } = await supabase.auth.getSession();
      await syncSession(data.session);
    } catch (_) {}
  }

  let sharedSessionRefreshRunning = false;
  const refreshFromSharedBrowser = async () => {
    if (!authSessionReady || sharedSessionRefreshRunning || document.visibilityState === "hidden") return;
    sharedSessionRefreshRunning = true;
    try {
      const { data, error } = await supabase.auth.getSession();
      if (error) throw error;
      const nextId = data.session?.user?.id || null;
      const currentId = state.user?.id || null;
      if (nextId !== currentId) await syncSession(data.session);
    } catch (error) {
      console.warn("NetRota shared-browser session refresh failed:", error);
    } finally {
      sharedSessionRefreshRunning = false;
    }
  };
  window.addEventListener("focus", () => void refreshFromSharedBrowser());
  window.addEventListener("pageshow", () => {
    // A cancelled OAuth attempt can restore the PWA from the back/forward cache.
    document.querySelectorAll("[data-auth-provider]").forEach(button => {
      button.disabled = false;
      delete button.dataset.busy;
      button.removeAttribute("aria-busy");
      button.classList.remove("is-loading");
      const title = button.querySelector(".oauth-title");
      if (title) title.textContent = button.dataset.label || "GitHub ile devam et";
    });
    void refreshFromSharedBrowser();
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) void refreshFromSharedBrowser();
  });
  window.addEventListener("storage", event => {
    if (event.key && event.key.endsWith("-auth-token")) void refreshFromSharedBrowser();
  });
}
void boot();