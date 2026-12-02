import { IOR, surfaceHeight } from "@takeaglass/core";

const slope = (t: number) => {
  const d = 1e-3;
  const a = Math.max(t - d, 0);
  const b = Math.min(t + d, 1);
  return (surfaceHeight(b) - surfaceHeight(a)) / (b - a);
};

/** Cross-section of the glass rim with a few view rays refracted through it. */
export function ProfileDiagram() {
  const left = 24;
  const bezel = 120;
  const right = 316;
  const top = 44;
  const bottom = 144;
  const h = bottom - top;
  const yAt = (x: number) => (x >= left + bezel ? top : bottom - h * surfaceHeight((x - left) / bezel));

  const curve: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = left + (bezel * i) / 60;
    curve.push(`${i === 0 ? "M" : "L"}${x.toFixed(2)},${yAt(x).toFixed(2)}`);
  }
  const glassPath = `${curve.join(" ")} L${right},${top} L${right},${bottom} L${left},${bottom} Z`;

  const rays = [34, 50, 68, 90, 116, 170, 240].map((x) => {
    const y = yAt(x);
    const t = (x - left) / bezel;
    const s = x >= left + bezel ? 0 : slope(Math.min(Math.max(t, 0.002), 1)) * (h / bezel);
    const nl = Math.hypot(s, 1);
    const nx = -s / nl;
    const ny = -1 / nl;
    const eta = 1 / IOR;
    const cosi = -ny;
    const k = 1 - eta * eta * (1 - cosi * cosi);
    const c = eta * cosi - Math.sqrt(k);
    const tx = c * nx;
    const ty = eta + c * ny;
    const len = (bottom + 14 - y) / ty;
    return { x, y, x2: x + tx * len, y2: bottom + 14, bent: s > 0.01 };
  });

  return (
    <svg
      viewBox="0 0 340 168"
      className="w-full"
      role="img"
      aria-label="Cross-section of the glass rim refracting view rays inward"
    >
      <defs>
        <linearGradient id="hw-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f1ee" stopOpacity="0.22" />
          <stop offset="1" stopColor="#f2f1ee" stopOpacity="0.04" />
        </linearGradient>
      </defs>
      <path d={glassPath} fill="url(#hw-glass)" stroke="#f2f1ee" strokeOpacity="0.7" strokeWidth="1.2" />
      <line
        x1={left + bezel}
        y1={top - 8}
        x2={left + bezel}
        y2={bottom + 4}
        stroke="#fff"
        strokeOpacity="0.2"
        strokeDasharray="3 4"
      />
      <text x={left + bezel / 2} y={top - 14} textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="10">
        bezel
      </text>
      <text
        x={(left + bezel + right) / 2}
        y={top - 14}
        textAnchor="middle"
        fill="#fff"
        fillOpacity="0.45"
        fontSize="10"
      >
        flat centre
      </text>
      {rays.map((r) => (
        <g key={r.x} stroke={r.bent ? "#e8b48c" : "#ffffff"} strokeOpacity={r.bent ? 0.9 : 0.45} strokeWidth="1.2">
          <line x1={r.x} y1={4} x2={r.x} y2={r.y} />
          <line x1={r.x} y1={r.y} x2={r.x2} y2={r.y2} />
        </g>
      ))}
    </svg>
  );
}
