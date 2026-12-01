import { CodeBlock } from "./code-block";
import { LiveMap } from "./live-map";
import { SectionHeading } from "./showcase";

const IOR = 1.5;
const surface = (t: number) => Math.pow(1 - Math.pow(1 - t, 4), 0.25);
const slope = (t: number) => {
  const d = 1e-3;
  const a = Math.max(t - d, 0);
  const b = Math.min(t + d, 1);
  return (surface(b) - surface(a)) / (b - a);
};

/** Cross-section of the glass rim with a few view rays refracted through it. */
function ProfileDiagram() {
  const left = 24;
  const bezel = 120;
  const right = 316;
  const top = 44;
  const bottom = 144;
  const h = bottom - top;
  const yAt = (x: number) => (x >= left + bezel ? top : bottom - h * surface((x - left) / bezel));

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
    <svg viewBox="0 0 340 168" className="w-full" role="img" aria-label="Cross-section of the glass rim refracting view rays inward">
      <defs>
        <linearGradient id="hw-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ec5ff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#9ec5ff" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <path d={glassPath} fill="url(#hw-glass)" stroke="#cfe0ff" strokeOpacity="0.7" strokeWidth="1.2" />
      <line x1={left + bezel} y1={top - 8} x2={left + bezel} y2={bottom + 4} stroke="#fff" strokeOpacity="0.2" strokeDasharray="3 4" />
      <text x={left + bezel / 2} y={top - 14} textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="10">
        bezel
      </text>
      <text x={(left + bezel + right) / 2} y={top - 14} textAnchor="middle" fill="#fff" fillOpacity="0.45" fontSize="10">
        flat centre
      </text>
      {rays.map((r) => (
        <g key={r.x} stroke={r.bent ? "#ffb3c7" : "#ffffff"} strokeOpacity={r.bent ? 0.9 : 0.45} strokeWidth="1.2">
          <line x1={r.x} y1={4} x2={r.x} y2={r.y} />
          <line x1={r.x} y1={r.y} x2={r.x2} y2={r.y2} />
        </g>
      ))}
    </svg>
  );
}

const filterCode = `<filter id="glass" colorInterpolationFilters="sRGB">
  <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="frost" />
  <feImage href={displacementMap} result="map" />
  <feDisplacementMap in="frost" in2="map" scale={72}
    xChannelSelector="R" yChannelSelector="G" />
  <feColorMatrix type="saturate" values="1.6" />
</filter>

/* then, on the element */
backdrop-filter: url(#glass);`;

const steps = [
  {
    n: "01",
    title: "Model the glass as a lens",
    body: "Each element is a slab with a convex squircle rim. The centre is flat, so content stays readable; the rim is where the magic is.",
    visual: <ProfileDiagram />,
  },
  {
    n: "02",
    title: "Refract with Snell's law",
    body: "For every pixel in the rim we take the surface slope, bend a view ray through it (n = 1.5) and bake the offset into a displacement map.",
    visual: <LiveMap />,
  },
  {
    n: "03",
    title: "Bend the backdrop with SVG",
    body: "feDisplacementMap pushes the pixels behind the element by that map. Chromatic mode runs it three times with slightly different strengths, one per colour channel.",
    visual: <CodeBlock code={filterCode} label="the filter chain" className="text-left" />,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="How it works"
        title="Physics first, then pixels."
        body="Most “glass” on the web is a blur with a border. Real glass refracts. Here's the whole pipeline — it's small enough to read in one sitting."
      />
      <ol className="mt-14 grid gap-6 lg:grid-cols-3">
        {steps.map((s) => (
          <li key={s.n} className="flex min-w-0 flex-col rounded-[28px] border border-line bg-panel p-6">
            <span className="font-mono text-xs text-subtle">{s.n}</span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.body}</p>
            <div className="mt-6 flex flex-1 items-end">
              <div className="w-full">{s.visual}</div>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-subtle">
        The specular rim is a second generated image — brightest where the edge faces the light, with a softer internal
        reflection on the far side. It works in every browser, so the fallback still looks like glass.
      </p>
    </section>
  );
}
