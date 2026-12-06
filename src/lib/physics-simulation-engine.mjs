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
  const windVx = config.windVelocityX ?? 0;
  const windVy = config.windVelocityY ?? 0;
  const relativeVx = state.vx - windVx;
  const relativeVy = state.vy - windVy;
  const relativeSpeed = Math.hypot(relativeVx, relativeVy);
  const dragFactor = config.airResistance
    ? (0.5 * config.airDensity * config.dragCoefficient * config.area) / config.mass
    : 0;
  return {
    x: state.vx,
    y: state.vy,
    vx: -dragFactor * relativeSpeed * relativeVx,
    vy: -config.gravity - dragFactor * relativeSpeed * relativeVy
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

// Damped mass–spring oscillator: m x'' + c x' + k x = 0.
// RK4 keeps underdamped, critically damped and overdamped settings in one model.
export function buildSpringTrajectory(config, stepSize = 0.005) {
  const mass = Math.max(config.mass, 1e-6);
  const stiffness = Math.max(config.springConstant, 1e-6);
  const damping = Math.max(config.dampingCoefficient, 0);
  const naturalAngularFrequency = Math.sqrt(stiffness / mass);
  const naturalPeriod = (2 * Math.PI) / naturalAngularFrequency;
  const duration = Math.min(18, Math.max(6, naturalPeriod * 5));
  const acceleration = (displacement, velocity) =>
    (-stiffness * displacement - damping * velocity) / mass;
  const derivative = (state) => ({
    displacement: state.velocity,
    velocity: acceleration(state.displacement, state.velocity)
  });
  const addScaled = (state, delta, scale) => ({
    displacement: state.displacement + delta.displacement * scale,
    velocity: state.velocity + delta.velocity * scale
  });
  const rk4Step = (state, dt) => {
    const k1 = derivative(state);
    const k2 = derivative(addScaled(state, k1, dt / 2));
    const k3 = derivative(addScaled(state, k2, dt / 2));
    const k4 = derivative(addScaled(state, k3, dt));
    return {
      displacement: state.displacement + (dt / 6) * (
        k1.displacement + 2 * k2.displacement + 2 * k3.displacement + k4.displacement
      ),
      velocity: state.velocity + (dt / 6) * (
        k1.velocity + 2 * k2.velocity + 2 * k3.velocity + k4.velocity
      )
    };
  };
  const makePoint = (time, state) => {
    const springForce = -stiffness * state.displacement;
    const dampingForce = -damping * state.velocity;
    const totalForce = springForce + dampingForce;
    return {
      time,
      displacement: state.displacement,
      velocity: state.velocity,
      acceleration: totalForce / mass,
      springForce,
      dampingForce,
      totalForce
    };
  };

  const points = [makePoint(0, {
    displacement: config.initialDisplacement,
    velocity: config.initialVelocity
  })];
  let state = { displacement: config.initialDisplacement, velocity: config.initialVelocity };
  let time = 0;
  const count = Math.ceil(duration / stepSize);
  for (let index = 0; index < count; index += 1) {
    const dt = Math.min(stepSize, duration - time);
    if (dt <= 0) break;
    state = rk4Step(state, dt);
    time += dt;
    points.push(makePoint(time, state));
  }

  function stateAt(requestedTime) {
    const t = clamp(requestedTime, 0, duration);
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
      displacement: a.displacement + (b.displacement - a.displacement) * fraction,
      velocity: a.velocity + (b.velocity - a.velocity) * fraction,
      acceleration: a.acceleration + (b.acceleration - a.acceleration) * fraction,
      springForce: a.springForce + (b.springForce - a.springForce) * fraction,
      dampingForce: a.dampingForce + (b.dampingForce - a.dampingForce) * fraction,
      totalForce: a.totalForce + (b.totalForce - a.totalForce) * fraction
    };
  }

  function sample(count = 120) {
    if (points.length <= count) return points;
    return Array.from({ length: count }, (_, index) =>
      stateAt((index / (count - 1)) * duration)
    );
  }

  return { points, duration, naturalPeriod, stateAt, sample };
}

// Transverse wave on a taut string. Wave speed comes from the medium:
// c = sqrt(T / μ), and wavelength is then fixed by λ = c / f.
export function waveState(config, time, position) {
  const tension = Math.max(config.tension, 1e-6);
  const linearDensity = Math.max(config.linearDensity, 1e-6);
  const frequency = Math.max(config.frequency, 1e-6);
  const waveSpeed = Math.sqrt(tension / linearDensity);
  const wavelength = waveSpeed / frequency;
  const waveNumber = (2 * Math.PI) / wavelength;
  const angularFrequency = 2 * Math.PI * frequency;
  const t = Math.max(0, time);
  // Keep the small-slope string-wave approximation within a documented range.
  const amplitude = Math.min(Math.max(config.amplitude, 0), wavelength * 0.05);
  const phase = waveNumber * position - angularFrequency * t;
  const displacement = amplitude * Math.sin(phase);
  const transverseVelocity = -amplitude * angularFrequency * Math.cos(phase);
  const averagePower = 0.5 * linearDensity * angularFrequency ** 2 * amplitude ** 2 * waveSpeed;
  return {
    time: t,
    position,
    displacement,
    transverseVelocity,
    phase,
    waveNumber,
    angularFrequency,
    waveSpeed,
    wavelength,
    amplitude,
    averagePower
  };
}


// A block on a fixed incline. Positive position is down the slope.
// Normal force is mg cos(theta); static friction is bounded by μsN;
// kinetic friction has magnitude μkN and opposes sliding velocity.
export function inclinedPlaneState(config, time, stepSize = 0.0025) {
  const mass = Math.max(config.mass, 1e-6);
  const gravity = Math.max(config.gravity, 0);
  const angle = clamp(config.angleDegrees, 0, 89.9) * Math.PI / 180;
  const normalForce = mass * gravity * Math.cos(angle);
  const gravityAlongSlope = mass * gravity * Math.sin(angle);
  const driveForce = gravityAlongSlope + config.appliedForce;
  const maxStaticFriction = config.staticFrictionCoefficient * normalForce;
  const kineticFrictionMagnitude = config.kineticFrictionCoefficient * normalForce;
  let remaining = Math.max(0, time);
  let position = 0;
  let velocity = config.initialVelocity ?? 0;
  let acceleration = 0;
  let friction = 0;
  let frictionMode = "static";
  let netForce = 0;

  while (remaining > 1e-10) {
    const atRest = Math.abs(velocity) < 1e-9;
    if (atRest && Math.abs(driveForce) <= maxStaticFriction + 1e-9) {
      velocity = 0;
      acceleration = 0;
      friction = -driveForce;
      netForce = 0;
      frictionMode = "static";
      remaining = 0;
      break;
    }

    const direction = atRest ? Math.sign(driveForce) : Math.sign(velocity);
    friction = direction === 0 ? 0 : -direction * kineticFrictionMagnitude;
    netForce = driveForce + friction;
    acceleration = netForce / mass;
    frictionMode = "kinetic";

    const dt = Math.min(stepSize, remaining);
    if (!atRest && velocity * acceleration < 0) {
      const stoppingTime = -velocity / acceleration;
      if (stoppingTime > 1e-10 && stoppingTime < dt) {
        position += velocity * stoppingTime + 0.5 * acceleration * stoppingTime ** 2;
        velocity = 0;
        remaining -= stoppingTime;
        continue;
      }
    }

    position += velocity * dt + 0.5 * acceleration * dt ** 2;
    velocity += acceleration * dt;
    remaining -= dt;
  }

  const atRest = Math.abs(velocity) < 1e-9;
  if (atRest && Math.abs(driveForce) <= maxStaticFriction + 1e-9) {
    velocity = 0;
    acceleration = 0;
    friction = -driveForce;
    netForce = 0;
    frictionMode = "static";
  } else {
    const direction = atRest ? Math.sign(driveForce) : Math.sign(velocity);
    friction = direction === 0 ? 0 : -direction * kineticFrictionMagnitude;
    netForce = driveForce + friction;
    acceleration = netForce / mass;
    frictionMode = "kinetic";
  }

  return {
    time: Math.max(0, time),
    position,
    velocity,
    acceleration,
    angleDegrees: config.angleDegrees,
    normalForce,
    gravityAlongSlope,
    appliedForce: config.appliedForce,
    driveForce,
    friction,
    netForce,
    frictionMode,
    maxStaticFriction,
    kineticFrictionMagnitude,
    kineticEnergy: 0.5 * mass * velocity ** 2,
    potentialEnergyChange: -mass * gravity * position * Math.sin(angle)
  };
}

// Nonlinear simple pendulum. The full sin(theta) restoring torque is retained;
// viscous pivot damping is an explicit optional model parameter.
export function buildPendulumTrajectory(config, stepSize = 0.0025) {
  const mass = Math.max(config.mass, 1e-6);
  const length = Math.max(config.length, 1e-6);
  const gravity = Math.max(config.gravity, 1e-6);
  const damping = Math.max(config.dampingCoefficient, 0);
  const smallAnglePeriod = 2 * Math.PI * Math.sqrt(length / gravity);
  const duration = Math.min(24, Math.max(7, smallAnglePeriod * 3.25));
  const angularAcceleration = (angle, angularVelocity) =>
    -(gravity / length) * Math.sin(angle) -
    (damping / (mass * length * length)) * angularVelocity;
  const derivative = (state) => ({
    angle: state.angularVelocity,
    angularVelocity: angularAcceleration(state.angle, state.angularVelocity)
  });
  const addScaled = (state, delta, scale) => ({
    angle: state.angle + delta.angle * scale,
    angularVelocity: state.angularVelocity + delta.angularVelocity * scale
  });
  const rk4Step = (state, dt) => {
    const k1 = derivative(state);
    const k2 = derivative(addScaled(state, k1, dt / 2));
    const k3 = derivative(addScaled(state, k2, dt / 2));
    const k4 = derivative(addScaled(state, k3, dt));
    return {
      angle: state.angle + (dt / 6) * (k1.angle + 2 * k2.angle + 2 * k3.angle + k4.angle),
      angularVelocity: state.angularVelocity + (dt / 6) * (
        k1.angularVelocity + 2 * k2.angularVelocity + 2 * k3.angularVelocity + k4.angularVelocity
      )
    };
  };
  const makePoint = (time, state) => {
    const angularAccelerationValue = angularAcceleration(state.angle, state.angularVelocity);
    const speed = length * state.angularVelocity;
    const kineticEnergy = 0.5 * mass * speed * speed;
    const potentialEnergy = mass * gravity * length * (1 - Math.cos(state.angle));
    return {
      time,
      angle: state.angle,
      angularVelocity: state.angularVelocity,
      angularAcceleration: angularAccelerationValue,
      tangentialSpeed: speed,
      tension: mass * (gravity * Math.cos(state.angle) + length * state.angularVelocity ** 2),
      tangentialAcceleration: length * angularAccelerationValue,
      kineticEnergy,
      potentialEnergy,
      mechanicalEnergy: kineticEnergy + potentialEnergy,
      dampingPower: damping * state.angularVelocity ** 2
    };
  };

  let state = {
    angle: config.initialAngleDegrees * Math.PI / 180,
    angularVelocity: config.initialAngularVelocity
  };
  let time = 0;
  const points = [makePoint(0, state)];
  let previousDescendingCrossing = null;
  let previousAscendingCrossing = null;
  let estimatedPeriod = null;
  const count = Math.ceil(duration / stepSize);

  const recordCrossing = (crossingTime, direction) => {
    const previous = direction === "descending"
      ? previousDescendingCrossing
      : previousAscendingCrossing;
    if (previous !== null) {
      const measured = crossingTime - previous;
      if (measured > 0) estimatedPeriod = measured;
    }
    if (direction === "descending") previousDescendingCrossing = crossingTime;
    else previousAscendingCrossing = crossingTime;
  };

  for (let index = 0; index < count; index += 1) {
    const dt = Math.min(stepSize, duration - time);
    if (dt <= 0) break;
    const previous = state;
    const next = rk4Step(previous, dt);
    const nextTime = time + dt;

    // Measure full periods between crossings in the same direction.
    // Track both directions so negative initial angles work as well.
    if (previous.angle > 0 && next.angle <= 0 && next.angularVelocity < 0) {
      const fraction = previous.angle / (previous.angle - next.angle);
      recordCrossing(time + dt * fraction, "descending");
    } else if (previous.angle < 0 && next.angle >= 0 && next.angularVelocity > 0) {
      const fraction = -previous.angle / (next.angle - previous.angle);
      recordCrossing(time + dt * fraction, "ascending");
    }

    state = next;
    time = nextTime;
    points.push(makePoint(time, state));
  }

  function stateAt(requestedTime) {
    const t = clamp(requestedTime, 0, duration);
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
    const interpolated = {};
    for (const key of [
      "angle", "angularVelocity", "angularAcceleration", "tangentialSpeed",
      "tension", "tangentialAcceleration", "kineticEnergy", "potentialEnergy",
      "mechanicalEnergy", "dampingPower"
    ]) {
      interpolated[key] = a[key] + (b[key] - a[key]) * fraction;
    }
    return { time: t, ...interpolated };
  }

  return {
    points,
    duration,
    smallAnglePeriod,
    estimatedPeriod: estimatedPeriod ?? smallAnglePeriod,
    stateAt
  };
}

// One-dimensional cart collision with Newton's coefficient of restitution.
// External horizontal impulse is neglected; momentum is conserved during impact.
export function buildCollisionSimulation(config) {
  const mass1 = Math.max(config.mass1, 1e-6);
  const mass2 = Math.max(config.mass2, 1e-6);
  const restitution = clamp(config.restitution, 0, 1);
  const initialVelocity1 = config.initialVelocity1;
  const initialVelocity2 = config.initialVelocity2;
  // Separation is the initial clear gap between the cart bumpers.
  // The center-to-center contact distance is the cart length.
  const separation = Math.max(config.separation, 0.1);
  const cartLength = 0.8;
  const closingSpeed = initialVelocity1 - initialVelocity2;
  const collisionTime = closingSpeed > 1e-9 ? separation / closingSpeed : null;
  const collisionPosition = collisionTime === null ? null : initialVelocity1 * collisionTime;
  const totalMass = mass1 + mass2;
  const finalVelocity1 = (
    (mass1 - restitution * mass2) * initialVelocity1 +
    (1 + restitution) * mass2 * initialVelocity2
  ) / totalMass;
  const finalVelocity2 = (
    (mass2 - restitution * mass1) * initialVelocity2 +
    (1 + restitution) * mass1 * initialVelocity1
  ) / totalMass;
  const momentumBefore = mass1 * initialVelocity1 + mass2 * initialVelocity2;
  const momentumAfter = mass1 * finalVelocity1 + mass2 * finalVelocity2;
  const kineticEnergyBefore =
    0.5 * mass1 * initialVelocity1 ** 2 + 0.5 * mass2 * initialVelocity2 ** 2;
  const kineticEnergyAfter =
    0.5 * mass1 * finalVelocity1 ** 2 + 0.5 * mass2 * finalVelocity2 ** 2;
  const energyLost = Math.max(0, kineticEnergyBefore - kineticEnergyAfter);
  const duration = collisionTime === null
    ? 8
    : Math.max(5, collisionTime + 3.5);

  function stateAt(requestedTime) {
    const time = clamp(requestedTime, 0, duration);
    const collided = collisionTime !== null && time >= collisionTime;
    if (!collided) {
      return {
        time,
        x1: initialVelocity1 * time,
        x2: separation + cartLength + initialVelocity2 * time,
        velocity1: initialVelocity1,
        velocity2: initialVelocity2,
        collided: false,
        momentum: momentumBefore,
        kineticEnergy: kineticEnergyBefore
      };
    }
    const afterImpact = time - collisionTime;
    return {
      time,
      x1: collisionPosition + finalVelocity1 * afterImpact,
      x2: collisionPosition + cartLength + finalVelocity2 * afterImpact,
      velocity1: finalVelocity1,
      velocity2: finalVelocity2,
      collided: true,
      momentum: momentumAfter,
      kineticEnergy: kineticEnergyAfter
    };
  }

  return {
    duration,
    collisionTime,
    collisionPosition,
    cartLength,
    finalVelocity1,
    finalVelocity2,
    momentumBefore,
    momentumAfter,
    kineticEnergyBefore,
    kineticEnergyAfter,
    energyLost,
    stateAt
  };
}

// Longitudinal pulse on a discrete helical spring (mass–spring lattice).
// Each internal coil mass is coupled to its neighbors by identical springs.
// Fixed-end boundary conditions create physically meaningful reflections;
// the long-wavelength speed is approximately a*sqrt(k/m).
export function buildLongitudinalSpringWave(config, stepSize = 0.0025) {
  const coilCount = Math.round(clamp(config.coilCount ?? 41, 21, 81));
  const mass = Math.max(config.massPerCoil, 1e-6);
  const stiffness = Math.max(config.springConstant, 1e-6);
  const damping = Math.max(config.dampingCoefficient, 0);
  const spacing = Math.max(config.coilSpacing, 1e-6);
  const pulseVelocity = config.initialPulseVelocity;
  const waveSpeed = spacing * Math.sqrt(stiffness / mass);
  const length = (coilCount - 1) * spacing;
  const duration = clamp((length / waveSpeed) * 2.5, 4, 24);
  const center = Math.floor(coilCount / 2);
  const pulseWidth = 1.8;

  const initialDisplacements = Array(coilCount).fill(0);
  const initialVelocities = Array.from({ length: coilCount }, (_, index) =>
    index === 0 || index === coilCount - 1
      ? 0
      : pulseVelocity * Math.exp(-0.5 * ((index - center) / pulseWidth) ** 2)
  );

  const derivative = (state) => {
    const displacements = Array(coilCount).fill(0);
    const velocities = Array(coilCount).fill(0);
    for (let index = 1; index < coilCount - 1; index += 1) {
      displacements[index] = state.velocities[index];
      velocities[index] = (
        stiffness * (
          state.displacements[index - 1] -
          2 * state.displacements[index] +
          state.displacements[index + 1]
        ) +
        damping * (
          state.velocities[index - 1] -
          2 * state.velocities[index] +
          state.velocities[index + 1]
        )
      ) / mass;
    }
    return { displacements, velocities };
  };

  const addScaled = (state, delta, scale) => ({
    displacements: state.displacements.map((value, index) =>
      index === 0 || index === coilCount - 1
        ? 0
        : value + delta.displacements[index] * scale
    ),
    velocities: state.velocities.map((value, index) =>
      index === 0 || index === coilCount - 1
        ? 0
        : value + delta.velocities[index] * scale
    )
  });

  const rk4Step = (state, dt) => {
    const k1 = derivative(state);
    const k2 = derivative(addScaled(state, k1, dt / 2));
    const k3 = derivative(addScaled(state, k2, dt / 2));
    const k4 = derivative(addScaled(state, k3, dt));
    return {
      displacements: state.displacements.map((value, index) =>
        index === 0 || index === coilCount - 1
          ? 0
          : value + (dt / 6) * (
            k1.displacements[index] + 2 * k2.displacements[index] +
            2 * k3.displacements[index] + k4.displacements[index]
          )
      ),
      velocities: state.velocities.map((value, index) =>
        index === 0 || index === coilCount - 1
          ? 0
          : value + (dt / 6) * (
            k1.velocities[index] + 2 * k2.velocities[index] +
            2 * k3.velocities[index] + k4.velocities[index]
          )
      )
    };
  };

  const measure = (time, state) => {
    let kineticEnergy = 0;
    let springPotentialEnergy = 0;
    let dampingPower = 0;
    for (let index = 1; index < coilCount - 1; index += 1) {
      kineticEnergy += 0.5 * mass * state.velocities[index] ** 2;
    }
    for (let index = 0; index < coilCount - 1; index += 1) {
      const relativeVelocity = state.velocities[index + 1] - state.velocities[index];
      dampingPower += damping * relativeVelocity ** 2;
      const extension = state.displacements[index + 1] - state.displacements[index];
      springPotentialEnergy += 0.5 * stiffness * extension ** 2;
    }
    return {
      time,
      displacements: state.displacements,
      velocities: state.velocities,
      kineticEnergy,
      springPotentialEnergy,
      mechanicalEnergy: kineticEnergy + springPotentialEnergy,
      dampingPower
    };
  };

  const points = [measure(0, {
    displacements: initialDisplacements,
    velocities: initialVelocities
  })];
  let state = {
    displacements: initialDisplacements,
    velocities: initialVelocities
  };
  let time = 0;
  const count = Math.ceil(duration / stepSize);

  for (let index = 0; index < count; index += 1) {
    const dt = Math.min(stepSize, duration - time);
    if (dt <= 0) break;
    state = rk4Step(state, dt);
    time += dt;
    points.push(measure(time, state));
  }

  function stateAt(requestedTime) {
    const t = clamp(requestedTime, 0, duration);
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
      displacements: a.displacements.map((value, index) =>
        value + (b.displacements[index] - value) * fraction
      ),
      velocities: a.velocities.map((value, index) =>
        value + (b.velocities[index] - value) * fraction
      ),
      kineticEnergy: a.kineticEnergy + (b.kineticEnergy - a.kineticEnergy) * fraction,
      springPotentialEnergy: a.springPotentialEnergy + (b.springPotentialEnergy - a.springPotentialEnergy) * fraction,
      mechanicalEnergy: a.mechanicalEnergy + (b.mechanicalEnergy - a.mechanicalEnergy) * fraction,
      dampingPower: a.dampingPower + (b.dampingPower - a.dampingPower) * fraction
    };
  }

  return {
    points,
    duration,
    coilCount,
    massPerCoil: mass,
    springConstant: stiffness,
    dampingCoefficient: damping,
    coilSpacing: spacing,
    waveSpeed,
    initialPulseVelocity: pulseVelocity,
    stateAt
  };
}


// Rigid-body rolling down a fixed incline.
// beta = I/(mR^2): solid sphere 2/5, solid cylinder 1/2,
// hollow sphere 2/3, thin hoop 1. Static friction enforces v = omega*R
// only when the required friction is within the Coulomb static limit.
// Otherwise the body slides with kinetic friction and rotates independently.
export function buildRollingInclineSimulation(config) {
  const inertiaFactors = {
    "solid-sphere": 2 / 5,
    "solid-cylinder": 1 / 2,
    "hollow-sphere": 2 / 3,
    hoop: 1
  };
  const beta = inertiaFactors[config.body] ?? inertiaFactors["solid-sphere"];
  const mass = Math.max(config.mass, 1e-6);
  const radius = Math.max(config.radius, 1e-4);
  const gravity = Math.max(config.gravity, 1e-6);
  const angle = clamp(config.angleDegrees, 1, 60) * Math.PI / 180;
  const rampLength = Math.max(config.rampLength, 0.1);
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  const normalForce = mass * gravity * cos;
  const gravityAlongSlope = mass * gravity * sin;
  const requiredStaticFriction = (beta / (1 + beta)) * gravityAlongSlope;
  const requiredStaticFrictionCoefficient = requiredStaticFriction / normalForce;
  const staticFrictionLimit = Math.max(0, config.staticFrictionCoefficient) * normalForce;
  const kineticFrictionCoefficient = clamp(config.kineticFrictionCoefficient, 0, Math.max(0, config.staticFrictionCoefficient));
  const rollingWithoutSlipping = staticFrictionLimit + 1e-10 >= requiredStaticFriction;
  const frictionMagnitude = rollingWithoutSlipping
    ? requiredStaticFriction
    : kineticFrictionCoefficient * normalForce;

  const acceleration = rollingWithoutSlipping
    ? gravity * sin / (1 + beta)
    : gravity * (sin - kineticFrictionCoefficient * cos);
  const angularAcceleration = rollingWithoutSlipping
    ? acceleration / radius
    : (kineticFrictionCoefficient * gravity * cos) / (beta * radius);
  const duration = Math.sqrt((2 * rampLength) / Math.max(acceleration, 1e-9));
  const momentOfInertia = beta * mass * radius * radius;

  function stateAt(requestedTime) {
    const time = clamp(requestedTime, 0, duration);
    const distance = Math.min(rampLength, 0.5 * acceleration * time * time);
    const speed = Math.sqrt(Math.max(0, 2 * acceleration * distance));
    const angularSpeed = rollingWithoutSlipping
      ? speed / radius
      : angularAcceleration * time;
    const rotationAngle = rollingWithoutSlipping
      ? distance / radius
      : 0.5 * angularAcceleration * time * time;
    const slipSpeed = Math.max(0, speed - angularSpeed * radius);
    const translationalKineticEnergy = 0.5 * mass * speed * speed;
    const rotationalKineticEnergy = 0.5 * momentOfInertia * angularSpeed * angularSpeed;
    const kineticEnergy = translationalKineticEnergy + rotationalKineticEnergy;
    const gravitationalEnergyReleased = mass * gravity * distance * sin;
    const dissipatedEnergy = Math.max(0, gravitationalEnergyReleased - kineticEnergy);

    return {
      time,
      distance,
      speed,
      acceleration,
      angularPosition: rotationAngle,
      angularSpeed,
      angularAcceleration,
      normalForce,
      gravityAlongSlope,
      friction: -frictionMagnitude,
      frictionMagnitude,
      frictionMode: rollingWithoutSlipping ? "static" : "kinetic",
      rollingWithoutSlipping,
      slipSpeed,
      translationalKineticEnergy,
      rotationalKineticEnergy,
      kineticEnergy,
      gravitationalEnergyReleased,
      dissipatedEnergy,
      energyBalanceError: gravitationalEnergyReleased - kineticEnergy - dissipatedEnergy,
      momentOfInertia
    };
  }

  return {
    beta,
    mass,
    radius,
    gravity,
    angleDegrees: config.angleDegrees,
    rampLength,
    normalForce,
    requiredStaticFriction,
    requiredStaticFrictionCoefficient,
    rollingWithoutSlipping,
    acceleration,
    angularAcceleration,
    duration,
    momentOfInertia,
    stateAt
  };
}
