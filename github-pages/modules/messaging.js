import { supabase, root, $, esc, rel, date, state } from "./core.js";
import { empty, avatar, needLogin } from "./ui.js";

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
