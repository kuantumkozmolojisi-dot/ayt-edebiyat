export interface MotionConfig {
  initialPosition: number;
  initialVelocity: number;
  acceleration: number;
}

export interface MotionState {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
}

export interface ForceConfig {
  mass: number;
  appliedForce: number;
  staticFrictionCoefficient: number;
  kineticFrictionCoefficient: number;
  gravity: number;
  initialVelocity?: number;
}

export interface ForceState {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
  normal: number;
  friction: number;
  netForce: number;
  frictionMode: "static" | "kinetic";
  maxStaticFriction: number;
  kineticFrictionMagnitude: number;
}

export interface ProjectileConfig {
  launchSpeed: number;
  angleDegrees: number;
  launchHeight: number;
  gravity: number;
  airResistance: boolean;
  mass: number;
  dragCoefficient: number;
  area: number;
  airDensity: number;
  windVelocityX?: number;
  windVelocityY?: number;
}

export interface ProjectilePoint {
  time: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface ProjectileTrajectory {
  points: ProjectilePoint[];
  flightTime: number;
  range: number;
  maxHeight: number;
  stateAt(time: number): ProjectilePoint;
  sample(count?: number): ProjectilePoint[];
}

export interface CircularConfig {
  speed: number;
  radius: number;
  mass: number;
}

export interface CircularState {
  time: number;
  angle: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  angularSpeed: number;
  period: number;
  centripetalAcceleration: number;
  centripetalForce: number;
}

export function clamp(value: number, min: number, max: number): number;
export function motionState(config: MotionConfig, time: number): MotionState;
export function forceState(config: ForceConfig, time: number, stepSize?: number): ForceState;
export function buildProjectileTrajectory(config: ProjectileConfig, stepSize?: number): ProjectileTrajectory;
export function circularState(config: CircularConfig, time: number): CircularState;

export interface SpringConfig {
  mass: number;
  springConstant: number;
  dampingCoefficient: number;
  initialDisplacement: number;
  initialVelocity: number;
}

export interface SpringState {
  time: number;
  displacement: number;
  velocity: number;
  acceleration: number;
  springForce: number;
  dampingForce: number;
  totalForce: number;
}

export interface SpringTrajectory {
  points: SpringState[];
  duration: number;
  naturalPeriod: number;
  stateAt(time: number): SpringState;
  sample(count?: number): SpringState[];
}

export interface WaveConfig {
  amplitude: number;
  tension: number;
  linearDensity: number;
  frequency: number;
}

export interface WaveState {
  time: number;
  position: number;
  displacement: number;
  transverseVelocity: number;
  phase: number;
  waveNumber: number;
  angularFrequency: number;
  waveSpeed: number;
  wavelength: number;
  amplitude: number;
  averagePower: number;
}

export function buildSpringTrajectory(config: SpringConfig, stepSize?: number): SpringTrajectory;
export function waveState(config: WaveConfig, time: number, position: number): WaveState;


export interface InclinedPlaneConfig {
  mass: number;
  angleDegrees: number;
  gravity: number;
  appliedForce: number;
  staticFrictionCoefficient: number;
  kineticFrictionCoefficient: number;
  initialVelocity?: number;
}

export interface InclinedPlaneState {
  time: number;
  position: number;
  velocity: number;
  acceleration: number;
  angleDegrees: number;
  normalForce: number;
  gravityAlongSlope: number;
  appliedForce: number;
  driveForce: number;
  friction: number;
  netForce: number;
  frictionMode: "static" | "kinetic";
  maxStaticFriction: number;
  kineticFrictionMagnitude: number;
  kineticEnergy: number;
  potentialEnergyChange: number;
}

export interface PendulumConfig {
  mass: number;
  length: number;
  gravity: number;
  initialAngleDegrees: number;
  initialAngularVelocity: number;
  dampingCoefficient: number;
}

export interface PendulumState {
  time: number;
  angle: number;
  angularVelocity: number;
  angularAcceleration: number;
  tangentialSpeed: number;
  tangentialAcceleration: number;
  kineticEnergy: number;
  potentialEnergy: number;
  mechanicalEnergy: number;
  dampingPower: number;
  tension: number;
}

export interface PendulumTrajectory {
  points: PendulumState[];
  duration: number;
  smallAnglePeriod: number;
  estimatedPeriod: number;
  stateAt(time: number): PendulumState;
}

export interface CollisionConfig {
  mass1: number;
  mass2: number;
  initialVelocity1: number;
  initialVelocity2: number;
  separation: number;
  restitution: number;
}

export interface CollisionState {
  time: number;
  x1: number;
  x2: number;
  velocity1: number;
  velocity2: number;
  collided: boolean;
  momentum: number;
  kineticEnergy: number;
}

export interface CollisionSimulation {
  duration: number;
  collisionTime: number | null;
  collisionPosition: number | null;
  cartLength: number;
  finalVelocity1: number;
  finalVelocity2: number;
  momentumBefore: number;
  momentumAfter: number;
  kineticEnergyBefore: number;
  kineticEnergyAfter: number;
  energyLost: number;
  stateAt(time: number): CollisionState;
}

export function inclinedPlaneState(config: InclinedPlaneConfig, time: number, stepSize?: number): InclinedPlaneState;
export function buildPendulumTrajectory(config: PendulumConfig, stepSize?: number): PendulumTrajectory;
export function buildCollisionSimulation(config: CollisionConfig): CollisionSimulation;


export interface LongitudinalSpringWaveConfig {
  massPerCoil: number;
  springConstant: number;
  dampingCoefficient: number;
  coilSpacing: number;
  initialPulseVelocity: number;
  coilCount?: number;
}

export interface LongitudinalSpringWaveState {
  time: number;
  displacements: number[];
  velocities: number[];
  kineticEnergy: number;
  springPotentialEnergy: number;
  mechanicalEnergy: number;
  dampingPower: number;
}

export interface LongitudinalSpringWave {
  points: LongitudinalSpringWaveState[];
  duration: number;
  coilCount: number;
  massPerCoil: number;
  springConstant: number;
  dampingCoefficient: number;
  coilSpacing: number;
  waveSpeed: number;
  initialPulseVelocity: number;
  stateAt(time: number): LongitudinalSpringWaveState;
}

export function buildLongitudinalSpringWave(config: LongitudinalSpringWaveConfig, stepSize?: number): LongitudinalSpringWave;


export type RollingBodyKind = "solid-sphere" | "solid-cylinder" | "hollow-sphere" | "hoop";

export interface RollingInclineConfig {
  body: RollingBodyKind;
  mass: number;
  radius: number;
  angleDegrees: number;
  rampLength: number;
  gravity: number;
  staticFrictionCoefficient: number;
  kineticFrictionCoefficient: number;
}

export interface RollingInclineState {
  time: number;
  distance: number;
  speed: number;
  acceleration: number;
  angularPosition: number;
  angularSpeed: number;
  angularAcceleration: number;
  normalForce: number;
  gravityAlongSlope: number;
  friction: number;
  frictionMagnitude: number;
  frictionMode: "static" | "kinetic";
  rollingWithoutSlipping: boolean;
  slipSpeed: number;
  translationalKineticEnergy: number;
  rotationalKineticEnergy: number;
  kineticEnergy: number;
  gravitationalEnergyReleased: number;
  dissipatedEnergy: number;
  energyBalanceError: number;
  momentOfInertia: number;
}

export interface RollingInclineSimulation {
  beta: number;
  mass: number;
  radius: number;
  gravity: number;
  angleDegrees: number;
  rampLength: number;
  normalForce: number;
  requiredStaticFriction: number;
  requiredStaticFrictionCoefficient: number;
  rollingWithoutSlipping: boolean;
  acceleration: number;
  angularAcceleration: number;
  duration: number;
  momentOfInertia: number;
  stateAt(time: number): RollingInclineState;
}

export function buildRollingInclineSimulation(config: RollingInclineConfig): RollingInclineSimulation;
