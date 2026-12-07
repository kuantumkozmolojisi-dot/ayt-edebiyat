import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { ADVANCED_EXPERIMENTS } from "../src/lib/physics-advanced-engine.mjs";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const [legacyScene, advancedScene, legacyLab, advancedLab] = await Promise.all([
  read("../src/components/physics-legacy-3d-scene.tsx"),
  read("../src/components/physics-3d-scene.tsx"),
  read("../src/components/physics-simulation-lab.tsx"),
  read("../src/components/physics-advanced-lab.tsx")
]);

const legacyModes = [
  "motion", "force", "projectile", "circular", "spring",
  "wave", "incline", "pendulum", "collision", "rolling"
];
for (const mode of legacyModes) {
  assert.ok(
    legacyScene.includes('"'+mode+'"') && legacyLab.includes('"'+mode+'"'),
    "legacy scene and lab must both retain the " + mode + " experiment"
  );
}
assert.equal(legacyModes.length, 10);

for (const experiment of ADVANCED_EXPERIMENTS) {
  assert.ok(
    advancedScene.includes('experiment === "' + experiment.id + '"'),
    "3D scene branch missing for " + experiment.id
  );
}
assert.equal(ADVANCED_EXPERIMENTS.length, 15);

// Regression checks for the visual defects found in the 3D scene audit.
assert.ok(legacyScene.includes("const createCart = (bodyColor: number, cabinColor: number) =>"), "legacy carts must use the aligned multi-wheel chassis");
assert.ok(legacyScene.includes("normalOffset = 0.09 + 0.31"), "incline block must clear ramp thickness and rest on the surface");
assert.ok(legacyScene.includes("disc.rotation.x = Math.PI / 2"), "rolling wheel axle must run across the ramp");
assert.ok(legacyScene.includes("wheel.rotation.z = s.angularPosition"), "rolling wheel must rotate around its axle");
assert.ok(legacyScene.includes("rodEnd = bob.position.clone().addScaledVector(bobDirection, -0.34)"), "pendulum rod must stop at the bob surface");
assert.ok(advancedScene.includes("car.position.set(p.x, p.y + 0.34, p.z)"), "coaster car wheels must contact the rail height");
assert.ok(advancedScene.includes("car.rotation.set(0, 0, Math.atan2(tangent.y, tangent.x))"), "coaster chassis must align to track tangent");
assert.ok(!advancedScene.includes("sphere(1.25, 0xf59e0b"), "orbit scene must not hide one opaque planet inside another");
assert.ok(advancedScene.includes("mesh(new THREE.BoxGeometry(2.5, 0.13, 0.15)"), "torque arm must be attached using the scene parent helper");
assert.ok(advancedScene.includes("surfaceY + bodyHeight / 2 - submergedFraction * bodyHeight"), "floating object height must follow displaced-fluid fraction");
assert.ok(advancedScene.includes("piston1.position.y = 0.95 - inputTravel"), "hydraulic input piston must move down");
assert.ok(advancedScene.includes("0.95 + THREE.MathUtils.clamp(inputTravel * areaRatio"), "hydraulic output piston must rise by area ratio");
assert.ok(!advancedScene.includes("Math.random()"), "gas particle positions must be reproducible");
assert.ok(advancedScene.includes("(volumeRatio - 1) * 0.24"), "thermodynamic piston must move in the volume-change direction");
assert.ok(advancedScene.includes("const objectX = -THREE.MathUtils.clamp(doValue/25"), "lens object position must respond to object distance");
assert.ok(advancedScene.includes("const parallelGroup = new THREE.Group()"), "parallel circuit wiring must have its own connected layout");
assert.ok(advancedScene.includes("const equivalent = parallel ? 1 / (1 / r1 + 1 / r2) : r1 + r2"), "circuit animation must use the selected connection model");

// Mobile layout regression checks: each experiment keeps a broad scene first,
// with the parameter cards directly below it and arranged in easy-to-tap columns.
assert.ok(legacyLab.includes("grid min-w-0 grid-cols-1 items-start gap-4"), "legacy lab must keep the experiment scene full width");
assert.ok(advancedLab.includes("min-w-0 space-y-3"), "advanced lab must keep the experiment scene full width");
assert.ok(legacyLab.includes("mt-4 grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3"), "legacy parameters must be arranged in a compact horizontal grid below the scene");
assert.ok(advancedLab.includes("mt-3 grid grid-cols-2 gap-2 sm:grid-cols-2 xl:grid-cols-3"), "advanced parameters must be arranged in a compact horizontal grid below the scene");
assert.ok(legacyLab.includes("Maximize2") && legacyLab.includes("Tam ekran"), "embedded legacy experiments must expose fullscreen control");
assert.ok(advancedLab.includes("Maximize2") && advancedLab.includes("toggleFullscreen"), "advanced experiments must expose fullscreen control");
assert.ok(legacyScene.includes("h-[290px] w-full sm:h-[380px] lg:h-[460px]"), "legacy WebGL canvas must use the enlarged full-width scene");
assert.ok(advancedScene.includes("h-[290px] w-full sm:h-[380px] lg:h-[460px]"), "advanced WebGL canvas must use the enlarged full-width scene");

console.log("Physics scene checks passed: all 10 legacy + 15 advanced scene branches, aligned models, enlarged full-width 3D scenes, fullscreen controls, and horizontal parameter cards.");

