import { supabase, root, date, state } from "./core.js";
import { empty, needLogin } from "./ui.js";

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
