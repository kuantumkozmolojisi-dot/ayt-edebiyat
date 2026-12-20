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
const names = { home:"Genel Bakış",courses:"Dersler ve Konular",tests:"Soru Bankası",progress:"İlerlemem",messages:"Mesajlar",community:"Topluluk",notifications:"Bildirimler",profile:"Öğrenci Profilim",mistakes:"Hatalarım",duel:"Düello",games:"Oyunlar" };

export { cfg, supabase, root, $, esc, rel, date, state, names };
