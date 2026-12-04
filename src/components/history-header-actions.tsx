"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bell, BookOpenText, ClipboardCheck, X, UserRound } from "lucide-react";

const notices = [
  {
    icon: BookOpenText,
    title: "Derslerini seviyene göre seç",
    text: "Tarih konu kataloğunda TYT ve AYT anlatımlarını ayrı sekmelerden açabilirsin."
  },
  {
    icon: ClipboardCheck,
    title: "Konu alıştırmalarını keşfet",
    text: "Yalnızca soru paketi bulunan derslerde alıştırma bağlantısı gösterilir. Cevap ve puan mevcut sürümde oturum içinde tutulur."
  },
  {
    icon: BookOpenText,
    title: "Kavramları bağlamıyla tekrar et",
    text: "Kavram arşivinde dönem filtresini kullanarak terimleri ilişkili konularla birlikte çalışabilirsin."
  }
];

export function HistoryHeaderActions() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Tarih bilgilendirmelerini aç"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e3e8ee] bg-white text-[#34445c] shadow-sm transition hover:border-[#cbd7e5] hover:bg-[#f6f9fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7b8faa]"
        >
          <Bell className="h-[18px] w-[18px]" />
          <span aria-hidden="true" className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-[#c84651]" />
        </button>
        <Link
          href="/panel"
          aria-label="Hesabım"
          title="Hesabım"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e3e8ee] bg-white text-[#34445c] shadow-sm transition hover:border-[#cbd7e5] hover:bg-[#f6f9fd] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7b8faa]"
        >
          <UserRound className="h-[18px] w-[18px]" />
        </Link>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[90] flex items-start justify-center bg-[#17243a]/45 px-3 pb-8 pt-20 backdrop-blur-[3px] sm:items-center sm:pt-8">
          <button type="button" aria-label="Bilgilendirmeleri kapat" onClick={() => setOpen(false)} className="absolute inset-0 h-full w-full" />
          <section role="dialog" aria-modal="true" aria-labelledby="history-notices-title" className="relative z-10 w-full max-w-md overflow-hidden rounded-[1.5rem] border border-[#dce8f4] bg-white shadow-[0_28px_90px_-35px_rgba(15,35,60,.55)]">
            <header className="flex items-start justify-between gap-3 bg-gradient-to-r from-[#eaf3ff] via-[#f4f8ff] to-[#edf4fb] px-5 py-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[.16em] text-[#6781a0]">NetRota · Tarih</p>
                <h2 id="history-notices-title" className="mt-1 text-lg font-black text-[#263c58]">Bilgilendirmeler</h2>
                <p className="mt-1 text-xs text-[#63758d]">Tarih çalışma alanı için kısa notlar</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Kapat" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/90 text-[#53677f] shadow-sm hover:bg-white"><X className="h-4 w-4" /></button>
            </header>
            <div className="divide-y divide-[#edf1f5] px-5">
              {notices.map((notice) => {
                const Icon = notice.icon;
                return (
                  <article key={notice.title} className="flex gap-3 py-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eef4fb] text-[#506f94]"><Icon className="h-5 w-5" /></span>
                    <div><h3 className="text-sm font-extrabold text-[#2f4058]">{notice.title}</h3><p className="mt-1 text-xs leading-5 text-[#6c7888]">{notice.text}</p></div>
                  </article>
                );
              })}
            </div>
            <footer className="border-t border-[#edf1f5] bg-[#fafbfd] px-5 py-3 text-center text-[10px] font-medium text-[#8490a0]">
              Bilgilendirme içerikleri · Kişisel bildirim geçmişi değildir
            </footer>
          </section>
        </div>
      ) : null}
    </>
  );
}
