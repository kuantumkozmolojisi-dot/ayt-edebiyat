"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowLeftRight,
  Atom,
  BookOpen,
  CircleDot,
  Gauge,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Weight,
  Waves,
  Wind,
  Zap
} from "lucide-react";
import {
  buildProjectileTrajectory,
  buildSpringTrajectory,
  circularState,
  clamp,
  forceState,
  motionState,
  waveState,
  inclinedPlaneState,
  buildPendulumTrajectory,
  buildCollisionSimulation,
  buildLongitudinalSpringWave,
  buildRollingInclineSimulation
} from "@/lib/physics-simulation-engine.mjs";
import { valuesToSvgPoints, serializeSvgPoints } from "@/lib/physics-chart-svg.mjs";
import type { KeyboardEvent, PointerEvent } from "react";
import type {
  CircularConfig,
  ForceConfig,
  MotionConfig,
  ProjectileConfig,
  SpringConfig,
  WaveConfig,
  InclinedPlaneConfig,
  PendulumConfig,
  CollisionConfig,
  LongitudinalSpringWaveConfig,
  RollingBodyKind,
  RollingInclineConfig
} from "@/lib/physics-simulation-engine.mjs";

export type SimulationMode = "motion" | "force" | "projectile" | "circular" | "spring" | "wave" | "incline" | "pendulum" | "collision" | "rolling";
type Setter<T> = (value: T) => void;
const LegacyPhysics3DScene = dynamic(() => import("./physics-legacy-3d-scene"), {
  ssr: false,
  loading: () => <div className="flex min-h-[330px] items-center justify-center rounded-2xl bg-sky-50 text-xs font-bold text-sky-800 dark:bg-slate-900 dark:text-sky-200">3B deney düzeneği hazırlanıyor…</div>
});


const GRAVITY_PRESETS = [
  { label: "Dünya", value: 9.81 },
  { label: "Ay", value: 1.62 },
  { label: "Mars", value: 3.71 }
];

function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) return "—";
  return value.toLocaleString("tr-TR", { maximumFractionDigits: digits });
}

function signed(value: number, unit: string) {
  const prefix = value > 0 ? "+" : "";
  return prefix + formatNumber(value) + " " + unit;
}

function sampleValues(duration: number, calculate: (time: number) => number, count = 64) {
  return Array.from({ length: count }, (_, index) => calculate((index / (count - 1)) * duration));
}

function mapRange(value: number, min: number, max: number, outMin: number, outMax: number) {
  const span = max - min;
  if (Math.abs(span) < 1e-9) return (outMin + outMax) / 2;
  return outMin + ((value - min) / span) * (outMax - outMin);
}

function pointsForValues(values: number[]) {
  return valuesToSvgPoints(values);
}

function SliderControl({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
  hint,
  disabled = false
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <label className={"block rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900 " + (disabled ? "opacity-50" : "")}>
      <span className="flex items-start justify-between gap-3 text-xs font-bold text-slate-700 dark:text-slate-200">
        <span className="min-w-0">{label}</span>
        <output className="shrink-0 rounded-lg bg-sky-50 px-2.5 py-1 font-black tabular-nums text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">
          {formatNumber(value)} {unit}
        </output>
      </span>
      <input
        className="mt-3 h-2 w-full cursor-pointer accent-sky-600 disabled:cursor-not-allowed"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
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

function MetricCard({
  label,
  value,
  unit,
  tone = "sky"
}: {
  label: string;
  value: string;
  unit: string;
  tone?: "sky" | "violet" | "amber" | "emerald";
}) {
  const tones = {
    sky: "border-sky-100 bg-sky-50 text-sky-950 dark:border-sky-400/10 dark:bg-sky-400/10 dark:text-sky-100",
    violet: "border-violet-100 bg-violet-50 text-violet-950 dark:border-violet-400/10 dark:bg-violet-400/10 dark:text-violet-100",
    amber: "border-amber-100 bg-amber-50 text-amber-950 dark:border-amber-400/10 dark:bg-amber-400/10 dark:text-amber-100",
    emerald: "border-emerald-100 bg-emerald-50 text-emerald-950 dark:border-emerald-400/10 dark:bg-emerald-400/10 dark:text-emerald-100"
  };
  return (
    <div className={"min-w-0 rounded-2xl border p-3 " + tones[tone]}>
      <p className="text-[10px] font-bold opacity-70">{label}</p>
      <p className="mt-1 break-words text-xl font-black tabular-nums">{value}</p>
      <p className="text-[10px] font-semibold opacity-65">{unit}</p>
    </div>
  );
}

function ChartCard({
  title,
  subtitle,
  values,
  elapsed,
  duration,
  unit,
  lineColor = "#0284c7",
  onSeek
}: {
  title: string;
  subtitle: string;
  values: number[];
  elapsed: number;
  duration: number;
  unit: string;
  lineColor?: string;
  onSeek: (time: number) => void;
}) {
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const currentIndex = clamp((elapsed / Math.max(duration, 1e-9)) * (values.length - 1), 0, values.length - 1);
  const leftIndex = Math.floor(currentIndex);
  const rightIndex = Math.min(leftIndex + 1, values.length - 1);
  const fraction = currentIndex - leftIndex;
  const currentValue = values[leftIndex] + (values[rightIndex] - values[leftIndex]) * fraction;
  const spread = maximum - minimum;
  const cursorX = 20 + (clamp(elapsed, 0, duration) / Math.max(duration, 1e-9)) * 300;
  const cursorY = Math.abs(spread) < 1e-12 ? 54 : 88 - ((currentValue - minimum) / spread) * 68;

  function seekFromPointer(event: PointerEvent<SVGSVGElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    if (bounds.width <= 0) return;
    const viewX = ((event.clientX - bounds.left) / bounds.width) * 340;
    onSeek(((viewX - 20) / 300) * duration);
  }

  function handleGraphKeyDown(event: KeyboardEvent<SVGSVGElement>) {
    const increment = Math.max(duration / 100, 0.1);
    if (event.key === "ArrowLeft") onSeek(elapsed - increment);
    else if (event.key === "ArrowRight") onSeek(elapsed + increment);
    else if (event.key === "Home") onSeek(0);
    else if (event.key === "End") onSeek(duration);
    else return;
    event.preventDefault();
  }

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-950">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-xs font-extrabold">{title}</h3>
          <p className="mt-1 text-[10px] leading-4 text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <span className="shrink-0 rounded-full bg-sky-50 px-2 py-1 text-[9px] font-bold text-sky-800 dark:bg-sky-400/10 dark:text-sky-200">Grafiğe dokun · zamanı seç</span>
      </div>
      <svg
        viewBox="0 0 340 116"
        role="slider"
        tabIndex={0}
        aria-label={title + " grafiği; zamanı seçmek için dokun veya ok tuşlarını kullan"}
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={clamp(elapsed, 0, duration)}
        aria-valuetext={formatNumber(elapsed, 2) + " saniye"}
        onKeyDown={handleGraphKeyDown}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          seekFromPointer(event);
        }}
        onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) seekFromPointer(event);
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        className="mt-2 h-28 w-full cursor-crosshair touch-pan-y rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        {[20, 54, 88].map((y) => <line key={y} x1="20" x2="320" y1={y} y2={y} stroke="currentColor" opacity=".12" strokeDasharray="4 5" />)}
        <line x1="20" x2="20" y1="15" y2="88" stroke="currentColor" opacity=".35" />
        <line x1="20" x2="320" y1="88" y2="88" stroke="currentColor" opacity=".35" />
        <polyline points={pointsForValues(values)} fill="none" stroke={lineColor} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1={cursorX} x2={cursorX} y1="13" y2="88" stroke="#f97316" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx={cursorX} cy={cursorY} r="4.5" fill="#f97316" stroke="white" strokeWidth="2" />
        <text x="20" y="105" fontSize="9" fill="currentColor" opacity=".55">0 s</text>
        <text x="320" y="105" fontSize="9" textAnchor="end" fill="currentColor" opacity=".55">{formatNumber(duration)} s</text>
      </svg>
      <div className="flex items-center justify-between gap-2 text-[10px] text-slate-500 dark:text-slate-400">
        <span>Aralık: {formatNumber(minimum)} – {formatNumber(maximum)} {unit}</span>
        <strong className="text-slate-800 dark:text-slate-100">Anlık: {formatNumber(currentValue)} {unit}</strong>
      </div>
    </div>
  );
}

function ArrowLine({
  x1,
  y1,
  x2,
  y2,
  color,
  width = 4
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const headLength = 10;
  const spread = Math.PI / 6;
  const leftX = x2 - headLength * Math.cos(angle - spread);
  const leftY = y2 - headLength * Math.sin(angle - spread);
  const rightX = x2 - headLength * Math.cos(angle + spread);
  const rightY = y2 - headLength * Math.sin(angle + spread);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path
        d={"M " + leftX + " " + leftY + " L " + x2 + " " + y2 + " L " + rightX + " " + rightY}
        fill="none"
        stroke={color}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

function ExperimentScene({
  mode,
  elapsed,
  duration,
  motionConfig,
  forceConfig,
  projectile,
  circularConfig,
  spring,
  springConfig,
  waveConfig,
  waveKind,
  longitudinalWave,
  inclineConfig,
  pendulum,
  pendulumConfig,
  collision,
  rollingConfig,
  rolling
}: {
  mode: SimulationMode;
  elapsed: number;
  duration: number;
  motionConfig: MotionConfig;
  forceConfig: ForceConfig;
  projectile: ReturnType<typeof buildProjectileTrajectory>;
  circularConfig: CircularConfig;
  spring: ReturnType<typeof buildSpringTrajectory>;
  springConfig: SpringConfig;
  waveConfig: WaveConfig;
  waveKind: "spring" | "string";
  longitudinalWave: ReturnType<typeof buildLongitudinalSpringWave>;
  inclineConfig: InclinedPlaneConfig;
  pendulum: ReturnType<typeof buildPendulumTrajectory>;
  pendulumConfig: PendulumConfig;
  collision: ReturnType<typeof buildCollisionSimulation>;
  rollingConfig: RollingInclineConfig;
  rolling: ReturnType<typeof buildRollingInclineSimulation>;
}) {
  if (mode === "motion") {
    const current = motionState(motionConfig, elapsed);
    const positions = sampleValues(duration, (time) => motionState(motionConfig, time).position);
    const min = Math.min(...positions);
    const max = Math.max(...positions);
    const carX = mapRange(current.position, min, max, 110, 690);
    const direction = Math.sign(current.velocity || motionConfig.initialVelocity || motionConfig.acceleration || 1);
    const arrowEnd = clamp(carX + direction * Math.min(90, Math.max(18, Math.abs(current.velocity) * 8)), 48, 752);
    return (
      <svg viewBox="0 0 800 250" role="img" aria-label="Sabit ivmeli doğrusal hareket: araba, hız ve ivme yönleri" className="h-56 w-full sm:h-64">
        <defs>
          <linearGradient id="motionCarV2" x1="0" x2="1">
            <stop offset="0" stopColor="#0284c7" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        {[110, 226, 342, 458, 574, 690].map((x) => <line key={x} x1={x} x2={x} y1="35" y2="190" stroke="#94a3b8" opacity=".2" strokeDasharray="4 7" />)}
        <line x1="42" x2="758" y1="181" y2="181" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        <line x1="42" x2="758" y1="190" y2="190" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="13 12" />
        <text x="45" y="216" fontSize="12" fill="#64748b">−x</text>
        <text x="755" y="216" fontSize="12" textAnchor="end" fill="#64748b">+x</text>
        <g transform={"translate(" + carX + ",0)"}>
          <rect x="-35" y="125" width="70" height="43" rx="10" fill="url(#motionCarV2)" />
          <path d="M-20 125 L-9 105 H17 L27 125" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" />
          <circle cx="-19" cy="172" r="10" fill="#1e293b" /><circle cx="20" cy="172" r="10" fill="#1e293b" />
          <circle cx="-19" cy="172" r="4" fill="#cbd5e1" /><circle cx="20" cy="172" r="4" fill="#cbd5e1" />
        </g>
        {Math.abs(current.velocity) > 0.05 && <ArrowLine x1={carX} y1={94} x2={arrowEnd} y2={94} color="#16a34a" width={5} />}
        {Math.abs(motionConfig.acceleration) > 0.05 && <ArrowLine x1={carX} y1={62} x2={clamp(carX + Math.sign(motionConfig.acceleration) * 48, 48, 752)} y2={62} color="#f97316" width={4} />}
        <text x="48" y="82" fontSize="11" fill="#15803d">Hız v</text>
        <text x="48" y="49" fontSize="11" fill="#c2410c">İvme a</text>
        <rect x="530" y="18" width="222" height="48" rx="12" fill="#e0f2fe" opacity=".92" />
        <text x="545" y="38" fontSize="11" fontWeight="700" fill="#075985">Konum: {formatNumber(current.position)} m</text>
        <text x="545" y="54" fontSize="10" fill="#075985">Hız: {signed(current.velocity, "m/s")}</text>
        <text x="400" y="239" textAnchor="middle" fontSize="11" fill="#64748b">Cismin yönü, hızın işaretiyle belirlenir · İvme hızın değişimini gösterir</text>
      </svg>
    );
  }

  if (mode === "force") {
    const values = sampleValues(duration, (time) => forceState(forceConfig, time, 0.02).position);
    const current = forceState(forceConfig, elapsed, 0.01);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const blockX = mapRange(current.position, min, max, 90, 710);
    const appliedLength = Math.min(155, Math.abs(forceConfig.appliedForce) * 1.5);
    const frictionLength = Math.min(130, Math.abs(current.friction) * 1.5);
    const appliedDirection = Math.sign(forceConfig.appliedForce);
    const frictionDirection = Math.sign(current.friction);
    return (
      <svg viewBox="0 0 800 280" role="img" aria-label="Statik ve kinetik sürtünmeli yatay düzlemde cisim ve kuvvet vektörleri" className="h-60 w-full sm:h-64">
        <defs>
          <linearGradient id="forceBlockV2" x1="0" x2="1">
            <stop offset="0" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {[90, 214, 338, 462, 586, 710].map((x) => <line key={x} x1={x} x2={x} y1="22" y2="232" stroke="#94a3b8" opacity=".18" strokeDasharray="4 7" />)}
        <line x1="38" x2="762" y1="218" y2="218" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
        <path d="M40 226 H760" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="12 10" />
        <g transform={"translate(" + blockX + ",0)"}>
          <rect x="-35" y="164" width="70" height="50" rx="9" fill="url(#forceBlockV2)" />
          <text x="0" y="195" textAnchor="middle" fontSize="18" fontWeight="800" fill="white">{formatNumber(forceConfig.mass, 1)} kg</text>
          {appliedDirection !== 0 && <ArrowLine x1={0} y1={145} x2={appliedDirection * appliedLength} y2={145} color="#16a34a" width={5} />}
          {frictionDirection !== 0 && <ArrowLine x1={0} y1={117} x2={frictionDirection * frictionLength} y2={117} color="#ea580c" width={4} />}
          <ArrowLine x1={0} y1={163} x2={0} y2={112} color="#0ea5e9" width={4} />
          <ArrowLine x1={0} y1={215} x2={0} y2={260} color="#64748b" width={4} />
        </g>
        <text x="42" y="34" fontSize="11" fontWeight="700" fill="#15803d">Uygulanan kuvvet F</text>
        <text x="42" y="53" fontSize="11" fontWeight="700" fill="#c2410c">Sürtünme kuvveti Fs</text>
        <text x="400" y="270" textAnchor="middle" fontSize="11" fill="#64748b">Yukarı: normal kuvvet · Aşağı: ağırlık · Yatay: uygulanan kuvvet ve sürtünme</text>
        <rect x="530" y="20" width="220" height="48" rx="12" fill={current.frictionMode === "static" ? "#dcfce7" : "#ffedd5"} />
        <text x="545" y="40" fontSize="11" fontWeight="800" fill={current.frictionMode === "static" ? "#166534" : "#9a3412"}>
          {current.frictionMode === "static" ? "Statik sürtünme · Cisim tutunuyor" : "Kinetik sürtünme · Cisim kayıyor"}
        </text>
        <text x="545" y="56" fontSize="10" fill="#475569">Net kuvvet: {formatNumber(current.netForce)} N</text>
      </svg>
    );
  }

  if (mode === "projectile") {
    const points = projectile.sample(100);
    const maxX = Math.max(projectile.range, 0.1);
    const maxY = Math.max(projectile.maxHeight, 0.1);
    const toX = (x: number) => 35 + (x / maxX) * 680;
    const toY = (y: number) => 258 - (y / maxY) * 210;
    const current = projectile.stateAt(elapsed);
    const path = serializeSvgPoints(points.map((point) => ({ x: toX(point.x), y: toY(point.y) })));
    const ballX = toX(current.x);
    const ballY = toY(current.y);
    const velocityScale = 2.2;
    return (
      <svg viewBox="0 0 760 300" role="img" aria-label="Hava direnci seçeneğiyle açılı atış yörüngesi" className="h-64 w-full sm:h-72">
        {[35, 205, 375, 545, 715].map((x) => <line key={x} x1={x} x2={x} y1="30" y2="260" stroke="#94a3b8" opacity=".18" strokeDasharray="4 7" />)}
        {[48, 100, 152, 204, 258].map((y) => <line key={y} x1="35" x2="715" y1={y} y2={y} stroke="#94a3b8" opacity=".16" strokeDasharray="4 7" />)}
        <line x1="25" x2="735" y1="258" y2="258" stroke="#64748b" strokeWidth="3" />
        <polyline points={path} fill="none" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="35" cy={toY(Math.max(0, projectile.points[0].y))} r="5" fill="#64748b" />
        <circle cx={toX(projectile.range)} cy="258" r="5" fill="#16a34a" />
        <circle cx={ballX} cy={ballY} r="10" fill="#f97316" stroke="white" strokeWidth="3" />
        <ArrowLine x1={ballX} y1={ballY} x2={clamp(ballX + current.vx * velocityScale, 35, 730)} y2={clamp(ballY - current.vy * velocityScale, 25, 258)} color="#16a34a" width={3} />
        <text x="35" y="282" fontSize="10" fill="#64748b">Atış noktası · g = {formatNumber(forceConfig.gravity, 2)} m/s²</text>
        <text x="715" y="282" fontSize="10" textAnchor="end" fill="#64748b">Menzil: {formatNumber(projectile.range)} m</text>
      </svg>
    );
  }

  if (mode === "spring") {
    const current = spring.stateAt(elapsed);
    const wallX = 92;
    const centerY = 148;
    const massX = clamp(430 + current.displacement * 105, 315, 545);
    const springStart = wallX + 38;
    const springEnd = massX - 37;
    const coilCount = 13;
    const springPath = Array.from({ length: coilCount * 2 + 1 }, (_, index) => {
      const x = springStart + ((springEnd - springStart) * index) / (coilCount * 2);
      const y = index === 0 || index === coilCount * 2
        ? centerY
        : centerY + (index % 2 === 0 ? -17 : 17);
      return (index === 0 ? "M " : " L ") + x + " " + y;
    }).join("");
    const forceLength = Math.min(105, Math.abs(current.springForce) * 5);
    const forceEnd = massX + Math.sign(current.springForce) * forceLength;
    return (
      <svg viewBox="0 0 800 290" role="img" aria-label="Yay-kütle sistemi; kütle denge konumu çevresinde titreşir" className="h-64 w-full sm:h-72">
        <defs>
          <linearGradient id="springMassV3" x1="0" x2="1">
            <stop offset="0" stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <rect x={wallX - 12} y="60" width="14" height="178" rx="5" fill="#64748b" />
        {Array.from({ length: 10 }, (_, index) => <line key={index} x1={wallX - 12} y1={68 + index * 17} x2={wallX - 27} y2={82 + index * 17} stroke="#94a3b8" strokeWidth="2" />)}
        <line x1="70" x2="735" y1="205" y2="205" stroke="#64748b" strokeWidth="3" strokeLinecap="round" />
        <line x1="430" x2="430" y1="55" y2="212" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5 6" opacity=".65" />
        <text x="430" y="42" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">Denge konumu</text>
        <path d={springPath} fill="none" stroke="#0ea5e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <rect x={massX - 36} y="112" width="72" height="72" rx="15" fill="url(#springMassV3)" stroke="white" strokeWidth="3" />
        <text x={massX} y="154" textAnchor="middle" fontSize="17" fontWeight="900" fill="white">{formatNumber(springConfig.mass, 1)} kg</text>
        {Math.abs(current.springForce) > 0.03 && <ArrowLine x1={massX} y1={94} x2={forceEnd} y2={94} color="#f97316" width={5} />}
        <text x="72" y="260" fontSize="11" fill="#64748b">Sabit duvar</text>
        <text x="430" y="260" textAnchor="middle" fontSize="11" fill="#64748b">Turuncu ok: geri çağırıcı yay kuvveti</text>
        <rect x="570" y="20" width="185" height="58" rx="12" fill="#e0f2fe" />
        <text x="584" y="43" fontSize="11" fontWeight="800" fill="#075985">x = {signed(current.displacement, "m")}</text>
        <text x="584" y="62" fontSize="10" fill="#075985">v = {signed(current.velocity, "m/s")}</text>
        <text x="400" y="285" textAnchor="middle" fontSize="10" fill="#64748b">Sönüm arttıkça titreşim genliği daha hızlı küçülür.</text>
      </svg>
    );
  }

  if (mode === "wave" && waveKind === "spring") {
    const displacements = longitudinalWave.stateAt(elapsed).displacements;
    const count = displacements.length;
    const left = 58;
    const right = 742;
    const scale = 145;
    const coilX = displacements.map((displacement, index) =>
      left + (index / (count - 1)) * (right - left) + displacement * scale
    );
    const springPath = Array.from({ length: (count - 1) * 4 + 1 }, (_, index) => {
      const segment = Math.min(Math.floor(index / 4), count - 2);
      const local = (index % 4) / 4;
      const x = coilX[segment] + (coilX[segment + 1] - coilX[segment]) * local;
      const y = [145, 130, 160, 130][index % 4];
      return (index === 0 ? "M " : " L ") + x + " " + y;
    }).join("");
    const centerIndex = Math.floor(count / 2);
    const centerX = coilX[centerIndex];
    const centerY = 145;
    const energy = longitudinalWave.stateAt(elapsed);
    return (
      <svg viewBox="0 0 800 300" role="img" aria-label="Helezon yay üzerinde boyuna darbe; yay halkaları yatay sıkışıp gevşeyerek titreşir" className="h-64 w-full sm:h-72">
        <defs>
          <linearGradient id="longitudinalSpringV4" x1="0" x2="1">
            <stop offset="0" stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <line x1="48" x2="752" y1="145" y2="145" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 7" />
        {[58, 229, 400, 571, 742].map((x) => <line key={x} x1={x} x2={x} y1="72" y2="220" stroke="#94a3b8" opacity=".15" strokeDasharray="4 7" />)}
        <path d={springPath} fill="none" stroke="url(#longitudinalSpringV4)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {coilX.map((x, index) => <circle key={index} cx={x} cy="145" r="3.2" fill="#7c3aed" stroke="white" strokeWidth="1.1" />)}
        <line x1="400" x2={centerX} y1="145" y2="145" stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={centerX} cy={centerY} r="7" fill="#f97316" stroke="white" strokeWidth="2.5" />
        <ArrowLine x1={370} y1={48} x2={280} y2={48} color="#16a34a" width={4} />
        <ArrowLine x1={430} y1={48} x2={520} y2={48} color="#16a34a" width={4} />
        <text x="400" y="28" textAnchor="middle" fontSize="11" fontWeight="800" fill="#15803d">Boyuna darbe iki yöne yayılır</text>
        <rect x="70" y="205" width="260" height="54" rx="12" fill="#e0f2fe" />
        <text x="86" y="227" fontSize="11" fontWeight="800" fill="#075985">Yayılma hızı ≈ {formatNumber(longitudinalWave.waveSpeed)} m/s</text>
        <text x="86" y="246" fontSize="10" fill="#075985">Kütle/yay zinciri · {count} halka</text>
        <rect x="470" y="205" width="260" height="54" rx="12" fill="#ede9fe" />
        <text x="486" y="227" fontSize="11" fontWeight="800" fill="#5b21b6">Mekanik enerji: {formatNumber(energy.mechanicalEnergy)} J</text>
        <text x="486" y="246" fontSize="10" fill="#5b21b6">Sınır uçları sabit; darbe uçlardan yansır</text>
        <text x="400" y="286" textAnchor="middle" fontSize="10" fill="#64748b">Halkalar yatay sıkışıp gevşer · Darbe sabit uçlardan yansır</text>
      </svg>
    );
  }

  if (mode === "wave") {
    const profile = Array.from({ length: 145 }, (_, index) => {
      const position = (12 * index) / 144;
      const point = waveState(waveConfig, elapsed, position);
      const x = 48 + (position / 12) * 704;
      const y = 145 - point.displacement * 78;
      return (index === 0 ? "M " : " L ") + x + " " + y;
    }).join("");
    const selected = waveState(waveConfig, elapsed, 6);
    const selectedX = 48 + (6 / 12) * 704;
    const selectedY = 145 - selected.displacement * 78;
    return (
      <svg viewBox="0 0 800 290" role="img" aria-label="Gerilmiş ipte ilerleyen enine dalga; ip noktaları dikey titreşir" className="h-64 w-full sm:h-72">
        <defs>
          <linearGradient id="waveLineV3" x1="0" x2="1">
            <stop offset="0" stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <line x1="48" x2="752" y1="145" y2="145" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 7" />
        {[48, 224, 400, 576, 752].map((x) => <line key={x} x1={x} x2={x} y1="35" y2="254" stroke="#94a3b8" opacity=".16" strokeDasharray="4 7" />)}
        <path d={profile} fill="none" stroke="url(#waveLineV3)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 13 }, (_, index) => {
          const position = (12 * index) / 12;
          const point = waveState(waveConfig, elapsed, position);
          return <circle key={index} cx={48 + (position / 12) * 704} cy={145 - point.displacement * 78} r="4.5" fill="#7c3aed" stroke="white" strokeWidth="1.5" />;
        })}
        <line x1={selectedX} x2={selectedX} y1="145" y2={selectedY} stroke="#f97316" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx={selectedX} cy={selectedY} r="9" fill="#f97316" stroke="white" strokeWidth="3" />
        <ArrowLine x1={650} y1={38} x2={735} y2={38} color="#16a34a" width={5} />
        <text x="650" y="24" fontSize="11" fontWeight="700" fill="#15803d">Yayılma yönü (+x)</text>
        <text x="48" y="273" fontSize="10" fill="#64748b">0 m</text>
        <text x="752" y="273" textAnchor="end" fontSize="10" fill="#64748b">12 m</text>
        <text x={selectedX + 12} y={Math.max(20, selectedY - 14)} fontSize="10" fontWeight="700" fill="#c2410c">Seçili ip noktası</text>
        <text x="400" y="288" textAnchor="middle" fontSize="10" fill="#64748b">İp noktaları yukarı–aşağı titreşir; dalga profili sağa ilerler.</text>
      </svg>
    );
  }

  if (mode === "incline") {
    const current = inclinedPlaneState(inclineConfig, elapsed, 0.005);
    const positions = sampleValues(duration, (time) => inclinedPlaneState(inclineConfig, time, 0.01).position, 48);
    const minPosition = Math.min(...positions);
    const maxPosition = Math.max(...positions);
    const progress = mapRange(current.position, minPosition, maxPosition, 0.14, 0.86);
    const angle = inclineConfig.angleDegrees * Math.PI / 180;
    const startX = 125;
    const startY = 45;
    const trackLength = 300;
    const endX = startX + trackLength * Math.cos(angle);
    const endY = startY + trackLength * Math.sin(angle);
    const blockX = startX + trackLength * progress * Math.cos(angle);
    const blockY = startY + trackLength * progress * Math.sin(angle);
    const frictionSign = Math.sign(current.friction);
    const appliedSign = Math.sign(inclineConfig.appliedForce);
    const vectorScale = 2.2;
    return (
      <svg viewBox="0 0 800 360" role="img" aria-label="Eğik düzlemde statik ve kinetik sürtünme, normal kuvvet ve ağırlık bileşenleri" className="h-72 w-full sm:h-80">
        <defs>
          <linearGradient id="inclineBlockV3" x1="0" x2="1">
            <stop offset="0" stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#7c3aed" />
          </linearGradient>
        </defs>
        <path d={`M ${startX - 55} ${endY + 15} L ${endX + 75} ${endY + 15} L ${endX + 75} ${startY - 20} Z`} fill="#cbd5e1" fillOpacity=".22" />
        <line x1={startX - 20} y1={startY - 20} x2={startX - 20} y2={endY + 16} stroke="#64748b" strokeWidth="3" />
        <line x1={startX - 24} y1={endY + 16} x2={endX + 75} y2={endY + 16} stroke="#64748b" strokeWidth="3" />
        <line x1={startX} y1={startY} x2={endX} y2={endY} stroke="#0ea5e9" strokeWidth="9" strokeLinecap="round" />
        <line x1={startX} y1={startY} x2={endX} y2={startY} stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d={`M ${startX + 48} ${startY} A 48 48 0 0 1 ${startX + 48 * Math.cos(angle)} ${startY + 48 * Math.sin(angle)}`} fill="none" stroke="#0ea5e9" strokeWidth="2.5" />
        <text x={startX + 58} y={startY + 22} fontSize="12" fontWeight="800" fill="#0369a1">θ = {formatNumber(inclineConfig.angleDegrees, 0)}°</text>
        <g transform={`translate(${blockX},${blockY}) rotate(${inclineConfig.angleDegrees})`}>
          <rect x="-32" y="-43" width="64" height="42" rx="9" fill="url(#inclineBlockV3)" stroke="white" strokeWidth="3" />
          <text x="0" y="-18" textAnchor="middle" fontSize="13" fontWeight="900" fill="white">{formatNumber(inclineConfig.mass, 1)} kg</text>
        </g>
        <ArrowLine x1={blockX} y1={blockY - 22} x2={blockX} y2={blockY + 62} color="#64748b" width={4} />
        <text x={blockX + 11} y={blockY + 57} fontSize="11" fontWeight="800" fill="#475569">mg</text>
        <ArrowLine
          x1={blockX} y1={blockY - 16}
          x2={blockX - Math.sin(angle) * 62} y2={blockY - 16 - Math.cos(angle) * 62}
          color="#0284c7" width={4}
        />
        <text x={blockX - Math.sin(angle) * 72 - 16} y={blockY - 16 - Math.cos(angle) * 72} fontSize="11" fontWeight="800" fill="#0369a1">N</text>
        {frictionSign !== 0 && <ArrowLine
          x1={blockX} y1={blockY - 50}
          x2={blockX + frictionSign * Math.cos(angle) * Math.min(90, Math.abs(current.friction) * vectorScale)}
          y2={blockY - 50 + frictionSign * Math.sin(angle) * Math.min(90, Math.abs(current.friction) * vectorScale)}
          color="#ea580c" width={4}
        />}
        {appliedSign !== 0 && <ArrowLine
          x1={blockX} y1={blockY - 70}
          x2={blockX + appliedSign * Math.cos(angle) * Math.min(95, Math.abs(inclineConfig.appliedForce) * vectorScale)}
          y2={blockY - 70 + appliedSign * Math.sin(angle) * Math.min(95, Math.abs(inclineConfig.appliedForce) * vectorScale)}
          color="#16a34a" width={4}
        />}
        <rect x="475" y="28" width="280" height="86" rx="14" fill={current.frictionMode === "static" ? "#dcfce7" : "#ffedd5"} />
        <text x="494" y="52" fontSize="12" fontWeight="900" fill={current.frictionMode === "static" ? "#166534" : "#9a3412"}>
          {current.frictionMode === "static" ? "Statik sürtünme · Blok dengede" : "Kinetik sürtünme · Blok kayıyor"}
        </text>
        <text x="494" y="73" fontSize="11" fill="#334155">N = {formatNumber(current.normalForce)} N</text>
        <text x="494" y="92" fontSize="11" fill="#334155">Fs = {formatNumber(current.friction)} N · a = {formatNumber(current.acceleration)} m/s²</text>
        <text x="400" y="342" textAnchor="middle" fontSize="11" fill="#64748b">Pozitif eksen eğim boyunca aşağıdır · Turuncu: sürtünme · Yeşil: dış kuvvet</text>
        <text x="115" y={endY + 39} fontSize="10" fill="#64748b">Yüzey kesiti</text>
      </svg>
    );
  }

  if (mode === "pendulum") {
    const current = pendulum.stateAt(elapsed);
    const pivotX = 400;
    const pivotY = 42;
    const lengthPx = mapRange(pendulumConfig.length, 0.4, 3.5, 85, 175);
    const bobX = pivotX + lengthPx * Math.sin(current.angle);
    const bobY = pivotY + lengthPx * Math.cos(current.angle);
    const tangentVelocityX = lengthPx * current.angularVelocity * Math.cos(current.angle);
    const tangentVelocityY = -lengthPx * current.angularVelocity * Math.sin(current.angle);
    const velocityScale = 2.5;
    const arc = Array.from({ length: 45 }, (_, index) => {
      const theta = (-1.15 + (2.3 * index) / 44);
      const x = pivotX + lengthPx * Math.sin(theta);
      const y = pivotY + lengthPx * Math.cos(theta);
      return (index === 0 ? "M " : " L ") + x + " " + y;
    }).join("");
    return (
      <svg viewBox="0 0 800 310" role="img" aria-label="Doğrusal olmayan sarkaç hareketi ve teğetsel hız vektörü" className="h-72 w-full sm:h-80">
        <defs>
          <linearGradient id="pendulumBobV3" x1="0" x2="1">
            <stop offset="0" stopColor="#f59e0b" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
        </defs>
        <path d={arc} fill="none" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 7" opacity=".8" />
        <line x1={pivotX} y1="22" x2={pivotX} y2="260" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5 7" />
        <path d="M330 24 H470" stroke="#64748b" strokeWidth="8" strokeLinecap="round" />
        <circle cx={pivotX} cy={pivotY} r="9" fill="#334155" stroke="white" strokeWidth="3" />
        <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#475569" strokeWidth="4" strokeLinecap="round" />
        <circle cx={bobX} cy={bobY} r="25" fill="url(#pendulumBobV3)" stroke="white" strokeWidth="4" />
        <text x={bobX} y={bobY + 5} textAnchor="middle" fontSize="12" fontWeight="900" fill="white">{formatNumber(pendulumConfig.mass, 1)} kg</text>
        <ArrowLine x1={bobX} y1={bobY} x2={bobX + tangentVelocityX * velocityScale} y2={bobY + tangentVelocityY * velocityScale} color="#16a34a" width={5} />
        <text x="52" y="46" fontSize="12" fontWeight="800" fill="#0369a1">θ = {formatNumber(current.angle * 180 / Math.PI)}°</text>
        <text x="52" y="68" fontSize="11" fill="#475569">ω = {formatNumber(current.angularVelocity)} rad/s</text>
        <rect x="550" y="35" width="205" height="74" rx="13" fill="#fef3c7" />
        <text x="568" y="59" fontSize="11" fontWeight="900" fill="#92400e">T küçük açı = {formatNumber(pendulum.smallAnglePeriod)} s</text>
        <text x="568" y="80" fontSize="11" fill="#92400e">T ölçülen = {formatNumber(pendulum.estimatedPeriod)} s</text>
        <text x="568" y="97" fontSize="10" fill="#92400e">Tam sin(θ) modeli</text>
        <text x="400" y="296" textAnchor="middle" fontSize="11" fill="#64748b">Yeşil ok: teğetsel hız · Kırmızı çizgi: denge doğrultusu · Sönüm enerjiyi azaltır</text>
      </svg>
    );
  }

  if (mode === "collision") {
    const current = collision.stateAt(elapsed);
    const positions = sampleValues(duration, (time) => {
      const point = collision.stateAt(time);
      return Math.min(point.x1, point.x2);
    }, 48).concat(sampleValues(duration, (time) => {
      const point = collision.stateAt(time);
      return Math.max(point.x1, point.x2);
    }, 48));
    const minPosition = Math.min(...positions);
    const maxPosition = Math.max(...positions);
    const x1 = mapRange(current.x1, minPosition, maxPosition, 90, 710);
    const x2 = mapRange(current.x2, minPosition, maxPosition, 90, 710);
    const pixelsPerMeter = 620 / Math.max(maxPosition - minPosition, 1e-6);
    const cartWidth = clamp(collision.cartLength * pixelsPerMeter, 18, 84);
    const arrowLength1 = Math.sign(current.velocity1) * Math.min(100, Math.abs(current.velocity1) * 12);
    const arrowLength2 = Math.sign(current.velocity2) * Math.min(100, Math.abs(current.velocity2) * 12);
    return (
      <svg viewBox="0 0 800 300" role="img" aria-label="Momentum korunumu ve esneklik katsayısına göre hareket eden iki araba" className="h-64 w-full sm:h-72">
        <defs>
          <linearGradient id="collisionCartOneV3" x1="0" x2="1">
            <stop offset="0" stopColor="#0284c7" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="collisionCartTwoV3" x1="0" x2="1">
            <stop offset="0" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#c026d3" />
          </linearGradient>
        </defs>
        <line x1="48" x2="752" y1="224" y2="224" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
        {Array.from({ length: 18 }, (_, index) => <line key={index} x1={58 + index * 40} y1="231" x2={70 + index * 40} y2="242" stroke="#94a3b8" strokeWidth="2" />)}
        <line x1={x1} x2={x2} y1="258" y2="258" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 5" />
        <g transform={`translate(${x1},0)`}>
          <rect x={-cartWidth / 2} y="156" width={cartWidth} height="58" rx="10" fill="url(#collisionCartOneV3)" stroke="white" strokeWidth="3" />
          <circle cx={-cartWidth * 0.27} cy="217" r="8" fill="#1e293b" /><circle cx={cartWidth * 0.27} cy="217" r="8" fill="#1e293b" />
          <text x="0" y="190" textAnchor="middle" fontSize="16" fontWeight="900" fill="white">m₁</text>
          <ArrowLine x1={0} y1={137} x2={arrowLength1} y2={137} color="#16a34a" width={4} />
        </g>
        <g transform={`translate(${x2},0)`}>
          <rect x={-cartWidth / 2} y="156" width={cartWidth} height="58" rx="10" fill="url(#collisionCartTwoV3)" stroke="white" strokeWidth="3" />
          <circle cx={-cartWidth * 0.27} cy="217" r="8" fill="#1e293b" /><circle cx={cartWidth * 0.27} cy="217" r="8" fill="#1e293b" />
          <text x="0" y="190" textAnchor="middle" fontSize="16" fontWeight="900" fill="white">m₂</text>
          <ArrowLine x1={0} y1={118} x2={arrowLength2} y2={118} color="#16a34a" width={4} />
        </g>
        {current.collided && <g>
          <circle cx={(x1 + x2) / 2} cy="145" r="35" fill="#f59e0b" fillOpacity=".17" />
          <path d={`M ${(x1 + x2) / 2 - 15} 125 l12 12 -8 6 20 20`} fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x={(x1 + x2) / 2} y="88" textAnchor="middle" fontSize="12" fontWeight="900" fill="#b45309">ÇARPIŞMA</text>
        </g>}
        <rect x="50" y="22" width="260" height="62" rx="13" fill="#e0f2fe" />
        <text x="68" y="46" fontSize="12" fontWeight="900" fill="#075985">Toplam momentum</text>
        <text x="68" y="67" fontSize="14" fontWeight="900" fill="#075985">{formatNumber(current.momentum)} kg·m/s</text>
        <rect x="490" y="22" width="260" height="62" rx="13" fill="#ede9fe" />
        <text x="508" y="46" fontSize="12" fontWeight="900" fill="#5b21b6">Kinetik enerji</text>
        <text x="508" y="67" fontSize="14" fontWeight="900" fill="#5b21b6">{formatNumber(current.kineticEnergy)} J</text>
        <text x="400" y="288" textAnchor="middle" fontSize="11" fill="#64748b">Temas öncesi ve sonrası hızlar · Dış yatay impuls yok varsayılır</text>
      </svg>
    );
  }

  if (mode === "rolling") {
    const current = rolling.stateAt(elapsed);
    const angle = rollingConfig.angleDegrees * Math.PI / 180;
    const rampPixels = 570;
    const startX = 100;
    const startY = 42;
    const endX = startX + rampPixels * Math.cos(angle);
    const endY = startY + rampPixels * Math.sin(angle);
    const progress = current.distance / rollingConfig.rampLength;
    const contactX = startX + (endX - startX) * progress;
    const contactY = startY + (endY - startY) * progress;
    const bodyRadius = 20;
    const centerX = contactX - bodyRadius * Math.sin(angle);
    const centerY = contactY - bodyRadius * Math.cos(angle);
    const markX = centerX + 16 * Math.cos(current.angularPosition);
    const markY = centerY + 16 * Math.sin(current.angularPosition);
    const speedEndX = centerX + Math.cos(angle) * Math.min(95, 22 + current.speed * 10);
    const speedEndY = centerY + Math.sin(angle) * Math.min(95, 22 + current.speed * 10);
    const frictionEndX = centerX - Math.cos(angle) * Math.min(78, 20 + current.frictionMagnitude * 1.7);
    const frictionEndY = centerY - Math.sin(angle) * Math.min(78, 20 + current.frictionMagnitude * 1.7);
    return (
      <svg viewBox="0 0 800 440" role="img" aria-label="Eğik düzlemde katı küre, silindir veya halkanın dönme ve kayma hareketi" className="h-72 w-full sm:h-80">
        <defs>
          <linearGradient id="rollingBodyV1" x1="0" x2="1">
            <stop offset="0" stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="rollingRampV1" x1="0" x2="1">
            <stop offset="0" stopColor="#cbd5e1" />
            <stop offset="1" stopColor="#94a3b8" />
          </linearGradient>
        </defs>
        <path d={`M ${startX - 16} ${startY + 8} L ${endX + 20} ${endY + 8} L ${endX + 20} ${endY + 30} L ${startX - 16} ${startY + 30} Z`} fill="#e2e8f0" opacity=".7" />
        <line x1={startX} y1={startY} x2={endX} y2={endY} stroke="url(#rollingRampV1)" strokeWidth="9" strokeLinecap="round" />
        <line x1={startX} y1={startY + 15} x2={endX} y2={endY + 15} stroke="#64748b" strokeWidth="2" strokeDasharray="7 8" opacity=".55" />
        <path d={`M ${startX} ${startY + 44} L ${startX + 75} ${startY + 44} L ${startX + 75} ${startY}`} fill="none" stroke="#64748b" strokeWidth="2" />
        <text x={startX + 85} y={startY + 35} fontSize="12" fontWeight="800" fill="#475569">θ = {formatNumber(rollingConfig.angleDegrees)}°</text>
        <circle cx={centerX} cy={centerY} r={bodyRadius} fill={rollingConfig.body === "hoop" ? "none" : "url(#rollingBodyV1)"} stroke={rollingConfig.body === "hoop" ? "#7c3aed" : "white"} strokeWidth={rollingConfig.body === "hoop" ? "6" : "3"} />
        {rollingConfig.body === "hollow-sphere" && <circle cx={centerX} cy={centerY} r="8" fill="none" stroke="#075985" strokeWidth="2" />}
        <line x1={centerX} y1={centerY} x2={markX} y2={markY} stroke={rollingConfig.body === "hoop" ? "#7c3aed" : "#fef3c7"} strokeWidth="3" strokeLinecap="round" />
        <circle cx={centerX} cy={centerY} r="3.5" fill="#0f172a" />
        <ArrowLine x1={centerX} y1={centerY - 30} x2={speedEndX} y2={speedEndY} color="#16a34a" width={4} />
        <ArrowLine x1={centerX} y1={centerY + 30} x2={frictionEndX} y2={frictionEndY} color="#ea580c" width={4} />
        <text x="45" y="350" fontSize="12" fontWeight="800" fill="#15803d">v: eğim boyunca hız</text>
        <text x="45" y="371" fontSize="12" fontWeight="800" fill="#c2410c">Fs: yukarı yönlü sürtünme</text>
        <rect x="500" y="22" width="250" height="82" rx="14" fill={current.rollingWithoutSlipping ? "#dcfce7" : "#ffedd5"} />
        <text x="518" y="47" fontSize="12" fontWeight="900" fill={current.rollingWithoutSlipping ? "#166534" : "#9a3412"}>{current.rollingWithoutSlipping ? "KAYMADAN YUVARLANMA" : "KAYARAK YUVARLANMA"}</text>
        <text x="518" y="69" fontSize="11" fill="#334155">v = {formatNumber(current.speed)} m/s</text>
        <text x="518" y="88" fontSize="11" fill="#334155">ω = {formatNumber(current.angularSpeed)} rad/s</text>
        <rect x="500" y="120" width="250" height="70" rx="14" fill="#ede9fe" />
        <text x="518" y="145" fontSize="11" fontWeight="800" fill="#5b21b6">Dönme eylemsizliği</text>
        <text x="518" y="167" fontSize="13" fontWeight="900" fill="#5b21b6">I = {formatNumber(rolling.beta, 3)} mR²</text>
        <text x="400" y="420" textAnchor="middle" fontSize="11" fill="#64748b">Şematik gösterim · Temas koşulu ve enerji değerleri fizik motorundan hesaplanır.</text>
      </svg>
    );
  }

  const current = circularState(circularConfig, elapsed);
  const centerX = 400;
  const centerY = 145;
  const radiusPx = 108;
  const ballX = centerX + Math.cos(current.angle) * radiusPx;
  const ballY = centerY - Math.sin(current.angle) * radiusPx;
  const tangentScale = 25 / circularConfig.speed;
  const inwardX = centerX - ballX;
  const inwardY = centerY - ballY;
  return (
    <svg viewBox="0 0 800 290" role="img" aria-label="Düzgün çembersel hareket; hız teğet, merkezcil ivme merkeze doğru" className="h-64 w-full sm:h-72">
      <defs>
        <linearGradient id="circleBallV2" x1="0" x2="1">
          <stop offset="0" stopColor="#0ea5e9" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <circle cx={centerX} cy={centerY} r={radiusPx} fill="#e0f2fe" fillOpacity=".26" stroke="#64748b" strokeWidth="3" strokeDasharray="8 7" />
      <line x1={centerX - 160} x2={centerX + 160} y1={centerY} y2={centerY} stroke="#94a3b8" opacity=".18" />
      <line x1={centerX} x2={centerX} y1="10" y2="280" stroke="#94a3b8" opacity=".18" />
      <line x1={centerX} y1={centerY} x2={ballX} y2={ballY} stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 5" />
      <circle cx={centerX} cy={centerY} r="7" fill="#334155" />
      <circle cx={ballX} cy={ballY} r="14" fill="url(#circleBallV2)" stroke="white" strokeWidth="4" />
      <ArrowLine x1={ballX} y1={ballY} x2={ballX + current.vx * tangentScale} y2={ballY - current.vy * tangentScale} color="#16a34a" width={5} />
      <ArrowLine x1={ballX} y1={ballY} x2={ballX + inwardX * 0.46} y2={ballY + inwardY * 0.46} color="#f97316" width={5} />
      <text x={centerX + 18} y={centerY + 18} fontSize="12" fill="#334155">Merkez</text>
      <text x="42" y="42" fontSize="12" fontWeight="700" fill="#15803d">Teğetsel hız v</text>
      <text x="42" y="62" fontSize="12" fontWeight="700" fill="#c2410c">Merkezcil ivme aₘ</text>
      <text x="400" y="276" textAnchor="middle" fontSize="11" fill="#64748b">Hızın yönü sürekli değişir; sürat sabittir ve ivme merkeze doğrudur.</text>
      <rect x="590" y="25" width="170" height="60" rx="12" fill="#ede9fe" />
      <text x="606" y="48" fontSize="11" fontWeight="700" fill="#5b21b6">Yarıçap: {formatNumber(circularConfig.radius)} m</text>
      <text x="606" y="67" fontSize="11" fill="#5b21b6">Açısal hız: {formatNumber(current.angularSpeed)} rad/s</text>
    </svg>
  );
}

function ModelNote({
  formula,
  explanation,
  challenge
}: {
  formula: string;
  explanation: string;
  challenge: string;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-sky-200 bg-sky-50/80 p-4 text-sky-950 dark:border-sky-400/20 dark:bg-sky-400/5 dark:text-sky-100">
      <div className="flex items-center gap-2">
        <BookOpen className="h-4 w-4 shrink-0" />
        <h3 className="text-xs font-black">Fizik modeli</h3>
      </div>
      <p className="rounded-xl border border-sky-200/80 bg-white/75 px-3 py-2 text-sm font-black tracking-wide dark:border-sky-300/10 dark:bg-slate-950/50">{formula}</p>
      <p className="text-xs leading-5">{explanation}</p>
      <div className="border-t border-sky-200 pt-3 dark:border-sky-400/15">
        <p className="text-[10px] font-black uppercase tracking-wider text-sky-700 dark:text-sky-300">Küçük deney önerisi</p>
        <p className="mt-1 text-xs leading-5">{challenge}</p>
      </div>
    </div>
  );
}

export function PhysicsSimulationLab({ initialMode = "motion", embedded = false }: { initialMode?: SimulationMode; embedded?: boolean }) {
  const [mode, setMode] = useState<SimulationMode>(initialMode);
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);

  const [motionInitialPosition, setMotionInitialPosition] = useState(0);
  const [motionInitialVelocity, setMotionInitialVelocity] = useState(4);
  const [motionAcceleration, setMotionAcceleration] = useState(1);

  const [mass, setMass] = useState(5);
  const [appliedForce, setAppliedForce] = useState(36);
  const [staticFriction, setStaticFriction] = useState(0.55);
  const [kineticFriction, setKineticFriction] = useState(0.35);
  const [forceInitialVelocity, setForceInitialVelocity] = useState(0);

  const [launchSpeed, setLaunchSpeed] = useState(20);
  const [launchAngle, setLaunchAngle] = useState(45);
  const [launchHeight, setLaunchHeight] = useState(0);
  const [gravity, setGravity] = useState(9.81);
  const [airResistance, setAirResistance] = useState(false);
  const [projectileMass, setProjectileMass] = useState(0.2);
  const [dragCoefficient, setDragCoefficient] = useState(0.47);
  const [area, setArea] = useState(0.02);
  const [windVelocityX, setWindVelocityX] = useState(0);

  const [circularMass, setCircularMass] = useState(2);
  const [circularSpeed, setCircularSpeed] = useState(5);
  const [circularRadius, setCircularRadius] = useState(3);

  const [springMass, setSpringMass] = useState(1);
  const [springConstant, setSpringConstant] = useState(20);
  const [springDamping, setSpringDamping] = useState(0.8);
  const [springInitialDisplacement, setSpringInitialDisplacement] = useState(0.35);
  const [springInitialVelocity, setSpringInitialVelocity] = useState(0);

  const [waveAmplitude, setWaveAmplitude] = useState(0.08);
  const [waveTension, setWaveTension] = useState(100);
  const [waveLinearDensity, setWaveLinearDensity] = useState(0.25);
  const [waveFrequency, setWaveFrequency] = useState(5);
  const [waveKind, setWaveKind] = useState<"spring" | "string">("spring");
  const [coilMass, setCoilMass] = useState(0.05);
  const [coilSpringConstant, setCoilSpringConstant] = useState(25);
  const [coilDamping, setCoilDamping] = useState(0.02);
  const [coilSpacing, setCoilSpacing] = useState(0.1);
  const [coilPulseVelocity, setCoilPulseVelocity] = useState(0.4);

  const [inclineMass, setInclineMass] = useState(2);
  const [inclineAngle, setInclineAngle] = useState(30);
  const [inclineAppliedForce, setInclineAppliedForce] = useState(0);
  const [inclineStaticFriction, setInclineStaticFriction] = useState(0.45);
  const [inclineKineticFriction, setInclineKineticFriction] = useState(0.3);
  const [inclineInitialVelocity, setInclineInitialVelocity] = useState(0);

  const [pendulumMass, setPendulumMass] = useState(1);
  const [pendulumLength, setPendulumLength] = useState(1.5);
  const [pendulumInitialAngle, setPendulumInitialAngle] = useState(50);
  const [pendulumInitialAngularVelocity, setPendulumInitialAngularVelocity] = useState(0);
  const [pendulumDamping, setPendulumDamping] = useState(0.04);

  const [collisionMass1, setCollisionMass1] = useState(1.5);
  const [collisionMass2, setCollisionMass2] = useState(1);
  const [collisionVelocity1, setCollisionVelocity1] = useState(5);
  const [collisionVelocity2, setCollisionVelocity2] = useState(0);
  const [collisionRestitution, setCollisionRestitution] = useState(0.8);
  const [collisionSeparation, setCollisionSeparation] = useState(4.5);

  const [rollingBody, setRollingBody] = useState<RollingBodyKind>("solid-sphere");
  const [rollingMass, setRollingMass] = useState(1.2);
  const [rollingRadius, setRollingRadius] = useState(0.15);
  const [rollingAngle, setRollingAngle] = useState(20);
  const [rollingRampLength, setRollingRampLength] = useState(6);
  const [rollingStaticFriction, setRollingStaticFriction] = useState(0.5);
  const [rollingKineticFriction, setRollingKineticFriction] = useState(0.3);

  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenNotice, setFullscreenNotice] = useState("");
  const labElementRef = useRef<HTMLElement | null>(null);

  const fixedDuration = 8;
  const motionConfig: MotionConfig = {
    initialPosition: motionInitialPosition,
    initialVelocity: motionInitialVelocity,
    acceleration: motionAcceleration
  };
  const forceConfig: ForceConfig = {
    mass,
    appliedForce,
    staticFrictionCoefficient: staticFriction,
    kineticFrictionCoefficient: kineticFriction,
    gravity,
    initialVelocity: forceInitialVelocity
  };
  const projectileConfig: ProjectileConfig = {
    launchSpeed,
    angleDegrees: launchAngle,
    launchHeight,
    gravity,
    airResistance,
    mass: projectileMass,
    dragCoefficient,
    area,
    airDensity: 1.225,
    windVelocityX
  };
  const circularConfig: CircularConfig = {
    mass: circularMass,
    speed: circularSpeed,
    radius: circularRadius
  };
  const springConfig: SpringConfig = {
    mass: springMass,
    springConstant,
    dampingCoefficient: springDamping,
    initialDisplacement: springInitialDisplacement,
    initialVelocity: springInitialVelocity
  };
  const waveConfig: WaveConfig = {
    amplitude: waveAmplitude,
    tension: waveTension,
    linearDensity: waveLinearDensity,
    frequency: waveFrequency
  };
  const longitudinalWaveConfig: LongitudinalSpringWaveConfig = {
    massPerCoil: coilMass,
    springConstant: coilSpringConstant,
    dampingCoefficient: coilDamping,
    coilSpacing,
    initialPulseVelocity: coilPulseVelocity,
    coilCount: 41
  };
  const inclineConfig: InclinedPlaneConfig = {
    mass: inclineMass,
    angleDegrees: inclineAngle,
    gravity,
    appliedForce: inclineAppliedForce,
    staticFrictionCoefficient: inclineStaticFriction,
    kineticFrictionCoefficient: inclineKineticFriction,
    initialVelocity: inclineInitialVelocity
  };
  const pendulumConfig: PendulumConfig = {
    mass: pendulumMass,
    length: pendulumLength,
    gravity,
    initialAngleDegrees: pendulumInitialAngle,
    initialAngularVelocity: pendulumInitialAngularVelocity,
    dampingCoefficient: pendulumDamping
  };
  const collisionConfig: CollisionConfig = {
    mass1: collisionMass1,
    mass2: collisionMass2,
    initialVelocity1: collisionVelocity1,
    initialVelocity2: collisionVelocity2,
    separation: collisionSeparation,
    restitution: collisionRestitution
  };
  const rollingConfig: RollingInclineConfig = {
    body: rollingBody,
    mass: rollingMass,
    radius: rollingRadius,
    angleDegrees: rollingAngle,
    rampLength: rollingRampLength,
    gravity,
    staticFrictionCoefficient: rollingStaticFriction,
    kineticFrictionCoefficient: rollingKineticFriction
  };

  const spring = useMemo(
    () => buildSpringTrajectory(springConfig, 0.005),
    [springMass, springConstant, springDamping, springInitialDisplacement, springInitialVelocity]
  );
  const longitudinalWave = useMemo(
    () => buildLongitudinalSpringWave(longitudinalWaveConfig, 0.0025),
    [coilMass, coilSpringConstant, coilDamping, coilSpacing, coilPulseVelocity]
  );

  const projectile = useMemo(
    () => buildProjectileTrajectory(projectileConfig, 0.005),
    [launchSpeed, launchAngle, launchHeight, gravity, airResistance, projectileMass, dragCoefficient, area, windVelocityX]
  );
  const pendulum = useMemo(
    () => buildPendulumTrajectory(pendulumConfig, 0.0025),
    [pendulumMass, pendulumLength, gravity, pendulumInitialAngle, pendulumInitialAngularVelocity, pendulumDamping]
  );
  const collision = useMemo(
    () => buildCollisionSimulation(collisionConfig),
    [collisionMass1, collisionMass2, collisionVelocity1, collisionVelocity2, collisionRestitution, collisionSeparation]
  );
  const rolling = useMemo(
    () => buildRollingInclineSimulation(rollingConfig),
    [rollingBody, rollingMass, rollingRadius, rollingAngle, rollingRampLength, gravity, rollingStaticFriction, rollingKineticFriction]
  );
  const circular = circularState(circularConfig, 0);
  const duration = mode === "projectile"
    ? Math.max(projectile.flightTime, 0.1)
    : mode === "circular"
      ? Math.min(Math.max(circular.period * 2, 4), 20)
      : mode === "spring"
        ? spring.duration
        : mode === "pendulum"
          ? pendulum.duration
          : mode === "collision"
          ? collision.duration
          : mode === "rolling"
            ? rolling.duration
            : mode === "wave" && waveKind === "spring"
            ? longitudinalWave.duration
            : fixedDuration;

  const currentMotion = motionState(motionConfig, elapsed);
  const currentForce = forceState(forceConfig, elapsed, 0.01);
  const currentProjectile = projectile.stateAt(elapsed);
  const currentCircular = circularState(circularConfig, elapsed);
  const currentSpring = spring.stateAt(elapsed);
  const currentWave = waveState(waveConfig, elapsed, 6);
  const currentLongitudinalWave = longitudinalWave.stateAt(elapsed);
  const currentIncline = inclinedPlaneState(inclineConfig, elapsed, 0.005);
  const currentPendulum = pendulum.stateAt(elapsed);
  const currentCollision = collision.stateAt(elapsed);
  const currentRolling = rolling.stateAt(elapsed);
  const currentProgress = (clamp(elapsed, 0, duration) / Math.max(duration, 1e-9)) * 100;
  const legacySceneState = {
    position: mode === "motion" ? currentMotion.position
      : mode === "force" ? currentForce.position
      : mode === "incline" ? currentIncline.position
      : mode === "rolling" ? currentRolling.distance : 0,
    velocity: mode === "motion" ? currentMotion.velocity : mode === "force" ? currentForce.velocity : 0,
    x: currentProjectile.x,
    y: currentProjectile.y,
    angle: mode === "circular" ? currentCircular.angle : mode === "pendulum" ? currentPendulum.angle : 0,
    displacement: currentSpring.displacement,
    angularPosition: currentRolling.angularPosition,
    x1: currentCollision.x1,
    x2: currentCollision.x2,
    distance: currentRolling.distance,
    trajectory: projectile.sample(80).map((point) => [point.x, point.y] as [number, number]),
    wave: Array.from({ length: 61 }, (_, index) => {
      if (waveKind === "spring") {
        const sampleIndex = Math.round((index / 60) * (currentLongitudinalWave.displacements.length - 1));
        return currentLongitudinalWave.displacements[sampleIndex] ?? 0;
      }
      return waveState(waveConfig, elapsed, (index / 60) * 6).displacement;
    })
  };
  const legacySceneParams = {
    appliedForce,
    radius: circularRadius,
    angleDegrees: mode === "rolling" ? rollingAngle : inclineAngle,
    length: pendulumLength,
    rampLength: rollingRampLength
  };


  const motionPositionValues = useMemo(
    () => sampleValues(fixedDuration, (time) => motionState(motionConfig, time).position),
    [motionInitialPosition, motionInitialVelocity, motionAcceleration]
  );
  const motionVelocityValues = useMemo(
    () => sampleValues(fixedDuration, (time) => motionState(motionConfig, time).velocity),
    [motionInitialPosition, motionInitialVelocity, motionAcceleration]
  );
  const forcePositionValues = useMemo(
    () => sampleValues(fixedDuration, (time) => forceState(forceConfig, time, 0.02).position),
    [mass, appliedForce, staticFriction, kineticFriction, gravity, forceInitialVelocity]
  );
  const forceVelocityValues = useMemo(
    () => sampleValues(fixedDuration, (time) => forceState(forceConfig, time, 0.02).velocity),
    [mass, appliedForce, staticFriction, kineticFriction, gravity, forceInitialVelocity]
  );
  const projectileHeightValues = useMemo(
    () => sampleValues(Math.max(projectile.flightTime, 0.1), (time) => projectile.stateAt(time).y),
    [projectile]
  );
  const projectileVerticalVelocityValues = useMemo(
    () => sampleValues(Math.max(projectile.flightTime, 0.1), (time) => projectile.stateAt(time).vy),
    [projectile]
  );
  const circularAngleValues = useMemo(
    () => sampleValues(duration, (time) => (circularState(circularConfig, time).angle * 180) / Math.PI),
    [circularMass, circularSpeed, circularRadius, duration]
  );
  const circularAccelerationValues = useMemo(
    () => sampleValues(duration, () => circular.centripetalAcceleration),
    [circular.centripetalAcceleration, duration]
  );
  const springPositionValues = useMemo(
    () => sampleValues(spring.duration, (time) => spring.stateAt(time).displacement),
    [spring]
  );
  const springVelocityValues = useMemo(
    () => sampleValues(spring.duration, (time) => spring.stateAt(time).velocity),
    [spring]
  );
  const waveParticleValues = useMemo(
    () => sampleValues(duration, (time) => waveKind === "spring"
      ? longitudinalWave.stateAt(time).displacements[Math.floor(longitudinalWave.coilCount / 2) + 5]
      : waveState(waveConfig, time, 6).displacement),
    [waveKind, longitudinalWave, waveAmplitude, waveTension, waveLinearDensity, waveFrequency, duration]
  );
  const waveParticleVelocityValues = useMemo(
    () => sampleValues(duration, (time) => waveKind === "spring"
      ? longitudinalWave.stateAt(time).velocities[Math.floor(longitudinalWave.coilCount / 2) + 5]
      : waveState(waveConfig, time, 6).transverseVelocity),
    [waveKind, longitudinalWave, waveAmplitude, waveTension, waveLinearDensity, waveFrequency, duration]
  );
  const inclinePositionValues = useMemo(
    () => sampleValues(fixedDuration, (time) => inclinedPlaneState(inclineConfig, time, 0.01).position),
    [inclineMass, inclineAngle, gravity, inclineAppliedForce, inclineStaticFriction, inclineKineticFriction, inclineInitialVelocity]
  );
  const inclineVelocityValues = useMemo(
    () => sampleValues(fixedDuration, (time) => inclinedPlaneState(inclineConfig, time, 0.01).velocity),
    [inclineMass, inclineAngle, gravity, inclineAppliedForce, inclineStaticFriction, inclineKineticFriction, inclineInitialVelocity]
  );
  const pendulumAngleValues = useMemo(
    () => sampleValues(pendulum.duration, (time) => pendulum.stateAt(time).angle * 180 / Math.PI),
    [pendulum]
  );
  const pendulumEnergyValues = useMemo(
    () => sampleValues(pendulum.duration, (time) => pendulum.stateAt(time).mechanicalEnergy),
    [pendulum]
  );
  const collisionVelocity1Values = useMemo(
    () => sampleValues(collision.duration, (time) => collision.stateAt(time).velocity1),
    [collision]
  );
  const collisionVelocity2Values = useMemo(
    () => sampleValues(collision.duration, (time) => collision.stateAt(time).velocity2),
    [collision]
  );
  const rollingSpeedValues = useMemo(
    () => sampleValues(rolling.duration, (time) => rolling.stateAt(time).speed),
    [rolling]
  );
  const rollingEnergyValues = useMemo(
    () => sampleValues(rolling.duration, (time) => rolling.stateAt(time).kineticEnergy),
    [rolling]
  );

  useEffect(() => {
    if (!running) return;
    let frameId = 0;
    let previousTimestamp = 0;
    const advance = (timestamp: number) => {
      if (previousTimestamp === 0) previousTimestamp = timestamp;
      const delta = Math.min((timestamp - previousTimestamp) / 1000, 0.05);
      previousTimestamp = timestamp;
      setElapsed((current) => Math.min(duration, current + delta * playbackRate));
      frameId = window.requestAnimationFrame(advance);
    };
    frameId = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frameId);
  }, [running, duration, playbackRate]);

  useEffect(() => {
    if (running && elapsed >= duration) setRunning(false);
  }, [elapsed, running, duration]);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(document.fullscreenElement === labElementRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    syncFullscreen();
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  function toggleFullscreen() {
    const element = labElementRef.current;
    setFullscreenNotice("");
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => setFullscreenNotice("Tam ekrandan çıkış tamamlanamadı."));
      return;
    }
    if (element && document.fullscreenEnabled && element.requestFullscreen) {
      void element.requestFullscreen({ navigationUI: "hide" }).catch(() => {
        setFullscreenNotice("Tarayıcı tam ekran izni vermedi. Simülasyon normal görünümde kullanılabilir.");
      });
    } else {
      setFullscreenNotice("Bu tarayıcı tam ekran özelliğini desteklemiyor. Simülasyon normal görünümde devam ediyor.");
    }
  }

  function restart() {
    setRunning(false);
    setElapsed(0);
  }

  function change<T>(setter: Setter<T>, value: T) {
    restart();
    setter(value);
  }

  function chooseMode(nextMode: SimulationMode) {
    setMode(nextMode);
    restart();
  }

  function playPause() {
    if (running) {
      setRunning(false);
      return;
    }
    if (elapsed >= duration) setElapsed(0);
    setRunning(true);
  }

  function stepForward() {
    setRunning(false);
    setElapsed((current) => Math.min(duration, current + 0.1));
  }

  function stepBackward() {
    setRunning(false);
    setElapsed((current) => Math.max(0, current - 0.1));
  }

  function seekTo(time: number) {
    setRunning(false);
    setElapsed(clamp(time, 0, duration));
  }

  const tabs = [
    { id: "motion" as const, title: "Doğrusal hareket", formula: "x = x₀ + v₀t + ½at²", icon: Gauge, detail: "Konum, hız ve ivme" },
    { id: "force" as const, title: "Newton ve sürtünme", formula: "ΣF = ma", icon: Weight, detail: "Statik / kinetik sürtünme" },
    { id: "projectile" as const, title: "Atış hareketi", formula: "x(t), y(t)", icon: ArrowDown, detail: "Hava direnci seçeneği" },
    { id: "circular" as const, title: "Çembersel hareket", formula: "aₘ = v² / r", icon: CircleDot, detail: "Teğetsel hız, merkezcil ivme" },
    { id: "spring" as const, title: "Yay ve basit harmonik", formula: "F = −kx − cv", icon: Activity, detail: "Kütle–yay–sönüm sistemi" },
    { id: "wave" as const, title: "Yay ve ip dalgaları", formula: "Boyuna / enine dalga", icon: Waves, detail: "İki farklı dalga düzeneği" },
    { id: "incline" as const, title: "Eğik düzlem", formula: "ΣF∥ = ma", icon: Weight, detail: "Ağırlık bileşeni ve sürtünme" },
    { id: "pendulum" as const, title: "Gerçek sarkaç", formula: "θ'' = −(g/L) sinθ", icon: Timer, detail: "Büyük açı ve enerji kaybı" },
    { id: "collision" as const, title: "Çarpışma masası", formula: "pönce = psonra", icon: ArrowLeftRight, detail: "Momentum ve esneklik katsayısı" },
    { id: "rolling" as const, title: "Yuvarlanma deneyi", formula: "I = βmR²", icon: CircleDot, detail: "Dönme, sürtünme ve enerji" }
  ];

  let sceneTitle = "Doğrusal hareket düzeneği";
  if (mode === "force") sceneTitle = "Yatay düzlem · kuvvet diyagramı";
  if (mode === "projectile") sceneTitle = "İki boyutlu atış yörüngesi";
  if (mode === "circular") sceneTitle = "Düzgün çembersel hareket";
  if (mode === "spring") sceneTitle = "Yatay yay–kütle düzeneği";
  if (mode === "wave") sceneTitle = waveKind === "spring" ? "Helezon yayda boyuna darbe" : "Gerilmiş ipte ilerleyen enine dalga";
  if (mode === "incline") sceneTitle = "Sürtünmeli eğik düzlem düzeneği";
  if (mode === "pendulum") sceneTitle = "Büyük açılı fiziksel sarkaç";
  if (mode === "collision") sceneTitle = "İki arabalı çarpışma masası";
  if (mode === "rolling") sceneTitle = "Eğik düzlem · yuvarlanma ve kayma";

  let interpretation = "Sabit ivmede hız eşit zaman aralıklarında eşit miktarda değişir.";
  if (mode === "motion") {
    if (Math.abs(currentMotion.acceleration) < 1e-8) interpretation = "İvme sıfır. Cisim sabit hızla ilerler; ilk hızı da sıfırsa durgun kalır.";
    else if (currentMotion.velocity * currentMotion.acceleration < 0) interpretation = "Hız ve ivme zıt yönlü. Cismin sürati azalıyor; hız sıfırı geçerse yön değiştirebilir.";
    else interpretation = "Hız ve ivme aynı yönde. Cismin sürati artıyor.";
  }
  if (mode === "force") {
    interpretation = currentForce.frictionMode === "static"
      ? "Uygulanan kuvvet maksimum statik sürtünmeyi aşmıyor. Sürtünme kuvveti uygulanan kuvveti dengeliyor; cisim kaymıyor."
      : "Cisim kayıyor. Kinetik sürtünme hareket yönüne zıt; net kuvvet ivmenin yönünü belirliyor.";
  }
  if (mode === "projectile") {
    interpretation = airResistance
      ? "Hava direnci açık. Sürükleme kuvveti hız vektörüne zıt ve hızın karesiyle orantılı; yatay hız artık sabit değil."
      : "Hava direnci kapalı. Yatay ivme sıfır, düşey ivme −g; yörünge ideal koşullarda paraboldür.";
  }
  if (mode === "circular") {
    interpretation = "Sürat sabit olsa da hız vektörünün yönü değişir. Merkezcil ivme ve kuvvet her an merkeze doğrudur.";
  }
  if (mode === "spring") {
    interpretation = "Yay kuvveti uzama veya sıkışmaya zıt yönde etki eder. Sönüm kuvveti de hızın ters yönündedir; enerji zamanla azalır.";
  }
  if (mode === "wave") {
    interpretation = "İpteki her nokta enine titreşir. Dalga hızı artık keyfî seçilmiyor: ip gerilimi ve doğrusal yoğunluk tarafından belirleniyor; frekans değişince dalga boyu buna göre değişiyor.";
  }
  if (mode === "incline") {
    interpretation = currentIncline.frictionMode === "static"
      ? "Statik sürtünme, eğim boyunca ağırlık bileşenini ve uygulanan kuvveti dengeliyor. Blok kaymıyor."
      : "Blok eğik düzlem üzerinde kayıyor. Kinetik sürtünme hareket yönüne zıt; ivme net eğim doğrultusu kuvvetinden geliyor.";
  }
  if (mode === "pendulum") {
    interpretation = "Sarkaç büyük açıda da tam sin(θ) geri çağırıcı terimiyle hareket ediyor. Sönüm varsa mekanik enerji azalıyor; küçük açı periyodu yalnızca karşılaştırma değeri.";
  }
  if (mode === "collision") {
    interpretation = collision.collisionTime === null
      ? "Arabalar birbirine yaklaşmıyor; dış yatay kuvvet yok varsayımıyla hızları sabit kalıyor."
      : currentCollision.collided
        ? "Çarpışma gerçekleşti. Toplam momentum korunuyor; kinetik enerjideki azalma esneklik katsayısına bağlı."
        : "Arabalar sabit hızlarla birbirine yaklaşıyor. Temas anında momentum korunumu ve esneklik katsayısı uygulanacak.";
  }
  if (mode === "rolling") {
    interpretation = currentRolling.rollingWithoutSlipping
      ? "Statik sürtünme yeterli. Cisim kaymadan yuvarlanıyor; v = ωR koşulu korunuyor ve potansiyel enerji öteleme ile dönme kinetik enerjisine dönüşüyor."
      : "Statik sürtünme sınırı yetmediği için cisim kayıyor. Kinetik sürtünme cismi döndürürken temas noktasında bağıl kayma ve mekanik enerji kaybı oluşuyor.";
  }

  let formula = "x = x₀ + v₀t + ½at²   ·   v = v₀ + at";
  let explanation = "Tek boyutlu harekette ivme sabit kabul edilir. Pozitif yön seçildikten sonra hız ve ivmenin işaretleri hareketin yönünü ve sürat değişimini açıklar.";
  let challenge = "İlk hızı sabit tutup ivmeyi iki katına çıkar. Aynı sürede yer değiştirme nasıl değişiyor?";
  if (mode === "force") {
    formula = "Fnet = Fuyg + Fs   ·   a = Fnet / m";
    explanation = "Cisim duruyorsa statik sürtünme, uygulanan kuvveti maksimum μsN değerine kadar dengeler. Kayma başladığında kinetik sürtünme μkN büyüklüğündedir ve hızın ters yönündedir. Yatay düzlemde N = mg alınır.";
    challenge = "Kuvveti yavaşça artır. Cisim hangi eşikte harekete başlıyor? Sonra kütleyi artırıp aynı kuvveti uygula.";
  }
  if (mode === "projectile") {
    formula = "Fdrag = ½ρCdAv²   ·   m·a = ΣF";
    explanation = airResistance
      ? "Hava direnci açıkken hareket denklemleri dördüncü mertebe Runge–Kutta yöntemiyle sayısal çözülür. Sürükleme kuvveti hız vektörünün ters yönündedir. Hava yoğunluğu 1,225 kg/m³ kabul edilir."
      : "Hava direnci kapalıyken yatay hız sabit, düşey ivme −g kabul edilir. İlk yükseklik sıfır olmak zorunda değildir; cisim yer seviyesinin üzerindeyse uçuş süresi de buna göre hesaplanır.";
    challenge = "Önce Dünya'da 45° ile atış yap. Sonra Ay yerçekimini seç. Aynı hız ve açıda uçuş süresinin ve menzilin nasıl değiştiğini karşılaştır.";
  }
  if (mode === "circular") {
    formula = "ω = v / r   ·   aₘ = v² / r   ·   Fₘ = mv² / r";
    explanation = "Düzgün çembersel harekette sürat ve açısal hız sabittir. Hız vektörü yörüngeye teğet, merkezcil ivme ise merkeze doğrudur. Merkezcil kuvvet ayrı bir kuvvet türü değil, net radyal kuvvettir.";
    challenge = "Yarıçapı yarıya indirirken sürati sabit tut. Merkezcil ivme ve kuvvet kaç katına çıkıyor?";
  }
  if (mode === "spring") {
    formula = "m·x'' + c·x' + k·x = 0   ·   Fyay = −kx   ·   Fsönüm = −cv";
    explanation = "Yay kuvveti Hooke yasasına göre denge konumundan uzaklaşmaya zıt yöndedir. Sönüm kuvveti hızla orantılıdır ve hareketi yavaşlatır. Model, doğrusal yay ve viskoz sönüm varsayar; kütle, yay sabiti veya sönüm değiştirilince sistem yeniden hesaplanır.";
    challenge = "Sönüm katsayısını sıfıra yaklaştırıp titreşimi izle. Ardından kütleyi artır: doğal periyot nasıl değişiyor?";
  }
  if (mode === "wave") {
    if (waveKind === "spring") {
      formula = "m·uᵢ'' = k(uᵢ₋₁ − 2uᵢ + uᵢ₊₁) − c(2vᵢ − vᵢ₋₁ − vᵢ₊₁)";
      explanation = "Helezon yay, komşu halkalar arasında yaylarla bağlanmış ayrık kütleler olarak modellenir. Her halka yatay doğrultuda hareket eder. Uzun dalga boyu sınırında yayılma hızı yaklaşık a√(k/m) olur; a halka aralığı, k komşu halkalar arasındaki yay sabiti ve m halka kütlesidir. Sonlu yay uçları sabit tutulur; darbeler uçlardan yansır ve ayrık zincirde dispersiyon görülebilir.";
      challenge = "Halka kütlesini dörtte bire indir. Yay sabiti aynı kalırsa yaklaşık yayılma hızı iki katına çıkar; darbenin ilerlemesini ve uçtan yansımayı izle.";
    } else {
      formula = "c = √(T / μ)   ·   λ = c / f   ·   y = A sin(kx − ωt)";
      explanation = "Gerilmiş ideal ipte dalga hızı c=√(T/μ) bağıntısından gelir. T ip gerilimi (N), μ birim uzunluk başına kütledir (kg/m). Frekans f seçildiğinde dalga boyu λ=c/f olarak türetilir. Küçük eğim, sabit gerilim, esnek ip ve ihmal edilebilir sönüm varsayılır.";
      challenge = "Gerilimi dört katına çıkar. Doğrusal yoğunluğu sabit tutarsan dalga hızı ve dalga boyu iki katına çıkar; grafikte kontrol et.";
    }
  }
  if (mode === "incline") {
    formula = "N = mg cosθ   ·   F∥ = mg sinθ + Fuyg − Fs";
    explanation = "Eğim doğrultusundaki ağırlık bileşeni mg sinθ, yüzeye dik normal kuvvet mg cosθ'dır. Cisim dururken statik sürtünme |Fs|≤μsN sınırına kadar denge kurar. Kayma başladıktan sonra kinetik sürtünme μkN büyüklüğündedir ve hızın ters yönündedir. Pozitif eksen eğim boyunca aşağı seçilmiştir.";
    challenge = "Eğim açısını artırırken bloğun hangi açıda kaymaya başladığını bul. Bu sınır, sürtünme katsayısıyla nasıl ilişkilidir?";
  }
  if (mode === "pendulum") {
    formula = "θ'' + (c / mL²) θ' + (g / L) sinθ = 0";
    explanation = "Noktasal kütle, kütlesiz ve uzamayan ip varsayılır. Geri çağırıcı tork tam sinθ ile hesaplanır; küçük açı yaklaşımı kullanılmaz. Pivot sönümü cθ' torkunu temsil eder. Potansiyel enerji mgL(1−cosθ), kinetik enerji ½m(Lθ')²'dir.";
    challenge = "Başlangıç açısını 10°'den 60°'ye çıkar. Gerçek periyodun küçük-açı tahmininden nasıl uzaklaştığını gözle.";
  }
  if (mode === "collision") {
    formula = "pönce = psonra   ·   e = (v₂ − v₁) / (u₁ − u₂)";
    explanation = "Çarpışma süresince yatay dış impuls ihmal edilir; toplam momentum korunur. Esneklik katsayısı e=1 ise kinetik enerji de korunur; e=0 ise cisimler çarpışma sonrası ortak hıza geçer. 0<e<1 durumunda kinetik enerjinin bir bölümü deformasyon, ısı ve ses gibi iç enerji biçimlerine dönüşür.";
    challenge = "Aynı kütleli iki arabada e=1 seç: hız aktarımını izle. Sonra e=0 seçip birlikte hareket ettiklerini ve kinetik enerji kaybını karşılaştır.";
  }
  if (mode === "rolling") {
    formula = "I = βmR²   ·   a = g sinθ / (1 + β)";
    explanation = "Katı küre, dolu silindir, ince küresel kabuk ve halka için dönme eylemsizliği farklıdır. Kaymadan yuvarlanma için gereken statik sürtünme katsayısı μgerekli = [β/(1+β)] tanθ değeridir. Mevcut μs bu eşiğin altındaysa cisim kayar; öteleme ve dönme ayrı hesaplanır, kinetik sürtünmenin yaptığı negatif iş mekanik enerjiyi azaltır.";
    challenge = "Aynı kütle ve yarıçapta katı küre ile halkayı yarıştır. Ardından statik sürtünmeyi düşürerek kayma başladığında hız ve enerji grafiklerinin nasıl değiştiğini gözle.";
  }

  return (
    <section
      ref={labElementRef}
      className={"space-y-5 bg-background " + (isFullscreen ? "fixed inset-0 z-[100] h-[100dvh] w-screen overflow-y-auto overscroll-contain p-3 sm:p-5" : "")}
    >
      <div className={"relative overflow-hidden rounded-[28px] border border-sky-200/70 bg-[radial-gradient(circle_at_80%_5%,rgba(56,189,248,.25),transparent_32%),linear-gradient(125deg,#071d33,#102f55_55%,#233c79)] p-5 text-white shadow-xl shadow-sky-950/10 sm:p-7 " + (embedded ? "hidden" : "")}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-14 h-64 w-64 rounded-full border border-white/10 shadow-[0_0_0_18px_rgba(255,255,255,.025),0_0_0_40px_rgba(255,255,255,.02)]" />
        <div className="relative flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-black tracking-[.16em] text-sky-100">
              <Atom className="h-3.5 w-3.5" /> NETROTA · FİZİK LABORATUVARI
            </span>
            <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-4xl">Deney yap. Ölç. Sebebini anla.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-sky-50/85">
              Fiziksel büyüklükleri değiştir, hareketi gerçek zamanlı izle. Eğik düzlem, çarpışma, büyük açılı sarkaç, gerilmiş ip dalgası ve diğer deneylerde fiziksel parametreleri değiştir; hareketi, enerjiyi ve momentumu aynı ekranda ölç.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-sky-50">
            <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2">10 fiziksel deney</span>
            <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2">Canlı grafikler</span>
            <span className="rounded-xl border border-white/15 bg-white/10 px-3 py-2">Fiziksel model açıklamaları</span>

          </div>
        </div>
      </div>

      <div className={"grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-3 " + (embedded ? "hidden" : "")} role="tablist" aria-label="Fizik deneyini seç">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => chooseMode(tab.id)}
              className={
                "group min-h-[104px] rounded-2xl border p-3 text-left transition sm:p-4 " +
                (selected
                  ? "border-sky-700 bg-sky-700 text-white shadow-lg shadow-sky-900/15"
                  : "border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100")
              }
            >
              <span className={"flex h-9 w-9 items-center justify-center rounded-xl " + (selected ? "bg-white/15 text-white" : "bg-sky-50 text-sky-800 dark:bg-sky-400/10 dark:text-sky-200")}>
                <Icon className="h-4 w-4" />
              </span>
              <span className="mt-2 block text-xs font-black sm:text-sm">{tab.title}</span>
              <span className={"mt-1 block text-[10px] " + (selected ? "text-sky-100" : "text-slate-500 dark:text-slate-400")}>{tab.detail}</span>
            </button>
          );
        })}
      </div>

      <div className="grid min-w-0 grid-cols-1 items-start gap-4">
        <div className="min-w-0 space-y-4">
          <div className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
            {fullscreenNotice && <p role="status" className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-xs text-amber-900 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-100">{fullscreenNotice}</p>}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-slate-800 sm:px-5">
              <div className="min-w-0">
                <p className="text-[10px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">DENEY DÜZENEĞİ</p>
                <h3 className="mt-1 text-sm font-extrabold">{sceneTitle}</h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button type="button" onClick={toggleFullscreen} aria-label={isFullscreen ? "Tam ekrandan çık" : "Simülasyonu tam ekranda aç"} className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-sky-200 bg-white px-3 text-[10px] font-extrabold text-sky-800 shadow-sm hover:bg-sky-50 dark:border-sky-400/20 dark:bg-slate-900 dark:text-sky-200">
                  {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
                  {isFullscreen ? "Tam ekrandan çık" : "Tam ekran"}
                </button>
                <span className={"inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-bold " + (running ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>
                <span className={"h-1.5 w-1.5 rounded-full " + (running ? "animate-pulse bg-emerald-500" : "bg-slate-400")} />
                {running ? "Deney çalışıyor" : elapsed >= duration ? "Deney tamamlandı" : "Beklemede"}
                </span>
              </div>
            </div>
            <div className="bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,.08),transparent_62%),linear-gradient(180deg,#f8fcff,#ffffff)] px-2 py-3 dark:bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,.09),transparent_62%),linear-gradient(180deg,#0b1728,#080f1c)] sm:px-4">
              <LegacyPhysics3DScene mode={mode} params={legacySceneParams} state={legacySceneState} elapsed={elapsed} running={running} />
              <details className="mt-3 rounded-xl border border-slate-200 bg-white/80 p-3 dark:border-slate-700 dark:bg-slate-900/70">
                <summary className="cursor-pointer text-[11px] font-bold text-slate-600 dark:text-slate-300">2B şematik görünümü aç</summary>
                <div className="mt-3">
                  <ExperimentScene
                    mode={mode}
                    elapsed={elapsed}
                    duration={duration}
                    motionConfig={motionConfig}
                    forceConfig={forceConfig}
                    projectile={projectile}
                    circularConfig={circularConfig}
                    spring={spring}
                    springConfig={springConfig}
                    waveConfig={waveConfig}
                    waveKind={waveKind}
                    longitudinalWave={longitudinalWave}
                    inclineConfig={inclineConfig}
                    pendulum={pendulum}
                    pendulumConfig={pendulumConfig}
                    collision={collision}
                    rollingConfig={rollingConfig}
                    rolling={rolling}
                  />
                </div>
              </details>
            </div>
            <div className="space-y-3 border-t border-slate-100 p-4 dark:border-slate-800 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Timer className="h-4 w-4 text-sky-600 dark:text-sky-300" />
                  <span>Simülasyon zamanı</span>
                  <strong className="font-black tabular-nums text-slate-950 dark:text-white">{formatNumber(elapsed, 2)} s</strong>
                  <span className="text-slate-400">/ {formatNumber(duration, 2)} s</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={playPause}
                    className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-sky-700 px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-sky-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
                  >
                    {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {running ? "Duraklat" : elapsed >= duration ? "Yeniden oynat" : "Başlat"}
                  </button>
                  <button type="button" onClick={stepBackward} title="0,1 saniye geri git" aria-label="0,1 saniye geri git" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                    −0,1 s
                  </button>
                  <button type="button" onClick={stepForward} title="0,1 saniye ilerle" aria-label="0,1 saniye ilerle" className="inline-flex min-h-10 items-center rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                    +0,1 s
                  </button>
                  <button type="button" onClick={restart} title="Deneyi sıfırla" aria-label="Deneyi sıfırla" className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                    <RotateCcw className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max={duration}
                step="0.01"
                value={Math.min(elapsed, duration)}
                aria-label="Deney zamanını seç"
                onChange={(event) => { setRunning(false); setElapsed(Number(event.target.value)); }}
                className="h-2 w-full cursor-pointer accent-sky-600"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5" aria-label="Oynatma hızı">
                  {[0.5, 1, 2].map((rate) => (
                    <button key={rate} type="button" onClick={() => setPlaybackRate(rate)} aria-pressed={playbackRate === rate} className={"rounded-lg px-2.5 py-1.5 text-[10px] font-extrabold " + (playbackRate === rate ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>
                      {rate.toLocaleString("tr-TR")}×
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400">
                  <span className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <span className="block h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500" style={{ width: currentProgress + "%" }} />
                  </span>
                  %{formatNumber(currentProgress, 0)}
                </div>
              </div>
            </div>
          </div>

        <aside className="grid min-w-0 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-[26px] border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:col-span-2 xl:col-span-2">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-black tracking-[.15em] text-sky-700 dark:text-sky-300">DENEYİ TASARLA</p>
                <h3 className="mt-1 text-base font-black">Parametreler</h3>
              </div>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm dark:bg-slate-950 dark:text-sky-200"><Zap className="h-4 w-4" /></span>
            </div>
            <p className="mt-1 text-[11px] leading-5 text-slate-500 dark:text-slate-400">Bir değeri değiştirince deney başa alınır. Sonuçlar, seçtiğin fizik modeline göre yeniden hesaplanır.</p>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {mode === "motion" && <>
                <SliderControl label="İlk konum (x₀)" value={motionInitialPosition} min={-20} max={20} step={0.5} unit="m" onChange={(value) => change(setMotionInitialPosition, value)} />
                <SliderControl label="İlk hız (v₀)" value={motionInitialVelocity} min={-15} max={15} step={0.5} unit="m/s" onChange={(value) => change(setMotionInitialVelocity, value)} hint="İşaret, seçilen x eksenindeki yönü belirtir." />
                <SliderControl label="Sabit ivme (a)" value={motionAcceleration} min={-4} max={4} step={0.1} unit="m/s²" onChange={(value) => change(setMotionAcceleration, value)} hint="Hız ve ivme aynı yönlüyse sürat artar; zıt yönlüyse azalır." />
              </>}

              {mode === "force" && <>
                <SliderControl label="Kütle (m)" value={mass} min={1} max={30} step={0.5} unit="kg" onChange={(value) => change(setMass, value)} />
                <SliderControl label="Uygulanan kuvvet (F)" value={appliedForce} min={-150} max={150} step={1} unit="N" onChange={(value) => change(setAppliedForce, value)} hint="Pozitif sağa, negatif sola kuvvet uygular." />
                <SliderControl label="Başlangıç hızı" value={forceInitialVelocity} min={-10} max={10} step={0.5} unit="m/s" onChange={(value) => change(setForceInitialVelocity, value)} hint="Sürtünme hıza zıt yönde etki eder." />
                <SliderControl label="Statik sürtünme katsayısı (μs)" value={staticFriction} min={0} max={1.2} step={0.01} unit="" onChange={(value) => { restart(); setStaticFriction(value); if (kineticFriction > value) setKineticFriction(value); }} hint="Cisim dururken kaymayı başlatmak için aşılması gereken eşik: Fs,max = μsN." />
                <SliderControl label="Kinetik sürtünme katsayısı (μk)" value={kineticFriction} min={0} max={staticFriction} step={0.01} unit="" onChange={(value) => change(setKineticFriction, value)} hint="Kayma başladıktan sonra sürtünme büyüklüğü yaklaşık μkN olur." />
              </>}

              {mode === "projectile" && <>
                <SliderControl label="İlk hız (v₀)" value={launchSpeed} min={1} max={45} step={0.5} unit="m/s" onChange={(value) => change(setLaunchSpeed, value)} />
                <SliderControl label="Atış açısı (θ)" value={launchAngle} min={0} max={85} step={1} unit="°" onChange={(value) => change(setLaunchAngle, value)} hint="Yatay doğrultudan yukarıya ölçülür." />
                <SliderControl label="Atış yüksekliği (y₀)" value={launchHeight} min={0} max={30} step={0.5} unit="m" onChange={(value) => change(setLaunchHeight, value)} />
                <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Yerçekimi ivmesi (g)</p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {GRAVITY_PRESETS.map((preset) => (
                      <button key={preset.label} type="button" onClick={() => change(setGravity, preset.value)} aria-pressed={Math.abs(gravity - preset.value) < 0.001} className={"rounded-xl px-2 py-2 text-[10px] font-extrabold " + (Math.abs(gravity - preset.value) < 0.001 ? "bg-sky-700 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>
                        {preset.label}<span className="mt-0.5 block text-[9px] opacity-75">{formatNumber(preset.value)} m/s²</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <span className="flex min-w-0 items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200"><Wind className="h-4 w-4 shrink-0 text-sky-600" /> Hava direnci</span>
                  <button type="button" role="switch" aria-checked={airResistance} onClick={() => change(setAirResistance, !airResistance)} className={"relative h-7 w-12 shrink-0 rounded-full transition " + (airResistance ? "bg-sky-700" : "bg-slate-300 dark:bg-slate-700")}>
                    <span className={"absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all " + (airResistance ? "left-6" : "left-1")} />
                  </button>
                </div>
                {airResistance && <>
                  <SliderControl label="Cisim kütlesi" value={projectileMass} min={0.05} max={5} step={0.05} unit="kg" onChange={(value) => change(setProjectileMass, value)} />
                  <SliderControl label="Sürükleme katsayısı (Cd)" value={dragCoefficient} min={0.05} max={1.5} step={0.01} unit="" onChange={(value) => change(setDragCoefficient, value)} />
                  <SliderControl label="Önden görünen alan (A)" value={area} min={0.002} max={0.08} step={0.001} unit="m²" onChange={(value) => change(setArea, value)} />
                  <SliderControl label="Yatay rüzgâr hızı" value={windVelocityX} min={-15} max={15} step={0.5} unit="m/s" onChange={(value) => change(setWindVelocityX, value)} hint="Pozitif değer atış yönünde, negatif değer karşı yönde esen rüzgârdır." />
                </>}
              </>}

              {mode === "circular" && <>
                <SliderControl label="Kütle (m)" value={circularMass} min={0.2} max={20} step={0.2} unit="kg" onChange={(value) => change(setCircularMass, value)} />
                <SliderControl label="Sürat (v)" value={circularSpeed} min={0.5} max={20} step={0.5} unit="m/s" onChange={(value) => change(setCircularSpeed, value)} />
                <SliderControl label="Yarıçap (r)" value={circularRadius} min={0.5} max={12} step={0.1} unit="m" onChange={(value) => change(setCircularRadius, value)} />
              </>}
              {mode === "spring" && <>
                <SliderControl label="Kütle (m)" value={springMass} min={0.2} max={5} step={0.1} unit="kg" onChange={(value) => change(setSpringMass, value)} />
                <SliderControl label="Yay sabiti (k)" value={springConstant} min={5} max={80} step={1} unit="N/m" onChange={(value) => change(setSpringConstant, value)} />
                <SliderControl label="Sönüm katsayısı (c)" value={springDamping} min={0} max={8} step={0.1} unit="N·s/m" onChange={(value) => change(setSpringDamping, value)} hint="Sönüm 0 olduğunda ideal modelde mekanik enerji korunur." />
                <SliderControl label="İlk uzama (x₀)" value={springInitialDisplacement} min={-0.5} max={0.5} step={0.01} unit="m" onChange={(value) => change(setSpringInitialDisplacement, value)} />
                <SliderControl label="İlk hız (v₀)" value={springInitialVelocity} min={-2} max={2} step={0.05} unit="m/s" onChange={(value) => change(setSpringInitialVelocity, value)} />
              </>}
              {mode === "wave" && <>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  <button type="button" onClick={() => { restart(); setWaveKind("spring"); }} aria-pressed={waveKind === "spring"} className={"rounded-lg px-2 py-2 text-[10px] font-extrabold transition " + (waveKind === "spring" ? "bg-white text-indigo-800 shadow-sm dark:bg-slate-950 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300")}>Helezon yay · boyuna</button>
                  <button type="button" onClick={() => { restart(); setWaveKind("string"); }} aria-pressed={waveKind === "string"} className={"rounded-lg px-2 py-2 text-[10px] font-extrabold transition " + (waveKind === "string" ? "bg-white text-indigo-800 shadow-sm dark:bg-slate-950 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300")}>Gerilmiş ip · enine</button>
                </div>
                {waveKind === "spring" ? <>
                  <SliderControl label="Halka kütlesi (m)" value={coilMass} min={0.02} max={0.2} step={0.005} unit="kg" onChange={(value) => change(setCoilMass, value)} />
                  <SliderControl label="Komşu yay sabiti (k)" value={coilSpringConstant} min={5} max={100} step={1} unit="N/m" onChange={(value) => change(setCoilSpringConstant, value)} />
                  <SliderControl label="Halka aralığı (a)" value={coilSpacing} min={0.05} max={0.2} step={0.005} unit="m" onChange={(value) => change(setCoilSpacing, value)} />
                  <SliderControl label="İlk darbe hızı" value={coilPulseVelocity} min={0.1} max={1.5} step={0.05} unit="m/s" onChange={(value) => change(setCoilPulseVelocity, value)} />
                  <SliderControl label="Bağlantı sönümü (c)" value={coilDamping} min={0} max={0.15} step={0.005} unit="N·s/m" onChange={(value) => change(setCoilDamping, value)} hint="Sönüm sıfırsa ideal zincirin mekanik enerjisi korunur." />
                </> : <>
                  <SliderControl label="Genlik (A)" value={Math.min(waveAmplitude, currentWave.wavelength * 0.05)} min={0.001} max={Math.max(0.001, Math.min(0.25, currentWave.wavelength * 0.05))} step={0.001} unit="m" onChange={(value) => change(setWaveAmplitude, value)} hint="Genlik, küçük-eğim ip modeli için dalga boyunun en fazla %5'iyle sınırlandırılır." />
                  <SliderControl label="İp gerilimi (T)" value={waveTension} min={10} max={500} step={5} unit="N" onChange={(value) => change(setWaveTension, value)} />
                  <SliderControl label="Doğrusal yoğunluk (μ)" value={waveLinearDensity} min={0.02} max={1} step={0.01} unit="kg/m" onChange={(value) => change(setWaveLinearDensity, value)} />
                  <SliderControl label="Frekans (f)" value={waveFrequency} min={0.5} max={20} step={0.5} unit="Hz" onChange={(value) => change(setWaveFrequency, value)} />
                </>}
              </>}
              {mode === "incline" && <>
                <SliderControl label="Kütle (m)" value={inclineMass} min={0.5} max={20} step={0.5} unit="kg" onChange={(value) => change(setInclineMass, value)} />
                <SliderControl label="Eğim açısı (θ)" value={inclineAngle} min={0} max={60} step={1} unit="°" onChange={(value) => change(setInclineAngle, value)} />
                <SliderControl label="Eğim boyunca dış kuvvet" value={inclineAppliedForce} min={-40} max={40} step={1} unit="N" onChange={(value) => change(setInclineAppliedForce, value)} hint="Pozitif aşağı, negatif yukarı yöndedir." />
                <SliderControl label="İlk hız" value={inclineInitialVelocity} min={-3} max={3} step={0.1} unit="m/s" onChange={(value) => change(setInclineInitialVelocity, value)} />
                <SliderControl label="Statik sürtünme (μs)" value={inclineStaticFriction} min={0} max={1.2} step={0.01} unit="" onChange={(value) => { restart(); setInclineStaticFriction(value); if (inclineKineticFriction > value) setInclineKineticFriction(value); }} />
                <SliderControl label="Kinetik sürtünme (μk)" value={inclineKineticFriction} min={0} max={inclineStaticFriction} step={0.01} unit="" onChange={(value) => change(setInclineKineticFriction, value)} />
              </>}
              {mode === "pendulum" && <>
                <SliderControl label="Kütle (m)" value={pendulumMass} min={0.1} max={5} step={0.1} unit="kg" onChange={(value) => change(setPendulumMass, value)} />
                <SliderControl label="İp uzunluğu (L)" value={pendulumLength} min={0.4} max={3.5} step={0.05} unit="m" onChange={(value) => change(setPendulumLength, value)} />
                <SliderControl label="İlk açı (θ₀)" value={pendulumInitialAngle} min={-75} max={75} step={1} unit="°" onChange={(value) => change(setPendulumInitialAngle, value)} hint="Açı düşey denge doğrultusundan ölçülür." />
                <SliderControl label="İlk açısal hız" value={pendulumInitialAngularVelocity} min={-3} max={3} step={0.05} unit="rad/s" onChange={(value) => change(setPendulumInitialAngularVelocity, value)} />
                <SliderControl label="Pivot sönümü (c)" value={pendulumDamping} min={0} max={0.4} step={0.005} unit="N·m·s" onChange={(value) => change(setPendulumDamping, value)} hint="Sönüm torku −cω; sıfırda ideal enerji korunumu." />
              </>}
              {mode === "rolling" && <>
                <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
                  {([
                    { label: "Katı küre", value: "solid-sphere" as const },
                    { label: "Dolu silindir", value: "solid-cylinder" as const },
                    { label: "İçi boş küre", value: "hollow-sphere" as const },
                    { label: "Halka", value: "hoop" as const }
                  ]).map((preset) => (
                    <button key={preset.value} type="button" onClick={() => change(setRollingBody, preset.value)} aria-pressed={rollingBody === preset.value} className={"rounded-lg px-2 py-2 text-[10px] font-extrabold transition " + (rollingBody === preset.value ? "bg-white text-indigo-800 shadow-sm dark:bg-slate-950 dark:text-indigo-200" : "text-slate-600 dark:text-slate-300")}>{preset.label}</button>
                  ))}
                </div>
                <SliderControl label="Cisim kütlesi" value={rollingMass} min={0.3} max={5} step={0.1} unit="kg" onChange={(value) => change(setRollingMass, value)} />
                <SliderControl label="Cisim yarıçapı" value={rollingRadius} min={0.05} max={0.4} step={0.01} unit="m" onChange={(value) => change(setRollingRadius, value)} />
                <SliderControl label="Eğim açısı (θ)" value={rollingAngle} min={5} max={40} step={1} unit="°" onChange={(value) => change(setRollingAngle, value)} />
                <SliderControl label="Rampa uzunluğu" value={rollingRampLength} min={2} max={10} step={0.5} unit="m" onChange={(value) => change(setRollingRampLength, value)} />
                <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
                  <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Yerçekimi ivmesi (g)</p>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {GRAVITY_PRESETS.map((preset) => (
                      <button key={preset.label} type="button" onClick={() => change(setGravity, preset.value)} aria-pressed={Math.abs(gravity - preset.value) < 0.001} className={"rounded-xl px-2 py-2 text-[10px] font-extrabold " + (Math.abs(gravity - preset.value) < 0.001 ? "bg-sky-700 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>
                        {preset.label}<span className="mt-0.5 block text-[9px] opacity-75">{formatNumber(preset.value)} m/s²</span>
                      </button>
                    ))}
                  </div>
                </div>
                <SliderControl label="Statik sürtünme katsayısı (μs)" value={rollingStaticFriction} min={0} max={1} step={0.01} unit="" onChange={(value) => { restart(); setRollingStaticFriction(value); if (rollingKineticFriction > value) setRollingKineticFriction(value); }} hint="Bu değer yetersizse cisim kayar; yeterliyse kaymadan yuvarlanır." />
                <SliderControl label="Kinetik sürtünme katsayısı (μk)" value={rollingKineticFriction} min={0} max={rollingStaticFriction} step={0.01} unit="" onChange={(value) => change(setRollingKineticFriction, value)} hint="Yalnızca kayma varsa etkindir; μk, μs değerini aşamaz." />
              </>}
              {mode === "collision" && <>
                <SliderControl label="Araba 1 kütlesi" value={collisionMass1} min={0.3} max={5} step={0.1} unit="kg" onChange={(value) => change(setCollisionMass1, value)} />
                <SliderControl label="Araba 2 kütlesi" value={collisionMass2} min={0.3} max={5} step={0.1} unit="kg" onChange={(value) => change(setCollisionMass2, value)} />
                <SliderControl label="Araba 1 ilk hızı" value={collisionVelocity1} min={-5} max={8} step={0.1} unit="m/s" onChange={(value) => change(setCollisionVelocity1, value)} />
                <SliderControl label="Araba 2 ilk hızı" value={collisionVelocity2} min={-5} max={8} step={0.1} unit="m/s" onChange={(value) => change(setCollisionVelocity2, value)} />
                <SliderControl label="Başlangıç aralığı" value={collisionSeparation} min={1} max={10} step={0.1} unit="m" onChange={(value) => change(setCollisionSeparation, value)} />
                <SliderControl label="Esneklik katsayısı (e)" value={collisionRestitution} min={0} max={1} step={0.05} unit="" onChange={(value) => change(setCollisionRestitution, value)} hint="1: tam esnek, 0: tam esnek olmayan çarpışma." />
                <div className="grid grid-cols-3 gap-1.5">
                  {[{ label: "Esnek", value: 1 }, { label: "Kısmi", value: 0.5 }, { label: "Yapışma", value: 0 }].map((preset) => (
                    <button key={preset.label} type="button" onClick={() => change(setCollisionRestitution, preset.value)} aria-pressed={Math.abs(collisionRestitution - preset.value) < 1e-8} className={"rounded-xl px-2 py-2 text-[10px] font-extrabold " + (Math.abs(collisionRestitution - preset.value) < 1e-8 ? "bg-indigo-700 text-white" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300")}>{preset.label}</button>
                  ))}
                </div>
              </>}
            </div>
          </div>

          <div className="rounded-[26px] border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 sm:col-span-2 xl:col-span-1">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-sky-600 dark:text-sky-300" />
              <h3 className="text-sm font-black">Canlı ölçümler</h3>
            </div>
            {mode === "motion" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Konum" value={formatNumber(currentMotion.position)} unit="m" />
              <MetricCard label="Hız" value={formatNumber(currentMotion.velocity)} unit="m/s" tone="violet" />
              <MetricCard label="Sürat" value={formatNumber(Math.abs(currentMotion.velocity))} unit="m/s" tone="amber" />
              <MetricCard label="İvme" value={formatNumber(currentMotion.acceleration)} unit="m/s²" tone="emerald" />
            </div>}
            {mode === "force" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Net kuvvet" value={formatNumber(currentForce.netForce)} unit="N" />
              <MetricCard label="İvme" value={formatNumber(currentForce.acceleration)} unit="m/s²" tone="violet" />
              <MetricCard label="Sürtünme" value={formatNumber(currentForce.friction)} unit="N" tone="amber" />
              <MetricCard label="Hız" value={formatNumber(currentForce.velocity)} unit="m/s" tone="emerald" />
              <MetricCard label="Normal kuvvet" value={formatNumber(currentForce.normal)} unit="N" />
              <MetricCard label="Maks. statik sürtünme" value={formatNumber(currentForce.maxStaticFriction)} unit="N" tone="violet" />
            </div>}
            {mode === "projectile" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Menzil" value={formatNumber(projectile.range)} unit="m" />
              <MetricCard label="Maks. yükseklik" value={formatNumber(projectile.maxHeight)} unit="m" tone="violet" />
              <MetricCard label="Uçuş süresi" value={formatNumber(projectile.flightTime)} unit="s" tone="amber" />
              <MetricCard label="Anlık hız" value={formatNumber(Math.hypot(currentProjectile.vx, currentProjectile.vy))} unit="m/s" tone="emerald" />
              <MetricCard label="Yatay hız" value={formatNumber(currentProjectile.vx)} unit="m/s" />
              <MetricCard label="Düşey hız" value={formatNumber(currentProjectile.vy)} unit="m/s" tone="violet" />
            </div>}
            {mode === "circular" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Merkezcil ivme" value={formatNumber(currentCircular.centripetalAcceleration)} unit="m/s²" />
              <MetricCard label="Merkezcil kuvvet" value={formatNumber(currentCircular.centripetalForce)} unit="N" tone="violet" />
              <MetricCard label="Açısal hız" value={formatNumber(currentCircular.angularSpeed)} unit="rad/s" tone="amber" />
              <MetricCard label="Periyot" value={formatNumber(currentCircular.period)} unit="s" tone="emerald" />
            </div>}
            {mode === "spring" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Uzama" value={formatNumber(currentSpring.displacement)} unit="m" />
              <MetricCard label="Hız" value={formatNumber(currentSpring.velocity)} unit="m/s" tone="violet" />
              <MetricCard label="İvme" value={formatNumber(currentSpring.acceleration)} unit="m/s²" tone="amber" />
              <MetricCard label="Yay kuvveti" value={formatNumber(currentSpring.springForce)} unit="N" tone="emerald" />
              <MetricCard label="Kinetik enerji" value={formatNumber(0.5 * springMass * currentSpring.velocity * currentSpring.velocity)} unit="J" />
              <MetricCard label="Yay potansiyel enerjisi" value={formatNumber(0.5 * springConstant * currentSpring.displacement * currentSpring.displacement)} unit="J" tone="violet" />
            </div>}
            {mode === "wave" && waveKind === "string" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Dalga hızı √(T/μ)" value={formatNumber(currentWave.waveSpeed)} unit="m/s" />
              <MetricCard label="Frekans" value={formatNumber(waveFrequency)} unit="Hz" tone="violet" />
              <MetricCard label="Türetilen dalga boyu" value={formatNumber(currentWave.wavelength)} unit="m" tone="amber" />
              <MetricCard label="Kullanılan genlik" value={formatNumber(currentWave.amplitude)} unit="m" tone="emerald" />
              <MetricCard label="Seçili nokta y" value={formatNumber(currentWave.displacement)} unit="m" tone="emerald" />
              <MetricCard label="Enine parçacık hızı" value={formatNumber(currentWave.transverseVelocity)} unit="m/s" />
              <MetricCard label="Ortalama dalga gücü" value={formatNumber(currentWave.averagePower)} unit="W" tone="violet" />
            </div>}
            {mode === "wave" && waveKind === "spring" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Yaklaşık yayılma hızı" value={formatNumber(longitudinalWave.waveSpeed)} unit="m/s" />
              <MetricCard label="Halka sayısı" value={String(longitudinalWave.coilCount)} unit="adet" tone="violet" />
              <MetricCard label="Kinetik enerji" value={formatNumber(currentLongitudinalWave.kineticEnergy)} unit="J" tone="amber" />
              <MetricCard label="Yay potansiyel enerjisi" value={formatNumber(currentLongitudinalWave.springPotentialEnergy)} unit="J" tone="emerald" />
              <MetricCard label="Mekanik enerji" value={formatNumber(currentLongitudinalWave.mechanicalEnergy)} unit="J" />
              <MetricCard label="Sönüm gücü" value={formatNumber(currentLongitudinalWave.dampingPower)} unit="W" tone="violet" />
            </div>}
            {mode === "incline" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Normal kuvvet" value={formatNumber(currentIncline.normalForce)} unit="N" />
              <MetricCard label="Ağırlık bileşeni" value={formatNumber(currentIncline.gravityAlongSlope)} unit="N" tone="violet" />
              <MetricCard label="Sürtünme" value={formatNumber(currentIncline.friction)} unit="N" tone="amber" />
              <MetricCard label="Net kuvvet" value={formatNumber(currentIncline.netForce)} unit="N" tone="emerald" />
              <MetricCard label="Eğim boyunca hız" value={formatNumber(currentIncline.velocity)} unit="m/s" />
              <MetricCard label="İvme" value={formatNumber(currentIncline.acceleration)} unit="m/s²" tone="violet" />
            </div>}
            {mode === "pendulum" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Açısal konum" value={formatNumber(currentPendulum.angle * 180 / Math.PI)} unit="°" />
              <MetricCard label="Açısal hız" value={formatNumber(currentPendulum.angularVelocity)} unit="rad/s" tone="violet" />
              <MetricCard label="İp gerilmesi" value={formatNumber(currentPendulum.tension)} unit="N" tone="emerald" />
              <MetricCard label="Kinetik enerji" value={formatNumber(currentPendulum.kineticEnergy)} unit="J" tone="amber" />
              <MetricCard label="Potansiyel enerji" value={formatNumber(currentPendulum.potentialEnergy)} unit="J" tone="emerald" />
              <MetricCard label="Mekanik enerji" value={formatNumber(currentPendulum.mechanicalEnergy)} unit="J" />
              <MetricCard label="Gerçek periyot tahmini" value={formatNumber(pendulum.estimatedPeriod)} unit="s" tone="violet" />
            </div>}
            {mode === "rolling" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="İvme" value={formatNumber(currentRolling.acceleration)} unit="m/s²" />
              <MetricCard label="Anlık hız" value={formatNumber(currentRolling.speed)} unit="m/s" tone="violet" />
              <MetricCard label="Açısal hız" value={formatNumber(currentRolling.angularSpeed)} unit="rad/s" tone="amber" />
              <MetricCard label="Gerekli statik μ" value={formatNumber(rolling.requiredStaticFrictionCoefficient, 3)} unit="" tone="emerald" />
              <MetricCard label="Sürtünme kuvveti" value={formatNumber(currentRolling.friction)} unit="N" />
              <MetricCard label="Öteleme enerjisi" value={formatNumber(currentRolling.translationalKineticEnergy)} unit="J" tone="violet" />
              <MetricCard label="Dönme enerjisi" value={formatNumber(currentRolling.rotationalKineticEnergy)} unit="J" tone="amber" />
              <MetricCard label="Mekanik enerji kaybı" value={formatNumber(currentRolling.dissipatedEnergy)} unit="J" tone="emerald" />
              <div className="col-span-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-900">
                <p className="font-extrabold">{currentRolling.rollingWithoutSlipping ? "Kaymadan yuvarlanıyor" : "Kayarak yuvarlanıyor"}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">{currentRolling.rollingWithoutSlipping ? "Temas noktası zemine göre anlık olarak durgun." : "Temas noktasında bağıl kayma var; sürtünme mekanik enerjinin bir kısmını ısıya dönüştürüyor."}</p>
              </div>
            </div>}
            {mode === "collision" && <div className="mt-3 grid grid-cols-2 gap-2">
              <MetricCard label="Momentum" value={formatNumber(currentCollision.momentum)} unit="kg·m/s" />
              <MetricCard label="Kinetik enerji" value={formatNumber(currentCollision.kineticEnergy)} unit="J" tone="violet" />
              <MetricCard label="Çarpışma anı" value={collision.collisionTime === null ? "Yok" : formatNumber(collision.collisionTime)} unit={collision.collisionTime === null ? "" : "s"} tone="amber" />
              <MetricCard label="Enerji kaybı" value={formatNumber(collision.energyLost)} unit="J" tone="emerald" />
              <MetricCard label="Araba 1 son hızı" value={formatNumber(collision.finalVelocity1)} unit="m/s" />
              <MetricCard label="Araba 2 son hızı" value={formatNumber(collision.finalVelocity2)} unit="m/s" tone="violet" />
            </div>}
            <div className="mt-3 rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <p className="font-extrabold">Şu anda ne oluyor?</p>
              <p className="mt-1">{interpretation}</p>
            </div>
          </div>

          <div className="xl:col-span-3"><ModelNote formula={formula} explanation={explanation} challenge={challenge} /></div>
        </aside>

          <div className="grid min-w-0 grid-cols-1 gap-3">
            {mode === "motion" && <>
              <ChartCard title="Konum – zaman" subtitle="Eğrinin eğimi anlık hızı verir." values={motionPositionValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title="Hız – zaman" subtitle="Doğrunun eğimi ivmedir." values={motionVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "force" && <>
              <ChartCard title="Konum – zaman" subtitle="Cisim duruyorsa konum çizgisi yatay kalır." values={forcePositionValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title="Hız – zaman" subtitle="Sürtünme yönü ve net kuvvet eğimi belirler." values={forceVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "projectile" && <>
              <ChartCard title="Yükseklik – zaman" subtitle="Tepe noktasında düşey hız sıfırdır." values={projectileHeightValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title="Düşey hız – zaman" subtitle={airResistance ? "Hava direnci düşey hareketi de etkiler." : "Eğim −g değerindedir."} values={projectileVerticalVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "circular" && <>
              <ChartCard title="Açısal konum – zaman" subtitle="Dönme açısı sabit açısal hızla artar." values={circularAngleValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="°" />
              <ChartCard title="Merkezcil ivme – zaman" subtitle="Sürat ve yarıçap sabitse sabit kalır." values={circularAccelerationValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s²" lineColor="#7c3aed" />
            </>}
            {mode === "spring" && <>
              <ChartCard title="Yay uzaması – zaman" subtitle="Sönüm varsa salınım genliği zamanla küçülür." values={springPositionValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title="Hız – zaman" subtitle="Denge noktasından geçerken sürat en yüksek değerine yaklaşır." values={springVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "wave" && <>
              <ChartCard title={waveKind === "spring" ? "Seçili yay halkası – zaman" : "Seçili ip noktası – zaman"} subtitle={waveKind === "spring" ? "Darbe bir halkadan diğerine aktarılır; halka yatay yönde titreşir." : "İp parçacığı denge konumu çevresinde enine titreşir."} values={waveParticleValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title={waveKind === "spring" ? "Halka hızı – zaman" : "Enine hız – zaman"} subtitle={waveKind === "spring" ? "Bağlı yaylar, komşu halkaların hızını birbirine aktarır." : "Yer değiştirme ve parçacık hızı arasında faz farkı vardır."} values={waveParticleVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "incline" && <>
              <ChartCard title="Eğim boyunca konum – zaman" subtitle="Statik sürtünme yeterliyse konum değişmez." values={inclinePositionValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m" />
              <ChartCard title="Eğim boyunca hız – zaman" subtitle="Sürtünme ve ağırlığın paralel bileşeni birlikte etki eder." values={inclineVelocityValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "pendulum" && <>
              <ChartCard title="Açısal konum – zaman" subtitle="Büyük açıda sin(θ) kullanılır; küçük açı doğrusal yaklaşımı değildir." values={pendulumAngleValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="°" />
              <ChartCard title="Mekanik enerji – zaman" subtitle="Sönüm yoksa korunur; pivot sönümünde azalır." values={pendulumEnergyValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="J" lineColor="#7c3aed" />
            </>}
            {mode === "collision" && <>
              <ChartCard title="Araba 1 hızı – zaman" subtitle="Temas anında çarpışma yasasına göre anlık hız değişimi." values={collisionVelocity1Values} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" />
              <ChartCard title="Araba 2 hızı – zaman" subtitle="Momentum aktarımı ve esneklik katsayısı." values={collisionVelocity2Values} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" lineColor="#7c3aed" />
            </>}
            {mode === "rolling" && <>
              <ChartCard title="Öteleme hızı – zaman" subtitle="Eğim boyunca hız; kayma ve yuvarlanma rejimine göre değişir." values={rollingSpeedValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="m/s" />
              <ChartCard title="Toplam kinetik enerji – zaman" subtitle="Öteleme ve dönme kinetik enerjisinin toplamı." values={rollingEnergyValues} elapsed={elapsed} duration={duration} onSeek={seekTo} unit="J" lineColor="#7c3aed" />
            </>}
          </div>
        </div>


      </div>

      <div className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs leading-5 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
        <p>Her deney, ekranda açıklanan fizik modelinin sınırları içinde hesaplanır. Atışta küresel cisim için kuadratik sürükleme ve yatay rüzgâr; eğik düzlemde sabit açılı rijit yüzey; sarkaçta noktasal kütle, kütlesiz-uzamayan ip ve viskoz pivot sönümü; çarpışmada tek boyutlu temas ve ihmal edilebilir dış yatay impuls; dalgada küçük eğimli, gerilmiş ideal ip varsayılır. Hava kaldırması, dönme/spin, yuvarlanma direnci, ip esnemesi ve üç boyutlu etkiler modele alınmamıştır; gerçek deneylerde bu etkiler sonucu değiştirebilir.</p>
      </div>
    </section>
  );
}
