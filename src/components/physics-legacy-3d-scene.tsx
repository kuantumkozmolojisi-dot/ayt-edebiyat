"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

type SceneMode = "motion" | "force" | "projectile" | "circular" | "spring" | "wave" | "incline" | "pendulum" | "collision" | "rolling";
type SceneParams = Record<string, number | string | boolean>;
type SceneState = {
  position?: number; velocity?: number; x?: number; y?: number; angle?: number;
  displacement?: number; angularPosition?: number; x1?: number; x2?: number;
  distance?: number; wave?: number[]; trajectory?: Array<[number, number]>;
};
type Props = { mode: SceneMode; params: SceneParams; state: SceneState; elapsed: number; running: boolean };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function makeMaterial(color: number, roughness = 0.42, transparent = false) {
  return new THREE.MeshStandardMaterial({
    color, roughness, metalness: 0.12, transparent,
    opacity: transparent ? 0.36 : 1,
    side: transparent ? THREE.DoubleSide : THREE.FrontSide
  });
}

function createScene(scene: THREE.Scene, mode: SceneMode, params: SceneParams) {
  const root = new THREE.Group();
  scene.add(root);
  const addBox = (size: [number, number, number], color: number, position: [number, number, number], parent = root) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), makeMaterial(color));
    mesh.position.set(...position); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
  };
  const addSphere = (radius: number, color: number, position: [number, number, number], parent = root) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 28, 20), makeMaterial(color, 0.24));
    mesh.position.set(...position); mesh.castShadow = true; parent.add(mesh); return mesh;
  };
  const addLine = (points: THREE.Vector3[], color = 0x0ea5e9, opacity = 1) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity });
    const object = new THREE.Line(geometry, material); root.add(object); return object;
  };
  const replaceLine = (object: THREE.Line, points: THREE.Vector3[]) => {
    object.geometry.dispose();
    object.geometry = new THREE.BufferGeometry().setFromPoints(points);
  };

  // A consistent four-wheel cart: wheels touch the track and sit outside the chassis.
  const createCart = (bodyColor: number, cabinColor: number) => {
    const cart = new THREE.Group();
    root.add(cart);
    addBox([0.84, 0.30, 0.72], bodyColor, [0, 0.34, 0], cart);
    addBox([0.46, 0.22, 0.54], cabinColor, [-0.06, 0.60, 0], cart);

    const wheels: THREE.Group[] = [];
    for (const x of [-0.25, 0.25]) {
      for (const z of [-0.42, 0.42]) {
        const wheel = new THREE.Group();
        wheel.position.set(x, 0.13, z);
        cart.add(wheel);

        const tyre = new THREE.Mesh(
          new THREE.CylinderGeometry(0.14, 0.14, 0.12, 28),
          makeMaterial(0x0f172a, 0.36)
        );
        tyre.rotation.x = Math.PI / 2;
        wheel.add(tyre);

        const hub = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.06, 0.125, 20),
          makeMaterial(0xcbd5e1, 0.28)
        );
        hub.rotation.x = Math.PI / 2;
        wheel.add(hub);
        wheels.push(wheel);
      }
    }

    return {
      cart,
      place(x: number, travelledDistance: number) {
        cart.position.x = x;
        wheels.forEach((wheel) => { wheel.rotation.z = -travelledDistance / 0.14; });
      }
    };
  };

  let update: (time: number, p: SceneParams, s: SceneState) => void = () => {};

  if (mode === "motion" || mode === "force") {
    addBox([6.8, 0.12, 1.25], 0x94a3b8, [0, -0.08, 0]);
    addBox([6.8, 0.04, 1.28], 0xdbeafe, [0, -0.15, 0]);
    for (let i = 0; i < 17; i += 1) addBox([0.035, 0.02, 1.26], 0x64748b, [-3.2 + i * 0.4, -0.005, 0]);
    const cart = createCart(mode === "motion" ? 0x2563eb : 0x7c3aed, 0x7dd3fc);
    const velocityArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1.12, 0), 0.8, 0x16a34a, 0.22, 0.13);
    const forceArrow = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1.56, 0), 0.65, 0xf97316, 0.2, 0.12);
    root.add(velocityArrow, forceArrow);
    update = (_t, _p, state) => {
      const x = clamp((state.position ?? 0) * 0.12, -2.65, 2.65);
      cart.place(x, x);
      const v = state.velocity ?? 0;
      velocityArrow.position.set(x, 1.12, 0);
      velocityArrow.setDirection(new THREE.Vector3(v < 0 ? -1 : 1, 0, 0));
      velocityArrow.setLength(clamp(Math.abs(v) * 0.12, 0.12, 1.15), 0.22, 0.13);
      velocityArrow.visible = Math.abs(v) > 0.02;
      forceArrow.position.set(x, 1.56, 0);
      forceArrow.setDirection(new THREE.Vector3(Number(_p.appliedForce ?? 1) < 0 ? -1 : 1, 0, 0));
      forceArrow.setLength(clamp(Math.abs(Number(_p.appliedForce ?? 0)) * 0.022, 0.12, 1.1), 0.2, 0.12);
      forceArrow.visible = mode === "force" && Math.abs(Number(_p.appliedForce ?? 0)) > 0.1;
    };
  } else if (mode === "projectile") {
    addBox([7, 0.12, 1.8], 0x94a3b8, [0, -1.95, 0]);
    const path = addLine([new THREE.Vector3(-3, -1.9, 0), new THREE.Vector3(3, -1.9, 0)], 0x0ea5e9, 0.9);
    const ball = addSphere(0.19, 0xf97316, [-3, -1.7, 0]);
    const start = addSphere(0.11, 0x16a34a, [-3, -1.9, 0]);
    update = (_t, _p, s) => {
      const points = s.trajectory ?? [];
      if (points.length > 1) {
        const maxX = Math.max(...points.map(point => point[0]), 0.5);
        const maxY = Math.max(...points.map(point => point[1]), 0.5);
        const vectorPoints = points.map(([x, y]) => new THREE.Vector3(-3 + (x / maxX) * 6, -1.85 + (y / maxY) * 3.1, 0));
        replaceLine(path, vectorPoints);
        ball.position.set(-3 + ((s.x ?? 0) / maxX) * 6, -1.85 + ((s.y ?? 0) / maxY) * 3.1, 0);
        start.position.copy(vectorPoints[0]);
      }
    };
  } else if (mode === "circular") {
    const radius = clamp(Number(params.radius ?? 3) * 0.52, 0.8, 2.2);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.045, 10, 96), makeMaterial(0x38bdf8));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.08; root.add(ring);
    addCylinder(0.2, 0.2, 0.7, 0x64748b, [0, 0.28, 0]);
    const orb = addSphere(0.23, 0xf97316, [radius, 0.25, 0]);
    const radial = new THREE.ArrowHelper(new THREE.Vector3(-1, 0, 0), new THREE.Vector3(radius, 0.5, 0), 0.75, 0x22c55e, 0.18, 0.12);
    root.add(radial);
    update = (_t, _p, s) => {
      const a = s.angle ?? 0; orb.position.set(radius * Math.cos(a), 0.25, radius * Math.sin(a));
      radial.position.copy(orb.position); radial.setDirection(new THREE.Vector3(-Math.cos(a), 0, -Math.sin(a)));
    };
  } else if (mode === "spring") {
    addBox([0.16, 2.2, 1.1], 0x64748b, [-2.6, 0.35, 0]);
    const mass = addBox([0.78, 0.78, 0.78], 0x2563eb, [0.7, 0.35, 0]);
    const spring = addLine([], 0x0ea5e9, 1);
    update = (_t, _p, s) => {
      const x = clamp(0.7 + (s.displacement ?? 0) * 1.35, -0.6, 1.8);
      mass.position.x = x;
      const pts: THREE.Vector3[] = [new THREE.Vector3(-2.5, 0.35, 0)];
      for (let i = 1; i <= 42; i += 1) {
        const u = i / 42; pts.push(new THREE.Vector3(-2.5 + (x - 0.4 + 2.5) * u, 0.35 + Math.sin(u * Math.PI * 20) * 0.16, 0));
      }
      pts.push(new THREE.Vector3(x - 0.4, 0.35, 0)); replaceLine(spring, pts);
    };
  } else if (mode === "wave") {
    const rope = addLine([], 0x0ea5e9, 1);
    const guides = addLine([new THREE.Vector3(-3, 0, 0), new THREE.Vector3(3, 0, 0)], 0x94a3b8, 0.45);
    update = (_t, _p, s) => {
      const wave = s.wave ?? [];
      const count = Math.max(2, wave.length);
      const pts = Array.from({ length: count }, (_, i) => new THREE.Vector3(-3 + (i / (count - 1)) * 6, (wave[i] ?? 0) * 7, 0));
      replaceLine(rope, pts); guides.visible = true;
    };
  } else if (mode === "incline") {
    const angle = clamp(Number(params.angleDegrees ?? 30), 0, 60) * Math.PI / 180;
    const ramp = addBox([5.8, 0.18, 1.65], 0x94a3b8, [0, 0, 0]);
    ramp.rotation.z = -angle; ramp.position.y = 0.45;
    const block = addBox([0.78, 0.62, 0.72], 0x7c3aed, [-2.2, 1.2, 0]);
    // Offset the block by both half-thicknesses so its lower face sits on the ramp,
    // rather than intersecting the ramp mesh.
    const normalOffset = 0.09 + 0.31;
    update = (_t, p, s) => {
      const theta = clamp(Number(p.angleDegrees ?? 30), 0, 60) * Math.PI / 180;
      ramp.rotation.z = -theta;
      const distance = clamp(s.position ?? 0, -0.4, 5.4);
      block.position.set(
        -2.4 + normalOffset * Math.sin(theta) + distance * Math.cos(theta),
        0.45 + 2.4 * Math.sin(theta) + normalOffset * Math.cos(theta) - distance * Math.sin(theta),
        0
      );
      block.rotation.z = -theta;
    };
  } else if (mode === "pendulum") {
    const pivot = addSphere(0.13, 0x475569, [0, 2.1, 0]);
    const bob = addSphere(0.34, 0xf97316, [0, 0, 0]);
    const rod = addLine([new THREE.Vector3(0, 2.1, 0), new THREE.Vector3(0, 0, 0)], 0x64748b, 1);
    update = (_t, p, s) => {
      const length = clamp(Number(p.length ?? 1.5), 0.5, 2.2);
      const angle = s.angle ?? 0;
      const x = length * Math.sin(angle); const y = 2.1 - length * Math.cos(angle);
      bob.position.set(x, y, 0);
      const bobDirection = bob.position.clone().sub(pivot.position).normalize();
      const rodEnd = bob.position.clone().addScaledVector(bobDirection, -0.34);
      replaceLine(rod, [pivot.position.clone(), rodEnd]);
    };
  } else if (mode === "collision") {
    addBox([7, 0.12, 1.25], 0x94a3b8, [0, -0.1, 0]);
    const cartA = createCart(0x2563eb, 0x7dd3fc);
    const cartB = createCart(0xf97316, 0xfde68a);
    update = (_t, _p, s) => {
      const positionA = s.x1 ?? 0;
      const positionB = s.x2 ?? 3;
      const center = (positionA + positionB) / 2;
      const x1 = clamp((positionA - center) * 0.38, -2.9, 2.9);
      const x2 = clamp((positionB - center) * 0.38, -2.9, 2.9);
      cartA.place(x1, positionA);
      cartB.place(x2, positionB);
    };
  } else if (mode === "rolling") {
    const angle = clamp(Number(params.angleDegrees ?? 20), 5, 40) * Math.PI / 180;
    const ramp = addBox([6, 0.18, 1.7], 0x94a3b8, [0, 0, 0]); ramp.rotation.z = -angle; ramp.position.y = 0.55;
    const wheel = new THREE.Group(); root.add(wheel);
    const rollingRadius = 0.48;
    const rampHalfThickness = 0.09;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(rollingRadius, rollingRadius, 0.24, 40), makeMaterial(0x0ea5e9, 0.25));
    disc.rotation.x = Math.PI / 2; // axle points across the ramp; wheel spins around its normal
    wheel.add(disc);
    const hub = addSphere(0.12, 0xf97316, [0, 0, 0], wheel);
    update = (_t, p, s) => {
      const theta = clamp(Number(p.angleDegrees ?? 20), 5, 40) * Math.PI / 180;
      ramp.rotation.z = -theta;
      const distance = clamp(s.distance ?? 0, 0, Number(p.rampLength ?? 6));
      const normalOffset = rampHalfThickness + rollingRadius;
      wheel.position.set(
        -2.45 + normalOffset * Math.sin(theta) + distance * Math.cos(theta),
        0.55 + 2.45 * Math.sin(theta) + normalOffset * Math.cos(theta) - distance * Math.sin(theta),
        0
      );
      wheel.rotation.z = s.angularPosition ?? 0;
      hub.position.set(0, 0, 0);
    };
  }

  function addCylinder(radiusTop: number, radiusBottom: number, height: number, color: number, position: [number, number, number]) {
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 32), makeMaterial(color));
    cylinder.position.set(...position); root.add(cylinder); return cylinder;
  }

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(22, 22), makeMaterial(0xe2e8f0));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.28; root.add(floor);
  const grid = new THREE.GridHelper(18, 18, 0x93c5fd, 0xcbd5e1); grid.position.y = -0.27; root.add(grid);
  return { update, root };
}

export default function LegacyPhysics3DScene({ mode, params, state, elapsed, running }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const liveRef = useRef({ params, state, elapsed });
  const runtimeRef = useRef<ReturnType<typeof createScene> | null>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  useEffect(() => { liveRef.current = { params, state, elapsed }; }, [params, state, elapsed]);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let renderer: THREE.WebGLRenderer | null = null;
    let controls: OrbitControls | null = null;
    let frame = 0; let disposed = false; let observer: ResizeObserver | null = null;
    try {
      const scene = new THREE.Scene(); scene.background = new THREE.Color(0xeaf4ff);
      scene.fog = new THREE.Fog(0xeaf4ff, 12, 26);
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 70); camera.position.set(7, 5.5, 9);
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      const initialWidth = Math.max(1, host.clientWidth);
      const initialHeight = Math.max(180, host.clientHeight);
      renderer.setSize(initialWidth, initialHeight, false);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.display = "block"; renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%"; renderer.domElement.style.touchAction = "pan-y";
      renderer.domElement.setAttribute("aria-label", "Döndürülebilir üç boyutlu fizik simülasyonu");
      host.appendChild(renderer.domElement);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x64748b, 2));
      const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(6, 9, 7); scene.add(key);
      const rim = new THREE.PointLight(0x7dd3fc, 1, 22); rim.position.set(-5, 4, -4); scene.add(rim);
      controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 0.45, 0); controls.enableDamping = true; controls.dampingFactor = 0.075;
      controls.enablePan = false; controls.minDistance = 5; controls.maxDistance = 16;
      runtimeRef.current = createScene(scene, mode, liveRef.current.params);
      setSupported(true);
      const resize = () => {
        if (!renderer || disposed) return;
        const width = Math.max(1, host.clientWidth);
        const height = Math.max(180, host.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      observer = new ResizeObserver(resize); observer.observe(host); resize();
      const animate = () => {
        if (disposed || !renderer || !controls) return;
        frame = requestAnimationFrame(animate);
        const live = liveRef.current;
        runtimeRef.current?.update(live.elapsed, live.params, live.state);
        controls.update(); renderer.render(scene, camera);
      };
      animate();
      return () => {
        disposed = true; cancelAnimationFrame(frame); observer?.disconnect(); controls?.dispose(); runtimeRef.current = null;
        scene.traverse((object) => {
          const mesh = object as THREE.Mesh;
          mesh.geometry?.dispose?.();
          if (Array.isArray(mesh.material)) mesh.material.forEach(material => material.dispose());
          else if (mesh.material) mesh.material.dispose();
        });
        renderer?.dispose(); if (renderer?.domElement.parentElement === host) host.removeChild(renderer.domElement);
      };
    } catch {
      setSupported(false); renderer?.dispose(); return () => { disposed = true; };
    }
  }, [mode]);
  return (
    <div className="relative overflow-hidden rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 via-white to-indigo-100 dark:border-sky-400/20 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950">
      <div className="absolute left-3 top-3 z-10 rounded-full border border-white/80 bg-white/85 px-3 py-1.5 text-[10px] font-black tracking-wide text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900/85 dark:text-slate-200">3B ETKİLEŞİMLİ SAHNE</div>
      <div className="absolute right-3 top-3 z-10 rounded-full bg-slate-900/75 px-3 py-1.5 text-[10px] font-bold text-white">Dokun · Sürükle · Döndür · Yakınlaştır</div>
      <div ref={hostRef} className="h-[210px] w-full sm:h-[280px] lg:h-[330px]" />
      {supported === false && <div className="absolute inset-0 flex items-center justify-center bg-slate-100/95 p-6 text-center text-xs font-semibold text-slate-600 dark:bg-slate-900/95 dark:text-slate-300">Bu cihazda WebGL açılamadı. Hesaplamalar ve grafikler çalışmaya devam eder; 3B görünüm için tarayıcı donanım hızlandırmasını kontrol edebilirsin.</div>}
      <div className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-white/80 px-2.5 py-1 text-[10px] font-bold text-slate-600 dark:bg-slate-900/80 dark:text-slate-300">{elapsed.toFixed(1)} s · {running ? "Çalışıyor" : "Duraklatıldı"}</div>
    </div>
  );
}
