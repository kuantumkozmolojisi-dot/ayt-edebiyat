"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  Atom,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Sparkles,
  Timer,
  Weight
} from "lucide-react";

type SimulationMode = "motion" | "force" | "projectile";

function formatNumber(value: number, digits = 2) {
  return value.toLocaleString("tr-TR", { maximumFractionDigits: digits });
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function chartPoints(values: number[]) {
  if (values.length < 2) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  return values
    .map((value, index) => {
      const x = 28 + (index / (values.length - 1)) * 304;
      const y = 112 - ((value - min) / spread) * 88;
      return formatNumber(x, 1) + "," + formatNumber(y, 1);
    })
    .join(" ");
}

function RangeControl({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  hint
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  hint?: string;
}) {
  return (
    <label className="block rounded-2xl border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900">
      <span className="flex items-center justify-between gap-3 text-xs font-bold text-slate-700 dark:text-slate-200">
        <span>{label}</span>
        <span className="rounded-lg bg-sky-50 px-2.5 py-1 font-black tabular-nums text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">
          {formatNumber(value)} {unit}
        </span>
      </span>
      <input
        className="mt-3 h-2 w-full cursor-pointer accent-sky-600"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span className="mt-1 flex justify-between text-[10px] text-slate-400">
        <span>{formatNumber(min)} {unit}</span>
        <span>{formatNumber(max)} {unit}</span>
      </span>
      {hint && <span className="mt-2 block text-[10px] leading-4 text-slate-500 dark:text-slate-400">{hint}</span>}
    </label>
  );
}

function Metric({
  label,
  value,
  unit,
  accent = "sky"
}: {
  label: string;
  value: string;
  unit: string;
  accent?: "sky" | "violet" | "amber" | "emerald";
}) {
  const accents = {
    sky: "bg-sky-50 text-sky-900 dark:bg-sky-400/10 dark:text-sky-100",
    violet: "bg-violet-50 text-violet-900 dark:bg-violet-400/10 dark:text-violet-100",
    amber: "bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-100",
    emerald: "bg-emerald-50 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-100"
  };
  return (
    <div className={"rounded-2xl p-3.5 " + accents[accent]}>
      <p className="text-[10px] font-bold opacity-70">{label}</p>
      <p className="mt-1 text-xl font-black tabular-nums">{value}</p>
      <p className="text-[10px] font-semibold opacity-70">{unit}</p>
    </div>
  );
}

function GraphCard({
  title,
  subtitle,
  values,
  color = "#0284c7"
}: {
  title: string;
  subtitle: string;
  values: number[];
  color?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-xs font-extrabold">{title}</h3>
          <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <Activity className="h-4 w-4 text-sky-600 dark:text-sky-300" />
      </div>
      <svg viewBox="0 0 360 140" role="img" aria-label={title + " grafiği"} className="mt-2 h-32 w-full overflow-visible">
        {[24, 68, 112].map((y) => <line key={y} x1="28" x2="332" y1={y} y2={y} stroke="currentColor" opacity=".11" strokeDasharray="4 5" />)}
        <line x1="28" x2="28" y1="18" y2="112" stroke="currentColor" opacity=".35" />
        <line x1="28" x2="332" y1="112" y2="112" stroke="currentColor" opacity=".35" />
        <polyline points={chartPoints(values)} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="28" y="130" fontSize="9" fill="currentColor" opacity=".55">0 s</text>
        <text x="332" y="130" fontSize="9" textAnchor="end" fill="currentColor" opacity=".55">Zaman</text>
      </svg>
    </div>
  );
}

export function PhysicsSimulationLab() {
  const [mode, setMode] = useState<SimulationMode>("motion");
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const [initialVelocity, setInitialVelocity] = useState(4);
  const [acceleration, setAcceleration] = useState(1);
  const [mass, setMass] = useState(5);
  const [appliedForce, setAppliedForce] = useState(30);
  const [friction, setFriction] = useState(5);
  const [launchSpeed, setLaunchSpeed] = useState(20);
  const [launchAngle, setLaunchAngle] = useState(45);

  const gravity = 9.8;
  const angleRadians = (launchAngle * Math.PI) / 180;
  const flightDuration = (2 * launchSpeed * Math.sin(angleRadians)) / gravity;
  const simulationDuration = mode === "projectile" ? Math.max(flightDuration, 0.1) : 6;

  const motionPosition = initialVelocity * elapsed + 0.5 * acceleration * elapsed * elapsed;
  const motionVelocity = initialVelocity + acceleration * elapsed;
  const netForce = Math.max(0, appliedForce - friction);
  const forceAcceleration = netForce / mass;
  const forceVelocity = forceAcceleration * elapsed;
  const forcePosition = 0.5 * forceAcceleration * elapsed * elapsed;

  const projectileX = launchSpeed * Math.cos(angleRadians) * elapsed;
  const projectileY = Math.max(0, launchSpeed * Math.sin(angleRadians) * elapsed - 0.5 * gravity * elapsed * elapsed);
  const projectileRange = (launchSpeed * launchSpeed * Math.sin(2 * angleRadians)) / gravity;
  const projectileHeight = (launchSpeed * launchSpeed * Math.sin(angleRadians) ** 2) / (2 * gravity);
  const projectileCurrentSpeed = Math.sqrt(
    (launchSpeed * Math.cos(angleRadians)) ** 2 +
    (launchSpeed * Math.sin(angleRadians) - gravity * elapsed) ** 2
  );

  const motionPositionSamples = useMemo(
    () => Array.from({ length: 41 }, (_, index) => {
      const t = (index / 40) * 6;
      return initialVelocity * t + 0.5 * acceleration * t * t;
    }),
    [initialVelocity, acceleration]
  );
  const motionVelocitySamples = useMemo(
    () => Array.from({ length: 41 }, (_, index) => initialVelocity + acceleration * ((index / 40) * 6)),
    [initialVelocity, acceleration]
  );
  const forcePositionSamples = useMemo(
    () => Array.from({ length: 41 }, (_, index) => 0.5 * forceAcceleration * (((index / 40) * 6) ** 2)),
    [forceAcceleration]
  );
  const forceVelocitySamples = useMemo(
    () => Array.from({ length: 41 }, (_, index) => forceAcceleration * ((index / 40) * 6)),
    [forceAcceleration]
  );
  const projectilePath = useMemo(() => {
    return Array.from({ length: 61 }, (_, index) => {
      const t = (index / 60) * flightDuration;
      const x = launchSpeed * Math.cos(angleRadians) * t;
      const y = Math.max(0, launchSpeed * Math.sin(angleRadians) * t - 0.5 * gravity * t * t);
      const px = 34 + (x / Math.max(projectileRange, 0.1)) * 690;
      const py = 142 - (y / Math.max(projectileHeight, 0.1)) * 112;
      return formatNumber(px, 1) + "," + formatNumber(py, 1);
    }).join(" ");
  }, [angleRadians, flightDuration, launchSpeed, projectileHeight, projectileRange]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setElapsed((current) => Math.min(simulationDuration, current + 0.06));
    }, 50);
    return () => window.clearInterval(timer);
  }, [running, simulationDuration]);

  useEffect(() => {
    if (running && elapsed >= simulationDuration) setRunning(false);
  }, [elapsed, running, simulationDuration]);

  function restart() {
    setRunning(false);
    setElapsed(0);
  }

  function chooseMode(nextMode: SimulationMode) {
    setMode(nextMode);
    setRunning(false);
    setElapsed(0);
  }

  function playPause() {
    if (running) {
      setRunning(false);
      return;
    }
    if (elapsed >= simulationDuration) setElapsed(0);
    setRunning(true);
  }

  const progress = simulationDuration > 0 ? (elapsed / simulationDuration) * 100 : 0;
  const motionMin = Math.min(0, initialVelocity * 6 + 0.5 * Math.min(0, acceleration) * 36);
  const motionMax = Math.max(1, initialVelocity * 6 + 0.5 * Math.max(0, acceleration) * 36);
  const motionRatio = clamp((motionPosition - motionMin) / Math.max(1, motionMax - motionMin), 0, 1);
  const forceMaxDistance = Math.max(1, forcePosition);
  const forceRatio = clamp(forcePosition / Math.max(1, 0.5 * forceAcceleration * 36), 0, 1);
  const projectileDisplayX = 34 + (projectileX / Math.max(projectileRange, 0.1)) * 690;
  const projectileDisplayY = 142 - (projectileY / Math.max(projectileHeight, 0.1)) * 112;

  const tabs: { id: SimulationMode; title: string; subtitle: string }[] = [
    { id: "motion", title: "Hareket", subtitle: "x = v₀t + ½at²" },
    { id: "force", title: "Kuvvet", subtitle: "ΣF = ma" },
    { id: "projectile", title: "Atışlar", subtitle: "İki boyutlu hareket" }
  ];

  return (
    <section className="space-y-4">
      <div className="rounded-3xl border border-sky-200/80 bg-gradient-to-br from-[#082c48] via-[#123e70] to-[#264c9a] p-5 text-white shadow-lg shadow-sky-950/10 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.14em] text-sky-100">
              <Atom className="h-3.5 w-3.5" /> NETROTA · DENEY ALANI
            </span>
            <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Fiziği yalnızca okuma, deneyerek öğren.</h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-sky-50/90">
              Değerleri değiştir, deneyi çalıştır ve sonuçların grafiklerde nasıl değiştiğini izle. Bütün hesaplamalar tarayıcında anlık yapılır.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-bold text-sky-50">
            <Sparkles className="h-4 w-4" /> 3 etkileşimli deney
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Fizik simülasyonu seçimi">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => chooseMode(tab.id)}
            className={
              "min-h-16 rounded-2xl border p-2.5 text-left transition sm:p-3 " +
              (mode === tab.id
                ? "border-sky-700 bg-sky-700 text-white shadow-md shadow-sky-900/15"
                : "border-slate-200 bg-white text-slate-700 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200")
            }
          >
            <span className="block text-xs font-black sm:text-sm">{tab.title}</span>
            <span className={"mt-1 block text-[9px] sm:text-[10px] " + (mode === tab.id ? "text-sky-100" : "text-slate-500 dark:text-slate-400")}>{tab.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.25fr)_minmax(300px,.75fr)]">
        <div className="min-w-0 space-y-3">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-4 py-3 dark:border-slate-800">
              <div>
                <p className="text-[10px] font-black tracking-[.14em] text-sky-700 dark:text-sky-300">CANLI DENEY GÖRÜNÜMÜ</p>
                <h3 className="mt-0.5 text-sm font-extrabold">
                  {mode === "motion" ? "Doğrusal hareket düzeneği" : mode === "force" ? "Yatay düzlemde kuvvet" : "Açılı atış düzeneği"}
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Canlı hesaplama
              </span>
            </div>

            <div className="bg-gradient-to-b from-sky-50/70 to-white p-2 dark:from-sky-950/20 dark:to-slate-950 sm:p-4">
              {mode === "motion" && (
                <svg viewBox="0 0 800 190" role="img" aria-label="Doğrusal hareket eden araba simülasyonu" className="h-48 w-full">
                  <defs>
                    <linearGradient id="motion-car" x1="0" x2="1">
                      <stop offset="0" stopColor="#0284c7" />
                      <stop offset="1" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>
                  {[80, 210, 340, 470, 600, 730].map((x) => <line key={x} x1={x} x2={x} y1="28" y2="154" stroke="#94a3b8" opacity=".2" strokeDasharray="4 7" />)}
                  <line x1="34" x2="766" y1="144" y2="144" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                  <line x1="34" x2="766" y1="151" y2="151" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="12 10" />
                  <circle cx="34" cy="144" r="5" fill="#0f172a" />
                  <text x="34" y="174" fontSize="12" fill="#64748b">Başlangıç</text>
                  <g transform={"translate(" + (52 + motionRatio * 650) + ",0)"}>
                    <rect x="-27" y="91" width="56" height="34" rx="9" fill="url(#motion-car)" />
                    <path d="M-14 91 L-5 76 H15 L24 91" fill="#7dd3fc" stroke="#0369a1" strokeWidth="2" />
                    <circle cx="-15" cy="128" r="8" fill="#1e293b" />
                    <circle cx="18" cy="128" r="8" fill="#1e293b" />
                    <circle cx="-15" cy="128" r="3" fill="#cbd5e1" />
                    <circle cx="18" cy="128" r="3" fill="#cbd5e1" />
                  </g>
                  <text x="400" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369a1">Tek boyutta sabit ivme</text>
                  <path d="M52 57 H160" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
                  <path d="M150 49 L162 57 L150 65" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="52" y="46" fontSize="11" fill="#0369a1">+x yönü</text>
                </svg>
              )}

              {mode === "force" && (
                <svg viewBox="0 0 800 190" role="img" aria-label="Kuvvet uygulanan blok simülasyonu" className="h-48 w-full">
                  <defs>
                    <linearGradient id="force-block" x1="0" x2="1">
                      <stop offset="0" stopColor="#7c3aed" />
                      <stop offset="1" stopColor="#2563eb" />
                    </linearGradient>
                  </defs>
                  {[80, 210, 340, 470, 600, 730].map((x) => <line key={x} x1={x} x2={x} y1="20" y2="158" stroke="#94a3b8" opacity=".2" strokeDasharray="4 7" />)}
                  <line x1="28" x2="772" y1="145" y2="145" stroke="#64748b" strokeWidth="4" />
                  <path d="M28 151 H772" stroke="#94a3b8" strokeWidth="2" strokeDasharray="7 8" />
                  <g transform={"translate(" + (48 + forceRatio * 650) + ",0)"}>
                    <rect x="-25" y="92" width="52" height="50" rx="8" fill="url(#force-block)" />
                    <text x="1" y="122" textAnchor="middle" fontSize="16" fontWeight="800" fill="white">m</text>
                    <path d="M-1 84 V50 H-15 M-1 50 H13" fill="none" stroke="#7c3aed" strokeWidth="2" />
                  </g>
                  <path d="M90 61 H215 M203 51 L217 61 L203 71" fill="none" stroke="#16a34a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="94" y="44" fontSize="12" fontWeight="700" fill="#15803d">Uygulanan kuvvet</text>
                  <path d="M90 78 H35 M47 68 L33 78 L47 88" fill="none" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="34" y="105" fontSize="11" fill="#c2410c">Sürtünme</text>
                  <text x="400" y="25" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369a1">Net kuvvet hareketi belirler</text>
                </svg>
              )}

              {mode === "projectile" && (
                <svg viewBox="0 0 760 178" role="img" aria-label="Atış hareketi yörünge simülasyonu" className="h-48 w-full">
                  {[100, 220, 340, 460, 580, 700].map((x) => <line key={x} x1={x} x2={x} y1="16" y2="146" stroke="#94a3b8" opacity=".2" strokeDasharray="4 7" />)}
                  {[35, 75, 115].map((y) => <line key={y} x1="24" x2="736" y1={y} y2={y} stroke="#94a3b8" opacity=".16" strokeDasharray="4 7" />)}
                  <line x1="24" x2="736" y1="145" y2="145" stroke="#64748b" strokeWidth="3" />
                  <polyline points={projectilePath} fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M34 145 L48 145 L48 132" fill="none" stroke="#64748b" strokeWidth="2" />
                  <circle cx={projectileDisplayX} cy={projectileDisplayY} r="10" fill="#f97316" stroke="white" strokeWidth="3" />
                  <circle cx="34" cy="145" r="5" fill="#0f172a" />
                  <text x="34" y="166" fontSize="10" fill="#64748b">Atış noktası</text>
                  <text x="716" y="166" textAnchor="end" fontSize="10" fill="#64748b">Yatay uzaklık</text>
                  <text x="380" y="14" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">Hava direnci ihmal edilmiştir</text>
                </svg>
              )}
            </div>

            <div className="space-y-3 border-t border-slate-100 p-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300">
                  <Timer className="h-4 w-4 text-sky-600" />
                  Simülasyon zamanı: <span className="font-black tabular-nums text-slate-950 dark:text-white">{formatNumber(elapsed)} s</span>
                  <span className="text-slate-400">/ {formatNumber(simulationDuration)} s</span>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={playPause} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-700 px-4 text-xs font-extrabold text-white transition hover:bg-sky-800">
                    {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {running ? "Duraklat" : elapsed >= simulationDuration ? "Yeniden oynat" : "Başlat"}
                  </button>
                  <button type="button" onClick={restart} aria-label="Simülasyonu başa sar" className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max={simulationDuration}
                step="0.01"
                value={Math.min(elapsed, simulationDuration)}
                aria-label="Simülasyon zamanını elle ayarla"
                onChange={(event) => {
                  setRunning(false);
                  setElapsed(Number(event.target.value));
                }}
                className="h-2 w-full cursor-pointer accent-sky-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Başlangıç</span>
                <span>Deney sonu</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-[width]" style={{ width: progress + "%" }} />
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {mode === "motion" && (
              <>
                <GraphCard title="Konum – zaman grafiği" subtitle="Eğim, hızın nasıl değiştiğini gösterir." values={motionPositionSamples} />
                <GraphCard title="Hız – zaman grafiği" subtitle="Grafiğin eğimi ivmeye eşittir." values={motionVelocitySamples} color="#7c3aed" />
              </>
            )}
            {mode === "force" && (
              <>
                <GraphCard title="Konum – zaman grafiği" subtitle="Net kuvvet arttıkça konum daha hızlı değişir." values={forcePositionSamples} />
                <GraphCard title="Hız – zaman grafiği" subtitle="Sabit net kuvvette hız doğrusal artar." values={forceVelocitySamples} color="#7c3aed" />
              </>
            )}
            {mode === "projectile" && (
              <div className="sm:col-span-2 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                <div className="flex items-center gap-2 text-xs font-extrabold"><ArrowLeftRight className="h-4 w-4 text-sky-600" /> Yörünge ve hareket bileşenleri</div>
                <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  <Metric label="Yatay hız" value={formatNumber(launchSpeed * Math.cos(angleRadians))} unit="m/s" />
                  <Metric label="İlk düşey hız" value={formatNumber(launchSpeed * Math.sin(angleRadians))} unit="m/s" accent="violet" />
                  <Metric label="Anlık yükseklik" value={formatNumber(projectileY)} unit="m" accent="amber" />
                  <Metric label="Anlık sürat" value={formatNumber(projectileCurrentSpeed)} unit="m/s" accent="emerald" />
                </div>
              </div>
            )}
          </div>
        </div>

        <aside className="space-y-3">
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              {mode === "motion" ? <Gauge className="h-4 w-4 text-sky-700 dark:text-sky-300" /> : mode === "force" ? <Weight className="h-4 w-4 text-sky-700 dark:text-sky-300" /> : <ArrowDown className="h-4 w-4 text-sky-700 dark:text-sky-300" />}
              <h3 className="text-sm font-black">Deney ayarları</h3>
            </div>
            <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
              {mode === "motion" ? "Başlangıç hızını ve sabit ivmeyi değiştirerek cismin hareketini incele." : mode === "force" ? "Kütle, uygulanan kuvvet ve sürtünmenin ivmeye etkisini gözlemle." : "İlk hız ve atış açısını değiştirerek menzil ile maksimum yüksekliği karşılaştır."}
            </p>
            <div className="mt-4 space-y-3">
              {mode === "motion" && (
                <>
                  <RangeControl label="Başlangıç hızı (v₀)" value={initialVelocity} min={0} max={20} step={0.5} unit="m/s" onChange={(value) => { restart(); setInitialVelocity(value); }} />
                  <RangeControl label="İvme (a)" value={acceleration} min={-2} max={3} step={0.1} unit="m/s²" onChange={(value) => { restart(); setAcceleration(value); }} hint="Negatif ivme, seçilen +x yönüne göre yavaşlama anlamına gelebilir." />
                </>
              )}
              {mode === "force" && (
                <>
                  <RangeControl label="Cismin kütlesi (m)" value={mass} min={1} max={20} step={0.5} unit="kg" onChange={(value) => { restart(); setMass(value); }} />
                  <RangeControl label="Uygulanan kuvvet (F)" value={appliedForce} min={0} max={100} step={1} unit="N" onChange={(value) => { restart(); setAppliedForce(value); }} />
                  <RangeControl label="Sürtünme kuvveti" value={friction} min={0} max={40} step={1} unit="N" onChange={(value) => { restart(); setFriction(value); }} hint="Basitleştirilmiş modelde sürtünme sabit ve harekete zıt yöndedir." />
                </>
              )}
              {mode === "projectile" && (
                <>
                  <RangeControl label="İlk hız (v₀)" value={launchSpeed} min={5} max={40} step={1} unit="m/s" onChange={(value) => { restart(); setLaunchSpeed(value); }} />
                  <RangeControl label="Atış açısı (θ)" value={launchAngle} min={15} max={75} step={1} unit="°" onChange={(value) => { restart(); setLaunchAngle(value); }} hint="Açı yatay doğrultuya göre ölçülür." />
                </>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
            <h3 className="text-sm font-black">Anlık sonuçlar</h3>
            {mode === "motion" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Metric label="Konum değişimi" value={formatNumber(motionPosition)} unit="m" />
                <Metric label="Anlık hız" value={formatNumber(motionVelocity)} unit="m/s" accent="violet" />
                <Metric label="İvme" value={formatNumber(acceleration)} unit="m/s²" accent="amber" />
                <Metric label="Geçen süre" value={formatNumber(elapsed)} unit="s" accent="emerald" />
              </div>
            )}
            {mode === "force" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Metric label="Net kuvvet" value={formatNumber(netForce)} unit="N" />
                <Metric label="İvme" value={formatNumber(forceAcceleration)} unit="m/s²" accent="violet" />
                <Metric label="Anlık hız" value={formatNumber(forceVelocity)} unit="m/s" accent="amber" />
                <Metric label="Alınan yol" value={formatNumber(forcePosition)} unit="m" accent="emerald" />
              </div>
            )}
            {mode === "projectile" && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Metric label="Maksimum menzil" value={formatNumber(projectileRange)} unit="m" />
                <Metric label="Maksimum yükseklik" value={formatNumber(projectileHeight)} unit="m" accent="violet" />
                <Metric label="Uçuş süresi" value={formatNumber(flightDuration)} unit="s" accent="amber" />
                <Metric label="Anlık yatay konum" value={formatNumber(projectileX)} unit="m" accent="emerald" />
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-xs leading-5 text-sky-950 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100">
            <p className="font-black">Fizik modeli ve varsayımlar</p>
            {mode === "motion" && <p className="mt-1">Tek boyutlu doğrusal hareket, sabit ivme ve ihmal edilebilir direnç kabul edilir. x = v₀t + ½at² ve v = v₀ + at bağıntıları kullanılır.</p>}
            {mode === "force" && <p className="mt-1">Cisim başlangıçta durur. Uygulanan kuvvet sürtünmeyi aşarsa Fnet = F − Fs ve a = Fnet / m olur. Bu, sabit sürtünmeli yatay düzlemin öğretim amaçlı basit modelidir.</p>}
            {mode === "projectile" && <p className="mt-1">Atış ve düşüş seviyeleri aynıdır; hava direnci yok sayılır ve g = 9,8 m/s² alınır. Yatay hız sabit, düşey ivme −g değerindedir.</p>}
          </div>
        </aside>
      </div>
    </section>
  );
}
