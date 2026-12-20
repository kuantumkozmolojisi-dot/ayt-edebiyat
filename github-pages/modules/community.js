import { supabase, root, esc, rel, date, state } from "./core.js";
import { toast, empty, avatar, needLogin } from "./ui.js";
import { login } from "./auth.js";

export async function community() {
  const {data,error}=await supabase.from("community_posts").select("id,author_id,content,like_count,comment_count,created_at,profiles!community_posts_author_id_fkey(display_name,username,avatar_path)").eq("status","published").order("created_at",{ascending:false}).limit(40);
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">BİRLİKTE ÖĞREN</div><h1>Öğrenci topluluğu</h1><p>Çalışma hedeflerini paylaş, soru sor, diğer öğrencilerin gönderilerine yorum yap.</p></div><span class="badge gold">'+(data?.length||0)+' gönderi</span></div>'+(state.user?'<form class="community-composer" id="post-form"><label class="field-label">Toplulukta ne paylaşmak istersin?</label><textarea class="textarea" name="content" required maxlength="10000" placeholder="Bugünkü çalışma hedefin, takıldığın konu veya motivasyon mesajın…"></textarea><div class="quiz-actions"><span class="muted">Saygılı ve eğitim odaklı paylaşımlar yap.</span><button class="primary-button">Gönderiyi paylaş</button></div></form>':'<article class="panel"><b>Topluluğa katıl</b><p class="panel-sub">Gönderi paylaşmak ve yorum yapmak için giriş yap.</p><button class="primary-button" id="community-login">Giriş / Kayıt</button></article>')+'<div class="section-head"><div><div class="section-kicker">AKIŞ</div><h2>Son gönderiler</h2></div></div><section style="display:grid;gap:11px">'+((data||[]).map(postCard).join("")||empty("Henüz gönderi yok","Topluluğun ilk paylaşımını sen yapabilirsin."))+'</section>';
}

export function postCard(p) {
  const profile=rel(p.profiles)||{};
  return '<article class="post-card"><div class="post-head">'+avatar(profile)+'<div><b>'+esc(profile.display_name||"Öğrenci")+'</b><small>@'+esc(profile.username||"öğrenci")+' · '+date(p.created_at)+'</small></div></div><div class="post-body">'+esc(p.content)+'</div><div class="post-actions"><button data-action="like" data-id="'+p.id+'">♡ '+(p.like_count||0)+' beğeni</button><button data-action="comments" data-id="'+p.id+'">Yorumlar · '+(p.comment_count||0)+'</button><button data-action="report" data-id="'+p.id+'">Bildir</button></div></article>';
}

export async function toggleLike(id) {
  if(!needLogin()) return;
  const x=await supabase.from("community_likes").select("post_id").eq("post_id",id).eq("user_id",state.user.id).maybeSingle();
  if(x.error) throw x.error;
  const r=x.data?await supabase.from("community_likes").delete().eq("post_id",id).eq("user_id",state.user.id):await supabase.from("community_likes").insert({post_id:id,user_id:state.user.id});
  if(r.error) throw r.error; await community();
}

export async function reportPost(id) {
  if(!needLogin()) return;
  const reason=prompt("Bu gönderiyi neden bildirmek istiyorsun?");
  if(!reason?.trim()) return;
  const {error}=await supabase.from("content_reports").insert({reporter_id:state.user.id,target_type:"post",target_id:id,reason:reason.trim()});
  if(error) throw error; toast("Bildirimin moderasyon kuyruğuna eklendi.");
}

export async function comments(id) {
  if(!needLogin()) return;
  const {data,error}=await supabase.from("community_comments").select("id,content,created_at,profiles!community_comments_author_id_fkey(display_name)").eq("post_id",id).order("created_at");
  if(error) throw error;
  const content=prompt((data||[]).map(x=>(rel(x.profiles)?.display_name||"Öğrenci")+": "+x.content).join("\n\n")+"\n\nYeni yorum yaz:");
  if(!content?.trim()) return;
  const r=await supabase.from("community_comments").insert({post_id:id,author_id:state.user.id,content:content.trim()});
  if(r.error) throw r.error; await community();
}

export async function addPost(form) {
  if(!needLogin()) return;
  const content=String(new FormData(form).get("content")||"").trim();
  if(!content) return;
  const {error}=await supabase.from("community_posts").insert({author_id:state.user.id,content,status:"published"});
  if(error) throw error; toast("Gönderin toplulukta paylaşıldı."); await community();
}
