import assert from "node:assert/strict";
import {
  formatSvgNumber,
  serializeSvgPoints,
  valuesToSvgPoints
} from "../src/lib/physics-chart-svg.mjs";
import { buildProjectileTrajectory } from "../src/lib/physics-simulation-engine.mjs";

function parsePointList(serialized, expectedCount) {
  const pairs = serialized.trim().split(/\s+/);
  assert.equal(pairs.length, expectedCount, "SVG point count must be preserved");
  return pairs.map((pair) => {
    const coordinates = pair.split(",");
    assert.equal(coordinates.length, 2, "each SVG point must contain exactly x,y");
    const [x, y] = coordinates.map(Number);
    assert.ok(Number.isFinite(x) && Number.isFinite(y), "coordinates must parse as finite numbers");
    return { x, y };
  });
}

assert.equal(formatSvgNumber(12.5), "12.5");
assert.equal(formatSvgNumber(-0.0001), "0");
const curvePoints = parsePointList(valuesToSvgPoints([0, 1.25, 2.5]), 3);
assert.deepEqual(curvePoints.map((point) => point.x), [20, 170, 320]);
assert.ok(curvePoints[0].y > curvePoints[1].y && curvePoints[1].y > curvePoints[2].y);
const flatPoints = parsePointList(valuesToSvgPoints([4, 4, 4]), 3);
assert.ok(flatPoints.every((point) => point.y === 54), "flat curves should be centered");
const reversed = parsePointList(valuesToSvgPoints([-4, -2, 0, 2]), 4);
assert.ok(reversed.every((point, index) => index === 0 || point.x > reversed[index - 1].x));

const trajectory = buildProjectileTrajectory({
  launchSpeed: 20, angleDegrees: 45, launchHeight: 0, gravity: 9.81,
  airResistance: true, mass: 0.2, dragCoefficient: 0.47, area: 0.02,
  airDensity: 1.225, windVelocityX: 0
}, 0.005);
const maxX = Math.max(trajectory.range, 0.1);
const maxY = Math.max(trajectory.maxHeight, 0.1);
const projectilePath = serializeSvgPoints(trajectory.sample(80).map((point) => ({
  x: 35 + (point.x / maxX) * 680,
  y: 258 - (point.y / maxY) * 210
})));
parsePointList(projectilePath, 80);
assert.equal(valuesToSvgPoints([1]), "");
assert.equal(valuesToSvgPoints([1, Number.NaN]), "");
console.log("Physics chart SVG checks passed: locale-safe coordinates, valid point pairs, monotonic time axis, flat-series scaling, and projectile trajectory serialization.");
