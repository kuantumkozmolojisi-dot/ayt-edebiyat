import { supabase, root, esc, rel, state } from "./context.js";
import { toast, empty, needLogin } from "./ui.js";

export async function home() {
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
export async function courses(subjectId) {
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
export async function showTopic(id) {
  const {data,error}=await supabase.from("lessons").select("id,title,summary,estimated_minutes,topics(title,subjects(name))").eq("topic_id",id).eq("is_published",true).order("sort_order");
  if(error) throw error;
  if(!data?.length) { toast("Bu konuya henüz anlatım eklenmemiş."); return; }
  const topic=rel(data[0].topics);
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">'+esc(rel(topic?.subjects)?.name||"DERS")+'</div><h1>'+esc(topic?.title||"Konu anlatımı")+'</h1><p>Konu anlatımlarını seçerek çalış.</p></div><button class="secondary-button" data-page="courses">← Konulara dön</button></div><section class="panel">'+data.map(l=>'<div class="lesson-row"><span class="topic-bullet">▤</span><div class="row-main"><b>'+esc(l.title)+'</b><small>'+esc(l.summary)+' · '+l.estimated_minutes+' dk</small></div><div class="lesson-row-actions"><button class="reader-shortcut" data-action="lesson-reader" data-id="'+l.id+'">⛶ Tam ekran oku</button><button class="primary-button" data-action="lesson" data-id="'+l.id+'">Konuya gir</button></div></div>').join("")+'</section>';
}
function sourcePanel(subjectName) {
  const subject = String(subjectName || "").trim();
  const summaryUrl = "https://ogmmateryal.eba.gov.tr/yks-konu-anlatim";
  const examUrl = "https://ogmmateryal.eba.gov.tr/yks-konu-anlatim";
  return '<aside class="lesson-source-panel"><div class="source-panel-copy"><span class="source-kicker">RESMÎ MEB / OGM MATERYALLERİ</span><b>Bilgiyi resmî kaynakla karşılaştır</b><p>Bu bağlantılar MEB Ortaöğretim Genel Müdürlüğünün materyallerine gider. NetRota anlatımı, kaynakla birebir editoryal kontrol tamamlanmadan MEB onaylı olarak sunulmaz.</p></div><div class="source-panel-links"><a href="' + summaryUrl + '" target="_blank" rel="noopener noreferrer">YKS video ve PDF materyalleri ↗</a><a href="' + examUrl + '" target="_blank" rel="noopener noreferrer">YKS konu anlatımları ↗</a></div></aside>';
}

export async function showLesson(id) {
  const {data:l,error}=await supabase.from("lessons").select("id,title,summary,content_markdown,key_points,estimated_minutes,topic_id,topics(title,subjects(name))").eq("id",id).eq("is_published",true).single();
  if(error) throw error;
  let progress=null;
  if(state.user) { const p=await supabase.from("lesson_progress").select("status").eq("user_id",state.user.id).eq("lesson_id",id).maybeSingle(); progress=p.data; }
  const t=rel(l.topics), points=Array.isArray(l.key_points)?l.key_points:[];
  state.currentLesson=l;
  state.currentLessonSubject=rel(t?.subjects)?.name||"DERS";
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">'+esc(state.currentLessonSubject)+'</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.summary)+'</p></div><button class="secondary-button" data-action="topic-lessons" data-id="'+l.topic_id+'">← Konuya dön</button></div>'+
    '<div class="lesson-reader-launch"><div><b>Odaklanmış okuma</b><span>İçeriği dikkat dağıtmayan, tam ekran okuma alanında aç.</span></div><button class="primary-button" data-action="open-reader">⛶ Tam ekran oku</button></div>'+
    '<article class="content-card"><span class="badge gold">'+l.estimated_minutes+' dakikalık çalışma</span><div class="lesson-content">'+markdown(l.content_markdown)+'</div>'+
    (points.length?'<div class="section-head"><div><div class="section-kicker">HIZLI TEKRAR</div><h2>Aklında kalması gerekenler</h2></div></div><div class="key-points">'+points.map(x=>'<div class="key-point">'+esc(x)+'</div>').join("")+'</div>':"")+
    '<div class="quiz-actions"><span class="badge '+(progress?.status==="completed"?"green":"gray")+'">'+(progress?.status==="completed"?"Tamamlandı":"Çalışma kaydı")+'</span><button class="primary-button" data-action="complete-lesson" data-id="'+l.id+'">'+(progress?.status==="completed"?"Tamamlandı ✓":"Konuyu tamamladım")+'</button></div></article>'+
    sourcePanel(state.currentLessonSubject);
}

let readerFontSize = 19;

export function openLessonReader() {
  const lesson=state.currentLesson;
  if(!lesson) { toast("Önce bir konu anlatımı açmalısın."); return; }
  let dialog=document.getElementById("lesson-reader-dialog");
  if(!dialog) {
    dialog=document.createElement("dialog");
    dialog.id="lesson-reader-dialog";
    dialog.className="lesson-reader-dialog";
    dialog.setAttribute("aria-label","Tam ekran konu okuma");
    dialog.innerHTML='<div class="reader-shell"><header class="reader-toolbar"><div class="reader-heading"><span>NETROTA · OKUMA MODU</span><strong id="reader-title"></strong></div><div class="reader-controls"><button type="button" data-action="reader-font-down" aria-label="Yazıyı küçült">A−</button><span id="reader-font-label">19 px</span><button type="button" data-action="reader-font-up" aria-label="Yazıyı büyüt">A+</button><button type="button" data-action="reader-theme" aria-label="Gece modunu değiştir">☾</button><button type="button" class="reader-close" data-action="close-reader">Kapat ×</button></div></header><div class="reader-progress-track" aria-hidden="true"><span id="reader-progress"></span></div><div class="reader-scroll" id="reader-scroll"><article class="reader-document" id="reader-document"><p class="reader-summary" id="reader-summary"></p><div class="lesson-content" id="reader-content"></div><section id="reader-key-points"></section><div id="reader-source"></div></article></div></div>';
    document.body.append(dialog);
    const scroll=dialog.querySelector("#reader-scroll");
    scroll.addEventListener("scroll",()=>{
      const range=scroll.scrollHeight-scroll.clientHeight;
      const progress=range>0?Math.min(100,Math.round(scroll.scrollTop/range*100)):100;
      dialog.querySelector("#reader-progress").style.width=progress+"%";
    },{passive:true});
    dialog.addEventListener("click",event=>{if(event.target===dialog) closeLessonReader();});
  }
  dialog.classList.remove("reader-night");
  dialog.querySelector("#reader-title").textContent=lesson.title;
  dialog.querySelector("#reader-summary").textContent=lesson.summary||"";
  dialog.querySelector("#reader-content").innerHTML=markdown(lesson.content_markdown);
  const points=Array.isArray(lesson.key_points)?lesson.key_points:[];
  dialog.querySelector("#reader-key-points").innerHTML=points.length?'<div class="reader-key-heading">Hızlı tekrar</div><div class="key-points">'+points.map(point=>'<div class="key-point">'+esc(point)+'</div>').join("")+'</div>':"";
  dialog.querySelector("#reader-source").innerHTML=sourcePanel(state.currentLessonSubject);
  dialog.querySelector("#reader-scroll").scrollTop=0;
  dialog.querySelector("#reader-progress").style.width="0%";
  readerFontSize=19;
  dialog.querySelector("#reader-document").style.setProperty("--reader-font-size",readerFontSize+"px");
  dialog.querySelector("#reader-font-label").textContent=readerFontSize+" px";
  if(!dialog.open) dialog.showModal();
}

export function closeLessonReader() {
  const dialog=document.getElementById("lesson-reader-dialog");
  if(dialog?.open) dialog.close();
}

export function adjustReaderFont(delta) {
  const dialog=document.getElementById("lesson-reader-dialog");
  if(!dialog) return;
  readerFontSize=Math.max(16,Math.min(28,readerFontSize+delta));
  dialog.querySelector("#reader-document").style.setProperty("--reader-font-size",readerFontSize+"px");
  dialog.querySelector("#reader-font-label").textContent=readerFontSize+" px";
}

export function toggleReaderTheme() {
  const dialog=document.getElementById("lesson-reader-dialog");
  if(dialog) dialog.classList.toggle("reader-night");
}

export function markdown(text) {
  const lines=esc(text||"").split(/\r?\n/); let html="",list=false;
  for(const line of lines) { const t=line.trim(); if(!t) { if(list){html+="</ul>";list=false;} continue; }
    if(t.startsWith("## ")) { if(list){html+="</ul>";list=false;} html+="<h2>"+t.slice(3)+"</h2>"; }
    else if(t.startsWith("### ")) { if(list){html+="</ul>";list=false;} html+="<h3>"+t.slice(4)+"</h3>"; }
    else if(t.startsWith("- ")) { if(!list){html+="<ul>";list=true;} html+="<li>"+t.slice(2)+"</li>"; }
    else { if(list){html+="</ul>";list=false;} html+="<p>"+t.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>")+"</p>"; }
  }
  if(list) html+="</ul>"; return html;
}
export async function completeLesson(id) {
  if(!needLogin()) return;
  const now=new Date().toISOString();
  const {error}=await supabase.from("lesson_progress").upsert({user_id:state.user.id,lesson_id:id,status:"completed",completion_percent:100,started_at:now,completed_at:now},{onConflict:"user_id,lesson_id"});
  if(error) throw error; toast("Konu ilerlemene kaydedildi."); await showLesson(id);
}
export async function tests() {
  const {data,error}=await supabase.from("quizzes").select("id,title,description,duration_minutes,kind,subjects(name),quiz_questions(question_id)").eq("is_published",true).order("created_at",{ascending:false});
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">SORU BANKASI</div><h1>Testler ve denemeler</h1><p>Dersini seç, süreli mini testleri çöz ve sonuçlarını öğrenci hesabında biriktir.</p></div><span class="badge gold">'+(data?.length||0)+' yayınlanmış test</span></div><section class="course-grid">'+(data||[]).map(q=>'<article class="course-card"><div class="course-top"><span class="course-icon">◫</span><span class="badge">'+esc(rel(q.subjects)?.name||"Genel")+'</span></div><h3>'+esc(q.title)+'</h3><p>'+esc(q.description)+'</p><div class="course-link">'+(q.quiz_questions?.length||0)+' soru · '+q.duration_minutes+' dk</div><button class="primary-button" style="margin-top:12px" data-action="start-quiz" data-id="'+q.id+'">Teste başla →</button></article>').join("")||empty("Henüz test yayımlanmamış","Soru bankasına yeni testler eklendiğinde burada görünecek.")+'</section>';
}
export async function startQuiz(id) {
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
export function showQuestion() {
  const q=state.questions[state.qIndex],total=state.questions.length;
  root.innerHTML='<div class="quiz-shell"><div class="page-heading"><div><div class="eyebrow">SÜRELİ ÇALIŞMA</div><h1>'+esc(state.quiz.title)+'</h1><p>'+esc(state.quiz.description)+'</p></div><button class="secondary-button" data-page="tests">Testlerden çık</button></div><div class="question-meta"><span>Soru '+(state.qIndex+1)+' / '+total+'</span><span>'+esc(q.difficulty||"Orta")+' seviye</span></div><div class="quiz-progress"><span style="width:'+((state.qIndex+1)/total*100)+'%"></span></div><article class="question-card"><div class="eyebrow">SORU '+String(state.qIndex+1).padStart(2,"0")+'</div><h2>'+esc(q.prompt)+'</h2><div class="option-list">'+q.options.map(o=>'<button class="option-button '+(state.answers[q.id]===o.id?"selected":"")+'" data-action="choose" data-id="'+o.id+'"><span class="option-letter">'+esc(o.option_label)+'</span><span>'+esc(o.option_text)+'</span></button>').join("")+'</div><div class="quiz-actions"><button class="secondary-button" data-action="previous" '+(state.qIndex===0?"disabled":"")+'>← Önceki</button>'+(state.qIndex<total-1?'<button class="primary-button" data-action="next">Sonraki soru →</button>':'<button class="primary-button" data-action="submit-quiz">Testi bitir ve sonucu gör</button>')+'</div></article></div>';
}
export async function submitQuiz() {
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
