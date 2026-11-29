"use client";

import { useState } from "react";
import { Copy, Download, Share2, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

type DuelResult = {
  code: string;
  subject?: "ayt_edebiyat" | "tyt_biyoloji";
  mode: "all" | "period" | "topic";
  questionCount: number;
  difficulty: string;
  completionReason: "normal" | "forfeit";
  winnerSlot: number | null;
  players: {
    slot: number;
    displayName: string;
    score: number;
    correctCount: number;
    winner: boolean;
    hasLeft?: boolean;
  }[];
  completedAt: string;
};

function subjectText(subject: DuelResult["subject"]) {
  return subject === "tyt_biyoloji" ? "TYT BİYOLOJİ" : "AYT EDEBİYAT";
}

function modeText(mode: DuelResult["mode"], subject?: DuelResult["subject"]) {
  if (subject === "tyt_biyoloji") return "BİYOLOJİ · 1. ÜNİTE";
  if (mode === "topic") return "KONU DÜELLOSU";
  if (mode === "period") return "DÖNEM DÜELLOSU";
  return "GENEL EDEBİYAT";
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawCard(result: DuelResult) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Görsel hazırlanamadı.");

  const bg = ctx.createLinearGradient(0, 0, 1080, 1350);
  bg.addColorStop(0, "#171338");
  bg.addColorStop(0.5, "#292363");
  bg.addColorStop(1, "#0C5269");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);

  ctx.globalAlpha = 0.18;
  ctx.fillStyle = "#A78BFA";
  ctx.beginPath(); ctx.arc(910, 120, 300, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#67E8F9";
  ctx.beginPath(); ctx.arc(130, 1170, 300, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = "#C4B5FD";
  ctx.font = "800 28px Arial";
  ctx.textAlign = "center";
  ctx.fillText(subjectText(result.subject), 540, 95);

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 64px Arial";
  ctx.fillText("CANLI DÜELLO", 540, 180);

  ctx.fillStyle = result.winnerSlot === null ? "#FDE68A" : "#67E8F9";
  ctx.font = "900 44px Arial";
  ctx.fillText(result.winnerSlot === null ? "BERABERE!" : "ZAFER!", 540, 260);

  ctx.fillStyle = "#E0E7FF";
  ctx.font = "700 24px Arial";
  ctx.fillText(modeText(result.mode, result.subject) + "  ·  " + result.questionCount + " SORU  ·  " + result.players.length + " OYUNCU", 540, 315);

  const playerX = [90, 560];
  // Üç ve daha fazla oyuncu: sıralama listesi (ilk 8).
  if (result.players.length > 2) {
    result.players.slice(0, 8).forEach((player, index) => {
      const y = 360 + index * 78;
      const isWinner = player.slot === result.winnerSlot;
      ctx.fillStyle = isWinner ? "rgba(251,191,36,0.22)" : "rgba(255,255,255,0.10)";
      roundRect(ctx, 90, y, 900, 66, 20);
      ctx.fill();
      ctx.fillStyle = isWinner ? "#FDE68A" : "#FFFFFF";
      ctx.font = "800 30px Arial";
      ctx.textAlign = "left";
      const name = player.displayName.length > 24 ? player.displayName.slice(0, 23) + "…" : player.displayName;
      ctx.fillText((index + 1) + ".  " + name, 125, y + 44);
      ctx.textAlign = "right";
      ctx.fillText(player.score + " puan · " + player.correctCount + "/" + result.questionCount, 955, y + 44);
    });
    ctx.textAlign = "center";
    if (result.players.length > 8) {
      ctx.fillStyle = "#C7D2FE";
      ctx.font = "700 22px Arial";
      ctx.fillText("+" + (result.players.length - 8) + " oyuncu daha", 540, 1010);
    }
  }
  (result.players.length > 2 ? [] : result.players).forEach((player, index) => {
    const x = playerX[index];
    const isWinner = player.slot === result.winnerSlot;
    ctx.fillStyle = isWinner ? "rgba(251,191,36,0.19)" : "rgba(255,255,255,0.10)";
    roundRect(ctx, x, 430, 430, 430, 34);
    ctx.fill();
    ctx.strokeStyle = isWinner ? "#FCD34D" : "rgba(255,255,255,0.2)";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = isWinner ? "#FDE68A" : "#BAE6FD";
    ctx.font = "900 30px Arial";
    ctx.fillText(isWinner ? "👑 KAZANAN" : (index === 0 ? "OYUNCU 1" : "OYUNCU 2"), x + 215, 500);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 36px Arial";
    const name = player.displayName.length > 19 ? player.displayName.slice(0, 18) + "…" : player.displayName;
    ctx.fillText(name, x + 215, 570);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 104px Arial";
    ctx.fillText(String(player.score), x + 215, 715);

    ctx.fillStyle = "#DCE6FF";
    ctx.font = "700 25px Arial";
    ctx.fillText(player.correctCount + "/" + result.questionCount + " DOĞRU", x + 215, 790);
  });

  ctx.fillStyle = "#E0E7FF";
  ctx.font = "700 23px Arial";
  ctx.fillText("DOĞRU BİLGİ · HIZLI REFLEKS · TEMİZ REKABET", 540, 1060);

  ctx.fillStyle = "rgba(255,255,255,0.12)";
  roundRect(ctx, 170, 1100, 740, 105, 26);
  ctx.fill();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "900 31px Arial";
  ctx.fillText("ayt-edebiyat.vercel.app", 540, 1164);
  ctx.fillStyle = "#C7D2FE";
  ctx.font = "600 19px Arial";
  ctx.fillText("AYT'ye hazırlanırken rakibini de geç.", 540, 1208);

  ctx.fillStyle = "#A5B4FC";
  ctx.font = "600 17px Arial";
  ctx.fillText("DÜELLO KODU: " + result.code, 540, 1290);
  return canvas;
}

export function DuelShareCard({ result }: { result: DuelResult }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const winner = result.players.find((player) => player.slot === result.winnerSlot);
  const dateLabel = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" }).format(new Date(result.completedAt));

  async function shareImage() {
    setBusy(true);
    setMessage("");
    try {
      const canvas = drawCard(result);
      const blob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((value) => value ? resolve(value) : reject(new Error("Kart görseli oluşturulamadı.")), "image/png");
      });
      const file = new File([blob], "ayt-edebiyat-duello.png", { type: "image/png" });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: "AYT Edebiyat düello sonucu", text: "Canlı düello sonucu!" });
        setMessage("Kart paylaşım menüsü açıldı.");
      } else {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "ayt-edebiyat-duello.png";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
        setMessage("Zafer kartı cihazına indirildi.");
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        setMessage("Paylaşım iptal edildi.");
      } else {
        setMessage(error instanceof Error ? error.message : "Kart paylaşılamadı.");
      }
    } finally {
      setBusy(false);
    }
  }

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Sonuç bağlantısı kopyalandı.");
    } catch {
      setMessage("Bağlantıyı adres çubuğundan kopyalayabilirsin.");
    }
  }

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[2rem] border border-violet-200 bg-gradient-to-br from-[#171338] via-[#292363] to-[#0C5269] p-5 text-white shadow-2xl shadow-indigo-950/15 sm:p-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold tracking-[0.2em] text-violet-200">{subjectText(result.subject)}</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">DÜELLO SONUCU</h1>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-black text-amber-200">
            <Trophy className="h-4 w-4"/>
            {winner ? winner.displayName + " kazandı!" : "Mücadele berabere bitti!"}
          </div>
          <p className="mt-3 text-xs text-indigo-100">{modeText(result.mode, result.subject)} · {result.questionCount} soru · {result.players.length} oyuncu · {dateLabel}</p>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
          {result.players.map((player, index) => (
            <div key={player.slot} className={"rounded-3xl border p-5 text-center " + (player.winner ? "border-amber-300 bg-amber-300/15" : "border-white/15 bg-white/10")}>
              <p className={"text-xs font-extrabold tracking-wider " + (player.winner ? "text-amber-200" : "text-cyan-100")}>{player.winner ? "👑 KAZANAN" : player.hasLeft ? "AYRILDI" : (index + 1) + ". SIRA"}</p>
              <h2 className="mt-3 truncate text-xl font-black">{player.displayName}</h2>
              <p className="mt-3 text-5xl font-black tabular-nums">{player.score}</p>
              <p className="mt-2 text-sm text-indigo-100">{player.correctCount}/{result.questionCount} doğru cevap</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-white/15 bg-black/15 px-4 py-4 text-center">
          <p className="text-sm font-bold">Doğru bilgi · Hızlı refleks · Temiz rekabet</p>
          <p className="mt-1 text-xs text-indigo-200">ayt-edebiyat.vercel.app</p>
        </div>
      </section>

      <div className="mx-auto flex max-w-xl flex-col gap-3 sm:flex-row">
        <Button onClick={shareImage} disabled={busy} className="h-12 flex-1">
          {busy ? "Kart hazırlanıyor..." : "Kartı paylaş / indir"} <Share2 className="h-4 w-4"/>
        </Button>
        <Button onClick={copyPageLink} variant="outline" className="h-12 flex-1"><Copy className="h-4 w-4"/> Sonuç bağlantısını kopyala</Button>
      </div>
      {message && <p role="status" className="text-center text-sm text-muted-foreground">{message}</p>}
      <p className="text-center text-xs text-muted-foreground">Bu bağlantı, maçtaki oyunculardan biri paylaşımı açtığı için görüntülenebilir.</p>
    </div>
  );
}
