import assert from "node:assert/strict";
import {
  motionState,
  forceState,
  buildProjectileTrajectory,
  circularState,
  buildSpringTrajectory,
  waveState
} from "../src/lib/physics-simulation-engine.mjs";

const close = (actual, expected, tolerance, label) => {
  assert.ok(Math.abs(actual - expected) <= tolerance, label + ": expected " + expected + ", received " + actual);
};

const motion = motionState({ initialPosition: 10, initialVelocity: 3, acceleration: 2 }, 4);
close(motion.position, 38, 1e-10, "constant-acceleration position");
close(motion.velocity, 11, 1e-10, "constant-acceleration velocity");

const restingBlock = forceState({
  mass: 10,
  appliedForce: 40,
  staticFrictionCoefficient: 0.5,
  kineticFrictionCoefficient: 0.3,
  gravity: 9.81
}, 3);
assert.equal(restingBlock.frictionMode, "static");
close(restingBlock.position, 0, 1e-10, "static friction holds the block");
close(restingBlock.friction, -40, 1e-10, "static friction matches sub-threshold force");

const movingBlock = forceState({
  mass: 10,
  appliedForce: 70,
  staticFrictionCoefficient: 0.5,
  kineticFrictionCoefficient: 0.3,
  gravity: 9.81
}, 2);
const expectedAcceleration = (70 - 0.3 * 10 * 9.81) / 10;
close(movingBlock.acceleration, expectedAcceleration, 1e-8, "kinetic-friction acceleration");
close(movingBlock.velocity, expectedAcceleration * 2, 0.015, "kinetic-friction velocity");
close(movingBlock.position, 0.5 * expectedAcceleration * 4, 0.02, "kinetic-friction position");

const deceleratingBlock = forceState({
  mass: 10,
  appliedForce: 0,
  initialVelocity: 5,
  staticFrictionCoefficient: 0.6,
  kineticFrictionCoefficient: 0.4,
  gravity: 10
}, 3);
close(deceleratingBlock.velocity, 0, 0.015, "kinetic friction stops the block");
close(deceleratingBlock.position, 3.125, 0.025, "block stops without reversing under static friction");

const vacuum = buildProjectileTrajectory({
  launchSpeed: 20,
  angleDegrees: 45,
  launchHeight: 0,
  gravity: 9.81,
  airResistance: false,
  mass: 1,
  dragCoefficient: 0.47,
  area: 0.01,
  airDensity: 1.225
}, 0.005);
const angle = Math.PI / 4;
close(vacuum.flightTime, (2 * 20 * Math.sin(angle)) / 9.81, 0.01, "vacuum flight time");
close(vacuum.range, (20 * 20 * Math.sin(2 * angle)) / 9.81, 0.03, "vacuum range");
close(vacuum.maxHeight, (20 * 20 * Math.sin(angle) ** 2) / (2 * 9.81), 0.01, "vacuum maximum height");
close(vacuum.stateAt(vacuum.flightTime).y, 0, 1e-10, "projectile lands at ground level");

const elevatedHorizontal = buildProjectileTrajectory({
  launchSpeed: 10,
  angleDegrees: 0,
  launchHeight: 10,
  gravity: 9.81,
  airResistance: false,
  mass: 1,
  dragCoefficient: 0.47,
  area: 0.01,
  airDensity: 1.225
}, 0.005);
close(elevatedHorizontal.flightTime, Math.sqrt((2 * 10) / 9.81), 0.01, "horizontal launch flight time from height");

const withDrag = buildProjectileTrajectory({
  launchSpeed: 20,
  angleDegrees: 45,
  launchHeight: 0,
  gravity: 9.81,
  airResistance: true,
  mass: 0.2,
  dragCoefficient: 0.47,
  area: 0.02,
  airDensity: 1.225
}, 0.005);
assert.ok(withDrag.range < vacuum.range, "quadratic air resistance must reduce the range in this reference setup");
assert.ok(withDrag.maxHeight < vacuum.maxHeight, "quadratic air resistance must reduce the maximum height");
assert.ok(withDrag.points.every((point) => Number.isFinite(point.x + point.y + point.vx + point.vy)), "drag trajectory must remain finite");

const circular = circularState({ radius: 2, speed: 4, mass: 3 }, 0);
close(circular.angularSpeed, 2, 1e-12, "angular speed");
close(circular.period, Math.PI, 1e-12, "period");
close(circular.centripetalAcceleration, 8, 1e-12, "centripetal acceleration");
close(circular.centripetalForce, 24, 1e-12, "centripetal force");



const springConfig = {
  mass: 1,
  springConstant: 16,
  dampingCoefficient: 0.4,
  initialDisplacement: 0.25,
  initialVelocity: 0
};
const spring = buildSpringTrajectory(springConfig, 0.0025);
close(spring.naturalPeriod, Math.PI / 2, 1e-12, "spring natural period");
close(spring.stateAt(0).displacement, 0.25, 1e-12, "spring initial displacement");
close(spring.stateAt(0).springForce, -4, 1e-12, "Hooke restoring force");
assert.ok(spring.stateAt(0.5).displacement < spring.stateAt(0).displacement, "spring must move back toward equilibrium after release");
assert.ok(
  spring.points.at(-1).displacement ** 2 + spring.points.at(-1).velocity ** 2 <
    spring.points[0].displacement ** 2 + spring.points[0].velocity ** 2,
  "damping must reduce oscillator amplitude and energy envelope"
);

const wave = waveState({ amplitude: 0.5, wavelength: 4, frequency: 2 }, 0, 1);
close(wave.waveSpeed, 8, 1e-12, "travelling wave speed");
close(wave.displacement, 0.5, 1e-12, "travelling wave displacement at quarter wavelength");
close(wave.transverseVelocity, 0, 1e-10, "wave particle velocity at maximum displacement");

console.log("Physics simulation engine checks passed: kinematics, static/kinetic friction, force balance, stopping, projectile range/time/height, launch height, quadratic drag, circular motion, damped spring and travelling waves.");
