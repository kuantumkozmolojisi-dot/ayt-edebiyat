import { $, supabase, root, esc, rel, date, state } from "./context.js";
import { toast, empty, avatar, needLogin } from "./ui.js";

export async function messagesPage() {
  if(!needLogin()) return;
  const [members,people]=await Promise.all([
    supabase.from("conversation_members").select("conversation_id,conversations(id,title,updated_at)").eq("user_id",state.user.id),
    supabase.from("profiles").select("user_id,username,display_name,avatar_path").eq("is_public",true).neq("user_id",state.user.id).order("display_name").limit(60)
  ]);
  if(members.error) throw members.error; if(people.error) throw people.error;
  const conversations=(members.data||[]).map(x=>rel(x.conversations)).filter(Boolean);
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">ÖĞRENCİDEN ÖĞRENCİYE</div><h1>Mesajlar</h1><p>Bir öğrenciyi seçerek özel konuşma başlat. Mesajların yalnızca konuşmanın üyelerine açıktır.</p></div></div><section class="message-layout"><aside class="message-sidebar"><h3>Öğrenci bul</h3><input class="search-input" id="people-search" placeholder="İsim veya kullanıcı adı ara…"><div class="message-list" id="people-list">'+(people.data||[]).map(p=>'<div class="person-row" data-action="start-chat" data-id="'+p.user_id+'">'+avatar(p)+'<div class="row-main"><b>'+esc(p.display_name)+'</b><small>@'+esc(p.username)+'</small></div></div>').join("")+'</div><div class="section-head"><div><div class="section-kicker">KONUŞMALAR</div></div></div><div class="message-list">'+conversations.map(c=>'<div class="conversation-row"><div class="row-main"><b>'+esc(c.title||"Özel sohbet")+'</b><small>'+date(c.updated_at)+'</small></div><button class="text-link" data-action="open-chat" data-id="'+c.id+'">Aç</button></div>').join("")+'</div></aside><section class="chat-panel" id="chat-panel"><div class="chat-header"><b>Özel mesajlaşma</b><small>Bir öğrenci seçtiğinde konuşma burada açılır.</small></div><div class="chat-messages" id="chat-messages">'+empty("Konuşma seçilmedi","Sol taraftan bir öğrenci seç.")+'</div><form class="chat-form" id="chat-form"><input class="input" name="content" maxlength="5000" placeholder="Mesaj yaz…" disabled><button class="primary-button" disabled>Gönder</button></form></section></section>';
}
export async function openChat(peerId,conversationId) {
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
export function messageBubble(m) {
  return '<div class="chat-bubble '+(m.sender_id===state.user.id?"mine":"")+'" data-message-id="'+m.id+'">'+esc(m.content)+'<small>'+date(m.created_at)+'</small></div>';
}
export async function sendMessage(form) {
  const content=String(new FormData(form).get("content")||"").trim();
  if(!content||!state.conversation) return;
  const {error}=await supabase.from("messages").insert({conversation_id:state.conversation,sender_id:state.user.id,content});
  if(error) throw error; form.reset();
}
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
export async function notifications() {
  if(!needLogin()) return;
  const {data,error}=await supabase.from("notifications").select("id,kind,is_read,created_at").eq("user_id",state.user.id).order("created_at",{ascending:false}).limit(50);
  if(error) throw error;
  root.innerHTML='<div class="page-heading"><div><div class="eyebrow">HABERDAR OL</div><h1>Bildirimler</h1><p>Yeni mesajlar ve topluluk etkileşimleri burada görünür.</p></div><button class="secondary-button" data-action="mark-read">Tümünü okundu işaretle</button></div><section class="panel">'+((data||[]).map(n=>'<div class="notification-row '+(n.is_read?"":"unread")+'"><span class="topic-bullet">'+(n.kind==="new_message"?"✉":"♢")+'</span><div class="row-main"><b>'+(n.kind==="new_message"?"Yeni mesaj":"Yeni topluluk etkileşimi")+'</b><small>'+date(n.created_at)+'</small></div><span class="badge '+(n.is_read?"gray":"gold")+'">'+(n.is_read?"Okundu":"Yeni")+'</span></div>').join("")||empty("Yeni bildirim yok","Öğrenci etkileşimleri burada listelenir."))+'</section>';
}
export async function markRead() {
  if(!needLogin()) return;
  const {error}=await supabase.from("notifications").update({is_read:true}).eq("user_id",state.user.id).eq("is_read",false);
  if(error) throw error; await notifications();
}
