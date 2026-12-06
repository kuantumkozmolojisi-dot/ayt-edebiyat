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
  wavelength: number;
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
}

export function buildSpringTrajectory(config: SpringConfig, stepSize?: number): SpringTrajectory;
export function waveState(config: WaveConfig, time: number, position: number): WaveState;
