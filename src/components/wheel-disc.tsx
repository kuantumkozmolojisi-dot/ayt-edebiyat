import { forwardRef } from "react";

export const WHEEL_COLORS = [
  "#5B45D6", "#0B7F74", "#B86E0B", "#7C3FC4", "#0F72A3",
  "#C2356C", "#0F6B54", "#A1521F", "#3D51B5", "#0D7385", "#7A46B0"
];

export type WheelSlice = { key: string; shortLabel: string };

const CENTER = 200;
const RADIUS = 198;
const TEXT_END = 186;
const TEXT_SPACE = 116;

function point(angle: number, radius: number) {
  const radians = (angle * Math.PI) / 180;
  return `${(CENTER + radius * Math.sin(radians)).toFixed(3)} ${(CENTER - radius * Math.cos(radians)).toFixed(3)}`;
}

// Konu adını dilime sığacak en fazla iki satıra böler.
export function wheelLabelLines(label: string) {
  const explicit = label.split("\n");
  const words = explicit.length > 1 ? explicit : label.trim().split(/\s+/);
  let lines = words;
  if (words.length > 2) {
    const half = Math.ceil(words.length / 2);
    lines = [words.slice(0, half).join(" "), words.slice(half).join(" ")];
  }
  return lines.map((line) => (line.length > 17 ? line.slice(0, 16) + "…" : line));
}

export const WheelDisc = forwardRef<SVGSVGElement, { slices: WheelSlice[]; winnerKey: string | null }>(
  function WheelDisc({ slices, winnerKey }, ref) {
    const sliceAngle = 360 / Math.max(slices.length, 1);

    return (
      <svg ref={ref} viewBox="0 0 400 400" className="block h-full w-full" aria-hidden="true">
        {slices.map((slice, index) => {
          const start = index * sliceAngle;
          const end = start + sliceAngle;
          const middle = start + sliceAngle / 2;
          const lines = wheelLabelLines(slice.shortLabel);
          const longest = Math.max(...lines.map((line) => line.length));
          const fontSize = Math.max(11, Math.min(18, TEXT_SPACE / (longest * 0.6)));
          const dimmed = winnerKey !== null && winnerKey !== slice.key;

          return (
            <g key={slice.key} opacity={dimmed ? 0.5 : 1}>
              <path
                d={`M ${CENTER} ${CENTER} L ${point(start, RADIUS)} A ${RADIUS} ${RADIUS} 0 ${sliceAngle > 180 ? 1 : 0} 1 ${point(end, RADIUS)} Z`}
                fill={WHEEL_COLORS[index % WHEEL_COLORS.length]}
                stroke="rgba(255,255,255,.75)"
                strokeWidth={winnerKey === slice.key ? 4 : 1.5}
              />
              <g transform={`rotate(${middle - 90} ${CENTER} ${CENTER})`}>
                <text x={CENTER + TEXT_END} y={CENTER} textAnchor="end" fill="#fff" fontSize={fontSize} fontWeight={800}>
                  {lines.map((line, lineIndex) => (
                    <tspan
                      key={lineIndex}
                      x={CENTER + TEXT_END}
                      y={CENTER + (lineIndex - (lines.length - 1) / 2) * fontSize * 1.08}
                      dominantBaseline="central"
                    >
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    );
  }
);
