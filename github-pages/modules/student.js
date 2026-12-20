import { supabase, root, esc, rel, date, state } from "./context.js";
import { toast, empty, avatar, updateProfileBar, needLogin } from "./ui.js";

export async function progress() {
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
export async function profilePage() {
  if(!needLogin()) return;
  const p=state.profile||{};
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">HESAP VE KİŞİSELLEŞTİRME</div><h1>Öğrenci profilim</h1><p>Toplulukta paylaşılacak görünen bilgilerini düzenle. E-posta adresin herkese açık profilde gösterilmez.</p></div></div><section class="profile-grid"><aside class="profile-card">'+avatar(p)+'<h2>'+esc(p.display_name||"Öğrenci")+'</h2><p>@'+esc(p.username||"netrota")+'</p><label class="secondary-button" style="margin-top:16px;cursor:pointer">Fotoğraf yükle<input id="avatar-file" type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden></label><span class="muted" style="margin-top:8px">JPG, PNG, WebP veya AVIF · en fazla 2 MB</span></aside><form class="content-card" id="profile-form"><h3>Profil bilgileri</h3><div class="form-grid"><div class="wide"><label class="field-label">Görünen ad</label><input class="input" name="display_name" maxlength="80" required value="'+esc(p.display_name||"")+'"></div><div><label class="field-label">Kullanıcı adı</label><input class="input" value="@'+esc(p.username||"")+'" disabled></div><div><label class="field-label">Sınıf / hedef</label><input class="input" name="school_grade" maxlength="40" placeholder="Örn. 12. sınıf / Mezun" value="'+esc(p.school_grade||"")+'"></div><div class="wide"><label class="field-label">Kısa tanıtım</label><textarea class="textarea" name="bio" maxlength="500">'+esc(p.bio||"")+'</textarea></div><div class="wide"><label class="field-label"><input type="checkbox" name="is_public" '+(p.is_public===false?"":"checked")+'> Profilim öğrenciler tarafından bulunabilsin</label></div></div><button class="primary-button" type="submit">Profili kaydet</button><button class="secondary-button" type="button" id="logout-button" style="margin-left:7px">Oturumu kapat</button></form></section>';
}
export async function saveProfile(form) {
  const d=new FormData(form),payload={display_name:String(d.get("display_name")||"").trim(),school_grade:String(d.get("school_grade")||"").trim(),bio:String(d.get("bio")||"").trim(),is_public:d.get("is_public")==="on"};
  if(!payload.display_name) throw new Error("Görünen ad boş bırakılamaz.");
  const {data,error}=await supabase.from("profiles").update(payload).eq("user_id",state.user.id).select().single();
  if(error) throw error; state.profile=data; updateProfileBar(); toast("Profilin kaydedildi."); await profilePage();
}
export async function uploadAvatar(file) {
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
