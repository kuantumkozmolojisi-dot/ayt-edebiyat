export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function motionState(config, time) {
  const t = Math.max(0, time);
  return {
    time: t,
    position: config.initialPosition + config.initialVelocity * t + 0.5 * config.acceleration * t * t,
    velocity: config.initialVelocity + config.acceleration * t,
    acceleration: config.acceleration
  };
}

function forceAtVelocity(config, velocity) {
  const normal = config.mass * config.gravity;
  const maxStaticFriction = config.staticFrictionCoefficient * normal;
  const kineticFriction = config.kineticFrictionCoefficient * normal;
  const atRest = Math.abs(velocity) < 1e-8;

  if (atRest && Math.abs(config.appliedForce) <= maxStaticFriction + 1e-9) {
    return {
      normal,
      friction: -config.appliedForce,
      netForce: 0,
      acceleration: 0,
      frictionMode: "static"
    };
  }

  const direction = atRest ? Math.sign(config.appliedForce) : Math.sign(velocity);
  const friction = direction === 0 ? 0 : -direction * kineticFriction;
  const netForce = config.appliedForce + friction;
  return {
    normal,
    friction,
    netForce,
    acceleration: netForce / config.mass,
    frictionMode: "kinetic"
  };
}

export function forceState(config, time, stepSize = 0.005) {
  const targetTime = Math.max(0, time);
  let remaining = targetTime;
  let position = 0;
  let velocity = config.initialVelocity || 0;
  let acceleration = 0;
  let frictionMode = "static";
  let normal = config.mass * config.gravity;
  let friction = -config.appliedForce;
  let netForce = 0;

  while (remaining > 1e-10) {
    const forces = forceAtVelocity(config, velocity);
    normal = forces.normal;
    friction = forces.friction;
    netForce = forces.netForce;
    acceleration = forces.acceleration;
    frictionMode = forces.frictionMode;

    if (frictionMode === "static") {
      velocity = 0;
      acceleration = 0;
      remaining = 0;
      break;
    }

    const dt = Math.min(stepSize, remaining);
    if (Math.abs(velocity) > 1e-8 && velocity * acceleration < 0) {
      const stoppingTime = -velocity / acceleration;
      if (stoppingTime > 1e-10 && stoppingTime < dt) {
        position += velocity * stoppingTime + 0.5 * acceleration * stoppingTime * stoppingTime;
        velocity = 0;
        remaining -= stoppingTime;
        continue;
      }
    }

    position += velocity * dt + 0.5 * acceleration * dt * dt;
    velocity += acceleration * dt;
    remaining -= dt;
  }

  const finalForces = forceAtVelocity(config, velocity);
  return {
    time: targetTime,
    position,
    velocity,
    acceleration: finalForces.acceleration,
    normal: finalForces.normal,
    friction: finalForces.friction,
    netForce: finalForces.netForce,
    frictionMode: finalForces.frictionMode,
    maxStaticFriction: config.staticFrictionCoefficient * finalForces.normal,
    kineticFrictionMagnitude: config.kineticFrictionCoefficient * finalForces.normal
  };
}

function derivative(state, config) {
  const speed = Math.hypot(state.vx, state.vy);
  const dragFactor = config.airResistance
    ? (0.5 * config.airDensity * config.dragCoefficient * config.area) / config.mass
    : 0;
  return {
    x: state.vx,
    y: state.vy,
    vx: -dragFactor * speed * state.vx,
    vy: -config.gravity - dragFactor * speed * state.vy
  };
}

function addScaled(state, delta, scale) {
  return {
    x: state.x + delta.x * scale,
    y: state.y + delta.y * scale,
    vx: state.vx + delta.vx * scale,
    vy: state.vy + delta.vy * scale
  };
}

function rk4Step(state, dt, config) {
  const k1 = derivative(state, config);
  const k2 = derivative(addScaled(state, k1, dt / 2), config);
  const k3 = derivative(addScaled(state, k2, dt / 2), config);
  const k4 = derivative(addScaled(state, k3, dt), config);
  return {
    x: state.x + (dt / 6) * (k1.x + 2 * k2.x + 2 * k3.x + k4.x),
    y: state.y + (dt / 6) * (k1.y + 2 * k2.y + 2 * k3.y + k4.y),
    vx: state.vx + (dt / 6) * (k1.vx + 2 * k2.vx + 2 * k3.vx + k4.vx),
    vy: state.vy + (dt / 6) * (k1.vy + 2 * k2.vy + 2 * k3.vy + k4.vy)
  };
}

export function buildProjectileTrajectory(config, stepSize = 0.01) {
  const angle = (config.angleDegrees * Math.PI) / 180;
  const initial = {
    x: 0,
    y: config.launchHeight,
    vx: config.launchSpeed * Math.cos(angle),
    vy: config.launchSpeed * Math.sin(angle)
  };
  const points = [{ time: 0, ...initial }];
  let state = initial;
  let time = 0;
  let maxHeight = initial.y;
  const maxTime = 120;

  while (time < maxTime && points.length < 12002) {
    const previous = state;
    const next = rk4Step(previous, stepSize, config);
    const nextTime = time + stepSize;

    if (next.y <= 0 && nextTime > 0 && next.vy < 0) {
      const fraction = clamp(previous.y / Math.max(previous.y - next.y, 1e-12), 0, 1);
      const landing = {
        time: time + stepSize * fraction,
        x: previous.x + (next.x - previous.x) * fraction,
        y: 0,
        vx: previous.vx + (next.vx - previous.vx) * fraction,
        vy: previous.vy + (next.vy - previous.vy) * fraction
      };
      points.push(landing);
      time = landing.time;
      state = landing;
      break;
    }

    time = nextTime;
    state = next;
    maxHeight = Math.max(maxHeight, state.y);
    points.push({ time, ...state });
  }

  function stateAt(requestedTime) {
    const t = clamp(requestedTime, 0, time);
    let low = 0;
    let high = points.length - 1;
    while (low < high - 1) {
      const middle = Math.floor((low + high) / 2);
      if (points[middle].time <= t) low = middle;
      else high = middle;
    }
    const a = points[low];
    const b = points[Math.min(low + 1, points.length - 1)];
    const span = b.time - a.time;
    const fraction = span > 0 ? (t - a.time) / span : 0;
    return {
      time: t,
      x: a.x + (b.x - a.x) * fraction,
      y: Math.max(0, a.y + (b.y - a.y) * fraction),
      vx: a.vx + (b.vx - a.vx) * fraction,
      vy: a.vy + (b.vy - a.vy) * fraction
    };
  }

  function sample(count = 100) {
    if (points.length <= count) return points;
    return Array.from({ length: count }, (_, index) => stateAt((index / (count - 1)) * time));
  }

  return {
    points,
    flightTime: time,
    range: state.x,
    maxHeight,
    stateAt,
    sample
  };
}

export function circularState(config, time) {
  const angularSpeed = config.speed / config.radius;
  const angle = angularSpeed * Math.max(0, time);
  const radialSpeed = config.speed;
  return {
    time: Math.max(0, time),
    angle,
    x: config.radius * Math.cos(angle),
    y: config.radius * Math.sin(angle),
    vx: -radialSpeed * Math.sin(angle),
    vy: radialSpeed * Math.cos(angle),
    speed: radialSpeed,
    angularSpeed,
    period: (2 * Math.PI) / angularSpeed,
    centripetalAcceleration: (radialSpeed * radialSpeed) / config.radius,
    centripetalForce: (config.mass * radialSpeed * radialSpeed) / config.radius
  };
}
