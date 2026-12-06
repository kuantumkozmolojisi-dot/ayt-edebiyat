import assert from "node:assert/strict";
import {
  motionState,
  forceState,
  buildProjectileTrajectory,
  circularState,
  buildSpringTrajectory,
  waveState,
  inclinedPlaneState,
  buildPendulumTrajectory,
  buildCollisionSimulation,
  buildLongitudinalSpringWave,
  buildRollingInclineSimulation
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

const wave = waveState({ amplitude: 0.1, tension: 100, linearDensity: 0.25, frequency: 5 }, 0, 1);
close(wave.waveSpeed, 20, 1e-12, "string wave speed from tension and linear density");
close(wave.wavelength, 4, 1e-12, "string wavelength derived from speed and frequency");
close(wave.displacement, 0.1, 1e-12, "travelling wave displacement at quarter wavelength");
close(wave.amplitude, 0.1, 1e-12, "small-slope string wave retains valid amplitude");
close(wave.transverseVelocity, 0, 1e-10, "wave particle velocity at maximum displacement");
assert.ok(wave.averagePower > 0, "a nonzero travelling wave must carry positive average power");

const tailwind = buildProjectileTrajectory({
  launchSpeed: 20,
  angleDegrees: 35,
  launchHeight: 0,
  gravity: 9.81,
  airResistance: true,
  mass: 0.2,
  dragCoefficient: 0.47,
  area: 0.02,
  airDensity: 1.225,
  windVelocityX: 5
}, 0.0025);
const headwind = buildProjectileTrajectory({
  launchSpeed: 20,
  angleDegrees: 35,
  launchHeight: 0,
  gravity: 9.81,
  airResistance: true,
  mass: 0.2,
  dragCoefficient: 0.47,
  area: 0.02,
  airDensity: 1.225,
  windVelocityX: -5
}, 0.0025);
assert.ok(tailwind.range > headwind.range, "tailwind must increase range relative to headwind in this reference setup");

const inclineHeld = inclinedPlaneState({
  mass: 2,
  angleDegrees: 20,
  gravity: 10,
  appliedForce: 0,
  staticFrictionCoefficient: 0.5,
  kineticFrictionCoefficient: 0.3,
  initialVelocity: 0
}, 2);
assert.equal(inclineHeld.frictionMode, "static");
close(inclineHeld.position, 0, 1e-10, "static friction holds a block below the incline threshold");
close(inclineHeld.normalForce, 2 * 10 * Math.cos(Math.PI / 9), 1e-10, "incline normal force mg cos(theta)");

const inclineSliding = inclinedPlaneState({
  mass: 2,
  angleDegrees: 30,
  gravity: 10,
  appliedForce: 0,
  staticFrictionCoefficient: 0.2,
  kineticFrictionCoefficient: 0.1,
  initialVelocity: 0
}, 1);
const inclineExpectedAcceleration = 10 * Math.sin(Math.PI / 6) - 0.1 * 10 * Math.cos(Math.PI / 6);
close(inclineSliding.acceleration, inclineExpectedAcceleration, 1e-9, "incline acceleration with kinetic friction");
close(inclineSliding.velocity, inclineExpectedAcceleration, 0.01, "incline speed after one second");

const inclineStop = inclinedPlaneState({
  mass: 2,
  angleDegrees: 0,
  gravity: 10,
  appliedForce: 0,
  staticFrictionCoefficient: 0.6,
  kineticFrictionCoefficient: 0.5,
  initialVelocity: 2
}, 1);
close(inclineStop.velocity, 0, 1e-9, "incline block stops under kinetic friction and remains held by static friction");
close(inclineStop.position, 0.4, 1e-6, "incline block stopping distance");

const pendulum = buildPendulumTrajectory({
  mass: 1,
  length: 1,
  gravity: 9.81,
  initialAngleDegrees: 5,
  initialAngularVelocity: 0,
  dampingCoefficient: 0
}, 0.0025);
close(pendulum.estimatedPeriod, pendulum.smallAnglePeriod, 0.015, "small-angle pendulum period");
assert.ok(pendulum.stateAt(0.5).angularVelocity < 0, "released pendulum must initially accelerate toward equilibrium");
close(pendulum.stateAt(0).tension, 9.81 * Math.cos(5 * Math.PI / 180), 1e-10, "pendulum string tension at release");
const pendulumEnergy = pendulum.points.map((point) => point.mechanicalEnergy);
assert.ok(
  Math.max(...pendulumEnergy) - Math.min(...pendulumEnergy) < 0.0001,
  "undamped pendulum mechanical energy must remain approximately conserved"
);

const dampedPendulum = buildPendulumTrajectory({
  mass: 1,
  length: 1,
  gravity: 9.81,
  initialAngleDegrees: 50,
  initialAngularVelocity: 0,
  dampingCoefficient: 0.08
}, 0.0025);
assert.ok(
  dampedPendulum.stateAt(dampedPendulum.duration).mechanicalEnergy <
    dampedPendulum.stateAt(0).mechanicalEnergy,
  "pivot damping must dissipate pendulum mechanical energy"
);
assert.ok(
  dampedPendulum.estimatedPeriod > dampedPendulum.smallAnglePeriod,
  "large-angle pendulum period must exceed the small-angle approximation"
);


const negativeAnglePendulum = buildPendulumTrajectory({
  mass: 1,
  length: 1,
  gravity: 9.81,
  initialAngleDegrees: -50,
  initialAngularVelocity: 0,
  dampingCoefficient: 0
}, 0.0025);
assert.ok(
  negativeAnglePendulum.estimatedPeriod > negativeAnglePendulum.smallAnglePeriod,
  "negative large-angle pendulum must also measure its full period"
);

const elasticCollision = buildCollisionSimulation({
  mass1: 1,
  mass2: 1,
  initialVelocity1: 2,
  initialVelocity2: 0,
  separation: 4,
  restitution: 1
});
close(elasticCollision.collisionTime, 2, 1e-12, "elastic collision time");
close(elasticCollision.cartLength, 0.8, 1e-12, "collision cart contact length");
close(elasticCollision.stateAt(elasticCollision.collisionTime).x2 - elasticCollision.stateAt(elasticCollision.collisionTime).x1, elasticCollision.cartLength, 1e-12, "cart centers remain one cart length apart at impact");
close(elasticCollision.finalVelocity1, 0, 1e-12, "equal-mass elastic collision first cart speed");
close(elasticCollision.finalVelocity2, 2, 1e-12, "equal-mass elastic collision second cart speed");
close(elasticCollision.momentumAfter, elasticCollision.momentumBefore, 1e-12, "elastic collision momentum conservation");
close(elasticCollision.kineticEnergyAfter, elasticCollision.kineticEnergyBefore, 1e-12, "elastic collision kinetic energy conservation");

const inelasticCollision = buildCollisionSimulation({
  mass1: 1,
  mass2: 1,
  initialVelocity1: 2,
  initialVelocity2: 0,
  separation: 4,
  restitution: 0
});
close(inelasticCollision.finalVelocity1, 1, 1e-12, "perfectly inelastic common velocity cart one");
close(inelasticCollision.finalVelocity2, 1, 1e-12, "perfectly inelastic common velocity cart two");
close(inelasticCollision.momentumAfter, inelasticCollision.momentumBefore, 1e-12, "inelastic collision momentum conservation");
close(inelasticCollision.energyLost, 1, 1e-12, "inelastic collision kinetic energy loss");

const separatingCarts = buildCollisionSimulation({
  mass1: 1,
  mass2: 1,
  initialVelocity1: -1,
  initialVelocity2: 1,
  separation: 3,
  restitution: 1
});
assert.equal(separatingCarts.collisionTime, null, "carts moving apart must not collide");


const longitudinalWaveConfig = {
  massPerCoil: 0.05,
  springConstant: 25,
  dampingCoefficient: 0,
  coilSpacing: 0.1,
  initialPulseVelocity: 0.4,
  coilCount: 41
};
const longitudinalWave = buildLongitudinalSpringWave(longitudinalWaveConfig, 0.001);
close(longitudinalWave.waveSpeed, 0.1 * Math.sqrt(25 / 0.05), 1e-12, "longitudinal lattice wave speed");
assert.equal(longitudinalWave.stateAt(0).displacements[0], 0, "fixed spring boundary starts at equilibrium");
assert.equal(longitudinalWave.stateAt(0).velocities[0], 0, "fixed spring boundary has zero velocity");
assert.ok(
  longitudinalWave.stateAt(0.5).displacements.some((value, index) => index < 18 && Math.abs(value) > 1e-6),
  "longitudinal pulse must propagate away from the spring center"
);
const longitudinalEnergy = longitudinalWave.points.map((point) => point.mechanicalEnergy);
assert.ok(
  (Math.max(...longitudinalEnergy) - Math.min(...longitudinalEnergy)) / longitudinalEnergy[0] < 0.001,
  "undamped discrete spring wave must approximately conserve mechanical energy"
);

const dampedLongitudinalWave = buildLongitudinalSpringWave({
  ...longitudinalWaveConfig,
  dampingCoefficient: 0.02
}, 0.001);
assert.ok(
  dampedLongitudinalWave.stateAt(dampedLongitudinalWave.duration).mechanicalEnergy <
    dampedLongitudinalWave.stateAt(0).mechanicalEnergy,
  "viscous coupling must dissipate longitudinal spring-wave energy"
);

console.log("Physics engine checks passed: kinematics, friction, projectile drag and wind, circular motion, damped spring, medium-based transverse and discrete longitudinal wave propagation/energy, incline friction thresholds, nonlinear pendulum energy/period, and elastic/inelastic collision conservation.");


// Rolling rigid-body verification: inertia changes acceleration, static friction
// enforces the no-slip constraint, and kinetic friction dissipates mechanical energy.
const rollingSphere = buildRollingInclineSimulation({
  body: "solid-sphere",
  mass: 1.2,
  radius: 0.15,
  angleDegrees: 20,
  rampLength: 6,
  gravity: 9.81,
  staticFrictionCoefficient: 0.5,
  kineticFrictionCoefficient: 0.3
});
assert.equal(rollingSphere.rollingWithoutSlipping, true, "a sufficiently rough incline permits pure rolling");
close(rollingSphere.beta, 2 / 5, 1e-12, "solid sphere inertia factor");
close(rollingSphere.acceleration, 9.81 * Math.sin(20 * Math.PI / 180) / 1.4, 1e-10, "solid sphere rolling acceleration");
const rollingSphereEnd = rollingSphere.stateAt(rollingSphere.duration);
close(rollingSphereEnd.distance, 6, 1e-10, "rolling sphere reaches the end of the ramp");
close(rollingSphereEnd.speed, rollingSphereEnd.angularSpeed * rollingSphere.radius, 1e-10, "pure rolling contact constraint");
close(rollingSphereEnd.gravitationalEnergyReleased, rollingSphereEnd.kineticEnergy, 1e-8, "pure rolling conserves mechanical energy");
close(rollingSphereEnd.dissipatedEnergy, 0, 1e-10, "static friction does no work in ideal rolling");
close(rollingSphereEnd.energyBalanceError, 0, 1e-10, "rolling energy accounting");

const rollingHoop = buildRollingInclineSimulation({
  body: "hoop",
  mass: 1.2,
  radius: 0.15,
  angleDegrees: 20,
  rampLength: 6,
  gravity: 9.81,
  staticFrictionCoefficient: 0.5,
  kineticFrictionCoefficient: 0.3
});
assert.ok(rollingHoop.acceleration < rollingSphere.acceleration, "a hoop accelerates more slowly than a solid sphere");
close(rollingHoop.beta, 1, 1e-12, "hoop inertia factor");
assert.ok(rollingHoop.duration > rollingSphere.duration, "the hoop takes longer to descend the same ramp");

const slippingSphere = buildRollingInclineSimulation({
  body: "solid-sphere",
  mass: 1.2,
  radius: 0.15,
  angleDegrees: 20,
  rampLength: 6,
  gravity: 9.81,
  staticFrictionCoefficient: 0.05,
  kineticFrictionCoefficient: 0.03
});
assert.equal(slippingSphere.rollingWithoutSlipping, false, "insufficient static friction must cause slipping");
assert.equal(slippingSphere.stateAt(0.5).frictionMode, "kinetic");
assert.ok(slippingSphere.stateAt(0.5).slipSpeed > 0, "sliding contact must have nonzero relative slip speed");
const slippingEnd = slippingSphere.stateAt(slippingSphere.duration);
assert.ok(slippingEnd.dissipatedEnergy > 0, "kinetic friction must dissipate mechanical energy while slipping");
assert.ok(slippingEnd.gravitationalEnergyReleased > slippingEnd.kineticEnergy, "slipping body must retain less mechanical energy than released gravitational energy");
close(slippingEnd.energyBalanceError, 0, 1e-9, "slipping energy accounting");

console.log("Rolling incline checks passed: body inertia, no-slip threshold, rotation/translation coupling, energy conservation, kinetic slip and frictional dissipation.");
