import assert from "node:assert/strict";
import {
  ADVANCED_EXPERIMENTS,
  calculateAdvancedExperiment,
  isAdvancedMissionComplete
} from "../src/lib/physics-advanced-engine.mjs";

assert.equal(ADVANCED_EXPERIMENTS.length, 15, "fifteen additional physics experiments must be registered");
const ids = new Set();
for (const experiment of ADVANCED_EXPERIMENTS) {
  assert.ok(!ids.has(experiment.id), "experiment IDs must be unique");
  ids.add(experiment.id);
  const result = calculateAdvancedExperiment(experiment.id, experiment.defaults, 4);
  assert.ok(result.metrics.length >= 3, experiment.id + " must expose at least three live measurements");
  assert.ok(result.graph.length >= 20, experiment.id + " must expose a useful graph");
  assert.ok(result.metrics.every((metric) => Number.isFinite(metric.value)), experiment.id + " measurements must remain finite");
  assert.ok(result.graph.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y)), experiment.id + " graph values must remain finite");
  assert.ok(result.formula.length > 4 && result.note.length > 10, experiment.id + " must explain its model");
}

const coaster = calculateAdvancedExperiment("coaster", { ...ADVANCED_EXPERIMENTS[0].defaults, height: 20, loss: 0 }, 12);
assert.ok(Math.abs(coaster.metrics[0].value - Math.sqrt(2 * 9.80665 * 20)) < 1e-8, "frictionless coaster must follow mechanical energy conservation");

const orbitA = calculateAdvancedExperiment("orbit", ADVANCED_EXPERIMENTS[1].defaults, 0);
const orbitB = calculateAdvancedExperiment("orbit", { ...ADVANCED_EXPERIMENTS[1].defaults, radius: 14000 }, 0);
assert.ok(orbitB.metrics[1].value > orbitA.metrics[1].value, "larger circular orbit must have a longer period");

const torque = calculateAdvancedExperiment("torque", { ...ADVANCED_EXPERIMENTS[2].defaults, angle: 90 }, 2);
assert.ok(torque.metrics[0].value > 0 && torque.metrics[3].value > 0, "perpendicular force must generate torque and angular speed");

const buoyancy = calculateAdvancedExperiment("buoyancy", { ...ADVANCED_EXPERIMENTS[3].defaults, objectDensity: 500 }, 0);
assert.equal(buoyancy.status, "Yüzüyor", "less-dense object must float");
const sinking = calculateAdvancedExperiment("buoyancy", { ...ADVANCED_EXPERIMENTS[3].defaults, objectDensity: 1500 }, 0);
assert.equal(sinking.status, "Tam batmış durumda", "denser object must be fully submerged");

const press = calculateAdvancedExperiment("hydraulic", ADVANCED_EXPERIMENTS[4].defaults, 0);
assert.ok(Math.abs(press.metrics[1].value * press.metrics[2].value - press.metrics[3].value) < 1e-8, "ideal hydraulic press must conserve work");

const thermo = calculateAdvancedExperiment("thermo", { ...ADVANCED_EXPERIMENTS[6].defaults, process: "adiabatic" }, 12);
assert.ok(Math.abs(thermo.metrics[2].value) > 0 && thermo.status.includes("Q = 0"), "adiabatic expansion must do work without heat transfer");

const doppler = calculateAdvancedExperiment("doppler", { ...ADVANCED_EXPERIMENTS[8].defaults, sourceSpeed: 80 }, 0);
assert.ok(doppler.metrics[0].value > doppler.metrics[1].value, "approaching source must increase observed frequency");

const lens = calculateAdvancedExperiment("optics", { ...ADVANCED_EXPERIMENTS[9].defaults, objectDistance: 6 }, 0);
assert.equal(lens.status, "Sanal görüntü", "object inside focal length must produce a virtual image");

const parallel = calculateAdvancedExperiment("circuit", { ...ADVANCED_EXPERIMENTS[11].defaults, connection: "parallel" }, 0);
const series = calculateAdvancedExperiment("circuit", { ...ADVANCED_EXPERIMENTS[11].defaults, connection: "series" }, 0);
assert.ok(parallel.metrics[0].value < series.metrics[0].value, "parallel equivalent resistance must be below both series equivalent resistance");

const capacitor = calculateAdvancedExperiment("capacitor", { ...ADVANCED_EXPERIMENTS[12].defaults, mode: "charge" }, 12);
assert.ok(capacitor.metrics[1].value > ADVANCED_EXPERIMENTS[12].defaults.capacitance * ADVANCED_EXPERIMENTS[12].defaults.voltage * 0.9, "five time constants must nearly complete RC charging");

const induction = calculateAdvancedExperiment("induction", { ...ADVANCED_EXPERIMENTS[14].defaults, turns: 600 }, 0);
assert.ok(induction.metrics[1].value > 1, "induction peak emf must scale with turns");

assert.equal(
  isAdvancedMissionComplete("buoyancy", { ...ADVANCED_EXPERIMENTS[3].defaults, objectDensity: 500 }, buoyancy),
  true,
  "mission checker must accept a floating-body setup"
);


// Test every experiment at both ends of every exposed control range. This catches
// non-finite calculations that are easy to miss when validating defaults only.
for (const experiment of ADVANCED_EXPERIMENTS) {
  for (const boundary of ["min", "max"]) {
    const params = { ...experiment.defaults };
    for (const parameter of experiment.parameters) {
      if (parameter.type === "select") {
        const choices = parameter.options ?? [];
        if (choices.length > 0) {
          params[parameter.key] = choices[boundary === "min" ? 0 : choices.length - 1].value;
        }
      } else if (Number.isFinite(parameter[boundary])) {
        params[parameter.key] = parameter[boundary];
      }
    }

    const result = calculateAdvancedExperiment(experiment.id, params, experiment.duration);
    assert.ok(
      result.metrics.every((metric) => Number.isFinite(metric.value)),
      experiment.id + " " + boundary + " controls must keep all measurements finite"
    );
    assert.ok(
      result.graph.length >= 20 && result.graph.every((point) => Number.isFinite(point.x) && Number.isFinite(point.y)),
      experiment.id + " " + boundary + " controls must keep its graph finite"
    );
  }
}

console.log("Advanced physics checks passed: 15 models, energy, gravity, torque, fluids, gas, thermodynamics, waves, Doppler, optics, electricity, magnetism and induction, including every parameter boundary.");
