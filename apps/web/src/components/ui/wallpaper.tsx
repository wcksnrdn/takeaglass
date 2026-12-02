/**
 * Backdrops for the demos. Glass only looks like glass when it has detail to
 * bend, so every wallpaper has crisp edges — wave crests, rules or type —
 * while staying in a calm, limited palette.
 */

export type WallpaperVariant = "dusk" | "tide" | "ember" | "lines" | "type" | "paper";

interface WavePalette {
  sky: [string, string];
  /** Back to front. */
  bands: string[];
  crest: string;
}

const palettes: Record<"dusk" | "tide" | "ember", WavePalette> = {
  dusk: {
    sky: ["#070b1d", "#18264f"],
    bands: ["#141f45", "#1d2f66", "#2b4590", "#4a68b8", "#c98a72", "#efc9a8"],
    crest: "rgba(255,236,214,0.55)",
  },
  tide: {
    sky: ["#03100f", "#0b2726"],
    bands: ["#0b2b2a", "#0f3f3c", "#165a54", "#2d7d72", "#8fbfae", "#e4eadf"],
    crest: "rgba(236,246,238,0.5)",
  },
  ember: {
    sky: ["#0f0706", "#2a100c"],
    bands: ["#2e110d", "#4c1a12", "#7a2a17", "#b3482a", "#e0895a", "#f6d6b8"],
    crest: "rgba(255,226,200,0.5)",
  },
};

const W = 1600;
const H = 1000;

/** Deterministic, smooth wave path for band `i` of `n`. */
function wavePath(i: number, n: number) {
  const base = H * (0.34 + (i / (n - 1)) * 0.5);
  const amp = 46 + i * 9;
  const phase = i * 1.7;
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 16) {
    const t = x / W;
    const y =
      base +
      amp * Math.sin(t * Math.PI * 2 * 0.9 + phase) +
      amp * 0.42 * Math.sin(t * Math.PI * 2 * 2.1 + phase * 1.9) +
      amp * 0.18 * Math.sin(t * Math.PI * 2 * 4.3 + phase * 0.6);
    pts.push(`${x},${y.toFixed(1)}`);
  }
  return { fill: `M0,${H} L${pts.join(" L")} L${W},${H} Z`, crest: `M${pts.join(" L")}` };
}

function Waves({ palette }: { palette: WavePalette }) {
  const n = palette.bands.length;
  const id = `sky-${palette.bands[0].slice(1)}`;
  return (
    <svg className="absolute inset-0 size-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={palette.sky[0]} />
          <stop offset="1" stopColor={palette.sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id})`} />
      {palette.bands.map((color, i) => {
        const { fill, crest } = wavePath(i, n);
        return (
          <g key={color}>
            <path d={fill} fill={color} />
            <path d={crest} fill="none" stroke={palette.crest} strokeWidth={1.4} strokeOpacity={0.25 + (i / n) * 0.6} />
          </g>
        );
      })}
    </svg>
  );
}

const TYPE_LINES = [
  "On light, and the things it passes through.",
  "A lens does not add anything to the world —",
  "it only bends what is already there.",
  "n₁ sin θ₁ = n₂ sin θ₂",
  "The centre stays clear; the rim does the work.",
  "Glass is a quiet material.",
];

function EditorialType() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2 px-8 font-serif leading-[1.05] text-[#e9e2d3]">
      {Array.from({ length: 11 }, (_, i) => (
        <div
          key={i}
          className="whitespace-nowrap"
          style={{
            fontSize: i % 4 === 0 ? 54 : 30,
            fontStyle: i % 3 === 1 ? "italic" : "normal",
            opacity: i % 4 === 0 ? 0.95 : 0.55,
            transform: `translateX(${((i * 53) % 140) - 70}px)`,
          }}
        >
          {TYPE_LINES[i % TYPE_LINES.length]}
        </div>
      ))}
    </div>
  );
}

export function Wallpaper({ variant, className = "" }: { variant: WallpaperVariant; className?: string }) {
  return (
    <div
      aria-hidden
      className={`grain pointer-events-none absolute inset-0 overflow-hidden wp-${variant} ${className}`}
    >
      {(variant === "dusk" || variant === "tide" || variant === "ember") && <Waves palette={palettes[variant]} />}
      {variant === "type" && <EditorialType />}
    </div>
  );
}
