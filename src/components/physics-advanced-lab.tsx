"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity, Atom, BookOpen, CheckCircle2, Eye, Gauge, Magnet, Pause,
  Maximize2, Minimize2, Play, RotateCcw, Search, SlidersHorizontal, Sparkles, Timer, Waves, Zap
} from "lucide-react";
import {
  ADVANCED_EXPERIMENTS,
  calculateAdvancedExperiment,
  getAdvancedExperiment,
  isAdvancedMissionComplete
} from "@/lib/physics-advanced-engine.mjs";
import { PhysicsSimulationLab, type SimulationMode } from "./physics-simulation-lab";
import type {
  AdvancedExperimentId,
  AdvancedParameter,
  AdvancedParameters,
  AdvancedExperimentResult
} from "@/lib/physics-advanced-engine.mjs";

const Physics3DScene = dynamic(() => import("./physics-3d-scene"), {
  ssr: false,
  loading: () => <div className="flex min-h-[330px] items-center justify-center rounded-2xl bg-sky-50 text-xs font-bold text-sky-800 dark:bg-slate-900 dark:text-sky-200">Üç boyutlu sahne hazırlanıyor…</div>
});

const GROUPS = ["Tümü", "Mekanik", "Akışkanlar", "Isı ve Termodinamik", "Dalgalar ve Optik", "Elektrik", "Manyetizma"];

const LEGACY_EXPERIMENTS: Array<{
  id: string; mode: SimulationMode; title: string; group: string; subtitle: string; description: string;
}> = [
  { id: "legacy-motion", mode: "motion", title: "Doğrusal Hareket", group: "Mekanik", subtitle: "Konum, hız ve ivme", description: "Sabit ivmeli hareket ve konum-zaman ilişkisi" },
  { id: "legacy-force", mode: "force", title: "Newton ve Sürtünme", group: "Mekanik", subtitle: "Kuvvet dengesi ve net kuvvet", description: "Statik ve kinetik sürtünme ile Newton yasaları" },
  { id: "legacy-projectile", mode: "projectile", title: "Açılı Atış", group: "Mekanik", subtitle: "Hava direnci ve yörünge", description: "Rüzgâr, sürükleme ve iki boyutlu atış hareketi" },
  { id: "legacy-circular", mode: "circular", title: "Çembersel Hareket", group: "Mekanik", subtitle: "Merkezcil kuvvet ve periyot", description: "Dairesel yörüngede hız ve ivme" },
  { id: "legacy-spring", mode: "spring", title: "Yay–Kütle Sistemi", group: "Mekanik", subtitle: "Titreşim ve sönüm", description: "Yay kuvveti, titreşim ve mekanik enerji" },
  { id: "legacy-wave", mode: "wave", title: "Mekanik Dalgalar", group: "Dalgalar ve Optik", subtitle: "Enine ve boyuna dalga", description: "İp dalgası ve yay üzerindeki darbe hareketi" },
  { id: "legacy-incline", mode: "incline", title: "Eğik Düzlem", group: "Mekanik", subtitle: "Ağırlık bileşenleri ve sürtünme", description: "Eğim boyunca kuvvetler ve hareket" },
  { id: "legacy-pendulum", mode: "pendulum", title: "Basit Sarkaç", group: "Mekanik", subtitle: "Açısal hareket ve enerji", description: "Büyük açılarda sarkaç dinamiği ve sönüm" },
  { id: "legacy-collision", mode: "collision", title: "Çarpışmalar", group: "Mekanik", subtitle: "Momentum ve enerji", description: "Esneklik katsayısı ve çarpışma sonrası hızlar" },
  { id: "legacy-rolling", mode: "rolling", title: "Yuvarlanma ve Kayma", group: "Mekanik", subtitle: "Öteleme ve dönme enerjisi", description: "Farklı katı cisimlerde kaymadan yuvarlanma şartı" }
];

const ICON_BY_GROUP: Record<string, typeof Atom> = {
  "Mekanik": Gauge,
  "Akışkanlar": Waves,
  "Isı ve Termodinamik": Activity,
  "Dalgalar ve Optik": Eye,
  "Elektrik": Zap,
  "Manyetizma": Magnet
};

function number(value: number, digits = 2) {
  return Number.isFinite(value) ? value.toLocaleString("tr-TR", { maximumFractionDigits: digits }) : "—";
}

function ParameterField({
  parameter,
  value,
  onChange
}: {
  parameter: AdvancedParameter;
  value: number | string;
  onChange: (next: number | string) => void;
}) {
  if (parameter.type === "select") {
    return (
      <label className="block rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <span className="mb-2 block text-xs font-bold text-slate-700 dark:text-slate-200">{parameter.label}</span>
        <select
          value={String(value)}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-11 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-800 outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
        >
          {parameter.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </label>
    );
  }

  const numeric = Number(value);
  return (
    <label className="block rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
      <span className="flex items-center justify-between gap-2 text-xs font-bold text-slate-700 dark:text-slate-200">
        <span>{parameter.label}</span>
        <output className="rounded-lg bg-sky-50 px-2 py-1 font-black tabular-nums text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">
          {number(numeric)} {parameter.unit}
        </output>
      </span>
      <input
        type="range"
        min={parameter.min ?? 0}
        max={parameter.max ?? 100}
        step={parameter.step ?? 1}
        value={numeric}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-3 h-2 w-full cursor-pointer accent-sky-600"
      />
      <span className="mt-1 flex justify-between text-[10px] text-slate-400">
        <span>{number(parameter.min ?? 0)} {parameter.unit}</span>
        <span>{number(parameter.max ?? 100)} {parameter.unit}</span>
      </span>
    </label>
  );
}

function Metrics({ result }: { result: AdvancedExperimentResult }) {
  const tones = [
    "border-sky-200 bg-sky-50 text-sky-950 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-100",
    "border-violet-200 bg-violet-50 text-violet-950 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-100",
    "border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100",
    "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-100"
  ];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {result.metrics.map((item, index) => (
        <div key={item.label} className={"min-w-0 rounded-2xl border p-3 " + tones[index % tones.length]}>
          <p className="text-[10px] font-bold opacity-70">{item.label}</p>
          <p className="mt-1 break-all text-lg font-black tabular-nums sm:text-xl">{number(item.value, 3)}</p>
          <p className="text-[10px] font-semibold opacity-70">{item.unit}</p>
        </div>
      ))}
    </div>
  );
}

function Graph({ result }: { result: AdvancedExperimentResult }) {
  const points = result.graph;
  const minX = Math.min(...points.map((point) => point.x));
  const maxX = Math.max(...points.map((point) => point.x));
  const minY = Math.min(...points.map((point) => point.y));
  const maxY = Math.max(...points.map((point) => point.y));
  const safeY = maxY - minY || Math.max(1, Math.abs(maxY) * 0.12);
  const path = points.map((point, index) => {
    const x = 24 + ((point.x - minX) / (maxX - minX || 1)) * 352;
    const y = 142 - ((point.y - minY) / safeY) * 112;
    return (index === 0 ? "M " : " L ") + x.toFixed(2) + " " + y.toFixed(2);
  }).join("");
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-sm font-extrabold">{result.graphTitle}</h4>
          <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">{result.graphX} · {result.graphY}</p>
        </div>
        <Activity className="h-4 w-4 text-sky-600 dark:text-sky-300" />
      </div>
      <svg viewBox="0 0 400 178" className="mt-2 h-40 w-full" role="img" aria-label={result.graphTitle}>
        <defs>
          <linearGradient id="advancedGraphFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#0ea5e9" stopOpacity=".26" />
            <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 86, 142].map((y) => <line key={y} x1="24" x2="376" y1={y} y2={y} stroke="currentColor" opacity=".12" strokeDasharray="4 5" />)}
        <path d={path + " L 376 142 L 24 142 Z"} fill="url(#advancedGraphFill)" />
        <path d={path} fill="none" stroke="#0284c7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="24" y="162" fontSize="9" fill="currentColor" opacity=".6">{number(minX, 2)}</text>
        <text x="376" y="162" textAnchor="end" fontSize="9" fill="currentColor" opacity=".6">{number(maxX, 2)}</text>
        <text x="24" y="15" fontSize="9" fill="currentColor" opacity=".6">{number(maxY, 3)}</text>
        <text x="24" y="137" fontSize="9" fill="currentColor" opacity=".6">{number(minY, 3)}</text>
      </svg>
    </section>
  );
}

export function AdvancedPhysicsLab() {
  const [activeSelection, setActiveSelection] = useState<string>("legacy-motion");
  const activeId = (activeSelection.startsWith("legacy-") ? "coaster" : activeSelection) as AdvancedExperimentId;
  const selectedLegacy = LEGACY_EXPERIMENTS.find((item) => item.id === activeSelection) ?? null;
  const [params, setParams] = useState<AdvancedParameters>({ ...getAdvancedExperiment("coaster").defaults });
  const [activeGroup, setActiveGroup] = useState("Tümü");
  const [search, setSearch] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [missionResult, setMissionResult] = useState<boolean | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const labElementRef = useRef<HTMLElement | null>(null);
  const selectedPanelRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef(0);
  const lastFrameRef = useRef(0);
  const elapsedRef = useRef(0);
  elapsedRef.current = elapsed;

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === labElementRef.current);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !document.fullscreenElement) setIsFullscreen(false);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    window.addEventListener("keydown", handleKeyDown);
    syncFullscreen();
    return () => {
      document.removeEventListener("fullscreenchange", syncFullscreen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!isFullscreen || document.fullscreenElement) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [isFullscreen]);

  const experiment = useMemo(() => getAdvancedExperiment(activeId), [activeId]);
  const result = useMemo(() => calculateAdvancedExperiment(activeId, params, elapsed), [activeId, params, elapsed]);
  const filteredExperiments = useMemo(() => [...LEGACY_EXPERIMENTS, ...ADVANCED_EXPERIMENTS].filter((item) => {
    const inGroup = activeGroup === "Tümü" || item.group === activeGroup;
    const needle = search.trim().toLocaleLowerCase("tr-TR");
    const matches = !needle || (item.title + " " + item.subtitle + " " + item.description).toLocaleLowerCase("tr-TR").includes(needle);
    return inGroup && matches;
  }), [activeGroup, search]);

  useEffect(() => {
    if (!running) return;
    lastFrameRef.current = performance.now();
    const tick = (now: number) => {
      const elapsedMs = now - lastFrameRef.current;
      if (elapsedMs >= 33) {
        lastFrameRef.current = now;
        const next = Math.min(experiment.duration, elapsedRef.current + (elapsedMs / 1000) * speed);
        elapsedRef.current = next;
        setElapsed(next);
        if (next >= experiment.duration) {
          setRunning(false);
          return;
        }
      }
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [running, speed, experiment.duration]);

  function toggleFullscreen() {
    const element = labElementRef.current;
    if (!element) return;

    if (document.fullscreenElement === element) {
      void document.exitFullscreen().catch(() => setIsFullscreen(false));
      return;
    }
    if (isFullscreen && !document.fullscreenElement) {
      setIsFullscreen(false);
      return;
    }
    if (!document.fullscreenEnabled || !element.requestFullscreen) {
      setIsFullscreen(true);
      return;
    }
    const enter = () => element.requestFullscreen({ navigationUI: "hide" })
      .catch(() => setIsFullscreen(true));
    if (document.fullscreenElement) {
      void document.exitFullscreen().then(enter).catch(() => setIsFullscreen(true));
    } else {
      void enter();
    }
  }

  function chooseExperiment(id: string) {
    setActiveSelection(id);
    setElapsed(0);
    elapsedRef.current = 0;
    setRunning(false);
    setMissionResult(null);
    requestAnimationFrame(() => selectedPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    if (id.startsWith("legacy-")) return;
    const nextId = id as AdvancedExperimentId;
    setParams({ ...getAdvancedExperiment(nextId).defaults });
  }

  function updateParameter(key: string, value: number | string) {
    setParams((current) => ({ ...current, [key]: value }));
    setMissionResult(null);
  }

  function reset() {
    setParams({ ...experiment.defaults });
    setElapsed(0);
    elapsedRef.current = 0;
    setRunning(false);
    setMissionResult(null);
  }

  function togglePlayback() {
    if (running) {
      setRunning(false);
      return;
    }

    if (elapsed >= experiment.duration) {
      setElapsed(0);
      elapsedRef.current = 0;
    }
    setRunning(true);
  }

  function stepTime(amount: number) {
    const next = Math.min(experiment.duration, Math.max(0, elapsed + amount));
    elapsedRef.current = next;
    setElapsed(next);
    setRunning(false);
  }

  function checkMission() {
    setMissionResult(isAdvancedMissionComplete(activeId, params, result));
  }

  const GroupIcon = ICON_BY_GROUP[experiment.group] ?? Atom;

  return (
    <section
      id="ileri-fizik-laboratuvari"
      ref={labElementRef}
      className={"space-y-5 scroll-mt-24 bg-background " + (isFullscreen ? "fixed inset-0 z-[100] h-[100dvh] w-screen overflow-y-auto overscroll-contain p-3 sm:p-5" : "")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-sky-100 px-2.5 py-1.5 text-[10px] font-black tracking-wide text-sky-900 dark:bg-sky-400/10 dark:text-sky-100">FİZİK SİMÜLASYONLARI · v0.5.0</span>
          <span className="rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 text-[10px] font-black text-amber-900 dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-100">GELİŞTİRME AŞAMASINDA</span>
        </div>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Tam ekrandan çık" : "Simülasyon laboratuvarını tam ekrana al"}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-slate-900 px-3.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          {isFullscreen ? "Tam ekrandan çık" : "Tam ekran"}
        </button>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-indigo-200 bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-4 text-white shadow-xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.14em] text-sky-100">
            <Sparkles className="h-3.5 w-3.5" /> FİZİK · ETKİLEŞİMLİ BİLİM LABORATUVARI
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-[10px] font-black tracking-wide text-emerald-200">25 DENEY · TEK LABORATUVAR</span>
        </div>
        <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">Fizik Simülasyon Laboratuvarı</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-200">
          Mekanikten elektromanyetizmaya 25 deneyi tek bir çalışma alanında keşfet. Parametreleri değiştir, üç boyutlu düzeneği döndür, simülasyonu çalıştır ve ölçümlerin grafiklerle nasıl değiştiğini incele.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            ["25", "Fizik deneyi"], ["6", "Bilim alanı"], ["3B", "Etkileşimli düzenek"], ["Canlı", "Ölçüm ve grafik"]
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-white/10 p-3">
              <p className="text-xl font-black">{value}</p>
              <p className="text-[10px] font-semibold text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div ref={selectedPanelRef} id="selected-experiment" className="scroll-mt-4">
      {selectedLegacy ? (
        <PhysicsSimulationLab key={activeSelection} initialMode={selectedLegacy.mode} embedded />
      ) : (
      <div className="min-w-0 space-y-3">
        <div className="min-w-0 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[.13em] text-sky-700 dark:text-sky-300">
                <GroupIcon className="h-4 w-4" /> {experiment.group}
              </div>
              <h3 className="mt-1 text-xl font-black">{experiment.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{experiment.description}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-bold text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <Eye className="h-3.5 w-3.5" /> 3B görünüm
            </span>
          </div>
          <Physics3DScene experiment={activeId} params={params} elapsed={elapsed} running={running} />
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" onClick={togglePlayback} className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-700 px-4 text-xs font-black text-white transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2">
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? "Duraklat" : elapsed >= experiment.duration ? "Yeniden oynat" : "Başlat"}
              </button>
              <button type="button" onClick={() => stepTime(-0.1)} disabled={elapsed <= 0 || running} title="0,1 saniye geri git" aria-label="0,1 saniye geri git" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                −0,1 s
              </button>
              <button type="button" onClick={() => stepTime(0.1)} disabled={elapsed >= experiment.duration || running} title="0,1 saniye ileri git" aria-label="0,1 saniye ileri git" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                +0,1 s
              </button>
              <button type="button" onClick={reset} title="Deneyi ve parametreleri varsayılan değerlere döndür" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                <RotateCcw className="h-4 w-4" /> Sıfırla
              </button>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <Timer className="h-4 w-4 text-slate-400" />
              <span className="font-black tabular-nums">{number(elapsed, 1)} / {number(experiment.duration, 0)} s</span>
              <select aria-label="Simülasyon hızı" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} className="min-h-9 rounded-lg border border-slate-200 bg-white px-2 font-bold dark:border-slate-700 dark:bg-slate-800">
                <option value={0.5}>0,5×</option><option value={1}>1×</option><option value={2}>2×</option>
              </select>
            </div>
            <input
              aria-label="Deney zamanını ayarla"
              type="range"
              min="0"
              max={experiment.duration}
              step="0.05"
              value={elapsed}
              onChange={(event) => {
                const next = Number(event.target.value);
                elapsedRef.current = next;
                setElapsed(next);
                setRunning(false);
              }}
              className="h-2 w-full cursor-pointer accent-sky-600"
            />
          </div>
        <aside className="grid min-w-0 gap-3 md:grid-cols-2 xl:grid-cols-3">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900 md:col-span-2 xl:col-span-2">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-sky-600" />
              <h4 className="text-sm font-black">Deney düzeneği</h4>
            </div>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">Bir parametreyi değiştir; ölçümler ve 3B sahne anında güncellensin.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {experiment.parameters.map((parameter) => (
                <ParameterField key={parameter.key} parameter={parameter} value={params[parameter.key]} onChange={(value) => updateParameter(parameter.key, value)} />
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-indigo-200 bg-indigo-50/80 p-4 dark:border-indigo-400/20 dark:bg-indigo-950/30">
            <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-100">
              <BookOpen className="h-4 w-4" />
              <h4 className="text-sm font-black">Fizik modeli</h4>
            </div>
            <p className="mt-3 rounded-xl bg-white/80 p-3 text-sm font-black leading-6 text-indigo-950 dark:bg-slate-900/80 dark:text-indigo-100">{result.formula}</p>
            <p className="mt-3 text-xs leading-5 text-indigo-950/80 dark:text-indigo-100/80">{result.note}</p>
            <p className="mt-3 inline-flex rounded-lg bg-white/75 px-2.5 py-1.5 text-[10px] font-black text-indigo-900 dark:bg-slate-900/80 dark:text-indigo-200">{result.status}</p>
          </section>

          <section className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-400/20 dark:bg-amber-950/20">
            <div className="flex items-center gap-2 text-amber-950 dark:text-amber-100">
              <Sparkles className="h-4 w-4" />
              <h4 className="text-sm font-black">Keşif görevi</h4>
            </div>
            <p className="mt-2 text-xs leading-5 text-amber-950/85 dark:text-amber-100/80">{result.mission}</p>
            <button type="button" onClick={checkMission} className="mt-3 inline-flex min-h-10 items-center gap-2 rounded-xl bg-amber-700 px-3.5 text-xs font-black text-white hover:bg-amber-800">
              <CheckCircle2 className="h-4 w-4" /> Görevi kontrol et
            </button>
            {missionResult !== null && (
              <p className={"mt-3 rounded-xl p-3 text-xs font-bold " + (missionResult ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200" : "bg-white/80 text-amber-950 dark:bg-slate-900/80 dark:text-amber-100")}>
                {missionResult ? "Başardın! Deney koşulu sağlandı." : "Henüz değil. Parametreleri değiştirip yeniden dene."}
              </p>
            )}
          </section>

          <div className="rounded-2xl border border-slate-200 p-3 text-[10px] leading-5 text-muted-foreground dark:border-slate-700 md:col-span-2 xl:col-span-3">
            <span className="inline-flex items-center gap-1.5 font-black"><Atom className="h-3.5 w-3.5" /> Bilimsel dürüstlük notu</span>
            <p className="mt-1">Sahne, deneyin fizik modelini 3B olarak temsil eder. Ölçüm sonuçları sahnedeki dekoratif hareketlerden değil, ayrı hesaplanan fizik denklemlerinden üretilir. Her deneyde belirtilen ideal varsayımlar geçerlidir.</p>
          </div>
        </aside>
          <Metrics result={result} />
          <Graph result={result} />
        </div>


      </div>
      )}
      </div>

      <div className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-lg font-black">Deney kataloğu</h3>
            <p className="mt-1 text-xs text-muted-foreground">25 deneyin tamamı aynı katalogda. Bir deney seçerek laboratuvarı aç.</p>
          </div>
          <label className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Deney ara…"
              className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-sky-500 dark:border-slate-700 dark:bg-slate-900"
            />
          </label>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {GROUPS.map((group) => (
            <button
              key={group}
              type="button"
              onClick={() => setActiveGroup(group)}
              className={"min-h-9 shrink-0 rounded-full border px-3 text-xs font-bold transition " + (activeGroup === group ? "border-sky-700 bg-sky-700 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300")}
            >{group}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
          {filteredExperiments.map((item, index) => {
            const Icon = ICON_BY_GROUP[item.group] ?? Atom;
            const selected = item.id === activeSelection;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseExperiment(item.id)}
                aria-pressed={selected}
                className={"min-h-[118px] rounded-2xl border p-3 text-left transition " + (selected ? "border-sky-500 bg-sky-50 shadow-md ring-2 ring-sky-500/15 dark:border-sky-400 dark:bg-sky-950/40" : "border-slate-200 bg-white hover:border-sky-300 hover:shadow-sm dark:border-slate-700 dark:bg-slate-900")}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className={"flex h-8 w-8 items-center justify-center rounded-xl " + (selected ? "bg-sky-700 text-white" : "bg-slate-100 text-sky-700 dark:bg-slate-800 dark:text-sky-300")}><Icon className="h-4 w-4" /></span>
                  <span className="text-[9px] font-black tabular-nums text-slate-400">{String(index + 1).padStart(2, "0")}</span>
                </span>
                <span className="mt-2 block text-xs font-black leading-4">{item.title}</span>
                <span className="mt-1 block text-[10px] leading-4 text-slate-500 dark:text-slate-400">{item.subtitle}</span>
              </button>
            );
          })}
        </div>
        {filteredExperiments.length === 0 && <p className="rounded-xl border border-dashed p-5 text-center text-sm text-muted-foreground">Bu filtrede deney bulunamadı.</p>}
      </div>

    </section>
  );
}

export default AdvancedPhysicsLab;
