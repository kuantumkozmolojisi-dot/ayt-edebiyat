/**
 * SVG coordinates always use a dot as the decimal separator.
 * Do not use toLocaleString here: SVG point lists use commas to separate x/y.
 */
export function formatSvgNumber(value) {
  if (!Number.isFinite(value)) throw new TypeError("SVG coordinates must be finite numbers.");
  const rounded = Number(value.toFixed(3));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

export function serializeSvgPoints(points) {
  return points.map(({ x, y }) => formatSvgNumber(x) + "," + formatSvgNumber(y)).join(" ");
}

export function valuesToSvgPoints(values, bounds = {}) {
  if (!Array.isArray(values) || values.length < 2) return "";
  if (values.some((value) => !Number.isFinite(value))) return "";

  const { xMin = 20, xMax = 320, yMin = 20, yMax = 88 } = bounds;
  const minimum = Math.min(...values);
  const maximum = Math.max(...values);
  const spread = maximum - minimum;
  const isFlat = Math.abs(spread) < 1e-12;

  return serializeSvgPoints(values.map((value, index) => ({
    x: xMin + (index / (values.length - 1)) * (xMax - xMin),
    y: isFlat ? (yMin + yMax) / 2 : yMax - ((value - minimum) / spread) * (yMax - yMin)
  })));
}
