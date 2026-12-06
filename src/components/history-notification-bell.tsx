"use client";

import { useState } from "react";
import { Bell, BookOpenText, Check, X } from "lucide-react";

const notices = [
  { title: "Tarih çalışma alanın hazır", body: "Konu anlatımları, kavramlar ve hükümdar arşivi tek yerde.", time: "Bilgi", icon: BookOpenText },
  { title: "Yeni tekrar fırsatı", body: "Çalıştığın konulardaki kısa sınav notlarını gözden geçirebilirsin.", time: "Öneri", icon: Check },
  { title: "Seyyah harita alanı", body: "Kaynağı doğrulanmış haritalar eklendikçe bu arşiv güncellenecek.", time: "Yeni alan", icon: BookOpenText }
];

export function HistoryNotificationBell() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" aria-label="Tarih bildirimlerini aç" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
        <Bell className="h-5 w-5" />
        <span aria-hidden="true" className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-800" />
      </button>
      {open ? <div role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }} className="fixed inset-0 z-[70] flex items-start justify-center bg-slate-950/45 p-3 pt-[12vh] backdrop-blur-sm">
        <section role="dialog" aria-modal="true" aria-labelledby="history-notices-title" className="w-full max-w-md overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <div className="flex items-center justify-between bg-[#eaf4fb] px-5 py-4 dark:bg-sky-950/50">
            <div><p className="text-[10px] font-black uppercase tracking-[.16em] text-sky-800 dark:text-sky-200">NetRota · Tarih</p><h2 id="history-notices-title" className="mt-1 text-lg font-black text-slate-900 dark:text-white">Bildirimler</h2></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Bildirimleri kapat" className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/80 text-slate-600 dark:bg-slate-900 dark:text-slate-200"><X className="h-4 w-4" /></button>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {notices.map((notice) => { const Icon = notice.icon; return <article key={notice.title} className="flex gap-3 px-5 py-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200"><Icon className="h-5 w-5" /></span><div className="min-w-0"><div className="flex items-center justify-between gap-2"><h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{notice.title}</h3><span className="shrink-0 text-[10px] font-bold text-slate-400">{notice.time}</span></div><p className="mt-1 text-xs leading-5 text-slate-600 dark:text-slate-300">{notice.body}</p></div></article>; })}
          </div>
          <p className="px-5 py-3 text-[10px] text-slate-400">Bunlar arayüz örneği bilgilendirmeleridir; canlı bildirim veya ödül kaydı değildir.</p>
        </section>
      </div> : null}
    </>
  );
}
