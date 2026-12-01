"use client";

import { useDeferredValue, useMemo, useState, useSyncExternalStore } from "react";
import {
  createDisplacementMap,
  createSpecularMap,
  GlassSegmented,
  useSvgBackdropSupport,
} from "@/components/liquid-glass";
import { CodeBlock } from "./code-block";
import { DraggableGlass } from "./draggable-glass";
import { SectionHeading } from "./showcase";
import { Wallpaper, type WallpaperVariant } from "./wallpaper";

interface Params {
  width: number;
  height: number;
  radius: number;
  bezel: number;
  refraction: number;
  blur: number;
  saturation: number;
  specular: number;
  chromatic: number;
  tint: number;
  lightAngle: number;
}

const presets: Record<string, Params> = {
  lens: { width: 240, height: 240, radius: 120, bezel: 64, refraction: 72, blur: 0, saturation: 1.4, specular: 1, chromatic: 0.35, tint: 0.02, lightAngle: -45 },
  card: { width: 340, height: 220, radius: 40, bezel: 34, refraction: 48, blur: 1.5, saturation: 1.6, specular: 0.85, chromatic: 0.15, tint: 0.06, lightAngle: -45 },
  pill: { width: 300, height: 84, radius: 999, bezel: 26, refraction: 34, blur: 1, saturation: 1.6, specular: 0.9, chromatic: 0, tint: 0.06, lightAngle: -45 },
  frost: { width: 320, height: 220, radius: 32, bezel: 24, refraction: 26, blur: 10, saturation: 1.8, specular: 0.7, chromatic: 0, tint: 0.12, lightAngle: -30 },
};

type PresetKey = keyof typeof presets;

const controls: { key: keyof Params; label: string; min: number; max: number; step: number; unit?: string }[] = [
  { key: "width", label: "Width", min: 80, max: 460, step: 1, unit: "px" },
  { key: "height", label: "Height", min: 60, max: 320, step: 1, unit: "px" },
  { key: "radius", label: "Radius", min: 0, max: 230, step: 1, unit: "px" },
  { key: "bezel", label: "Bezel", min: 4, max: 120, step: 1, unit: "px" },
  { key: "refraction", label: "Refraction", min: -80, max: 120, step: 1, unit: "px" },
  { key: "blur", label: "Frost", min: 0, max: 20, step: 0.5, unit: "px" },
  { key: "saturation", label: "Saturation", min: 0, max: 3, step: 0.05 },
  { key: "specular", label: "Specular", min: 0, max: 1, step: 0.01 },
  { key: "chromatic", label: "Chromatic", min: 0, max: 1, step: 0.01 },
  { key: "tint", label: "Tint", min: 0, max: 0.6, step: 0.01 },
  { key: "lightAngle", label: "Light angle", min: -180, max: 180, step: 1, unit: "°" },
];

const wallpapers: { value: WallpaperVariant; label: string }[] = [
  { value: "stripes", label: "Stripes" },
  { value: "type", label: "Type" },
  { value: "paper", label: "Paper" },
  { value: "sunset", label: "Sunset" },
  { value: "aurora", label: "Aurora" },
];

const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

function round(n: number) {
  return Math.round(n * 100) / 100;
}

function toCode(p: Params) {
  const radius = p.radius >= Math.min(p.width, p.height) / 2 ? 999 : p.radius;
  return `import { LiquidGlass } from "@/components/liquid-glass";

<LiquidGlass
  radius={${radius}}
  bezel={${p.bezel}}
  refraction={${p.refraction}}
  blur={${round(p.blur)}}
  saturation={${round(p.saturation)}}
  specular={${round(p.specular)}}
  chromatic={${round(p.chromatic)}}
  tint="rgba(255, 255, 255, ${round(p.tint)})"
  lightAngle={${p.lightAngle}}
  style={{ width: ${p.width}, height: ${p.height} }}
>
  {/* your content */}
</LiquidGlass>`;
}

export function Playground() {
  const [preset, setPreset] = useState<PresetKey>("lens");
  const [params, setParams] = useState<Params>(presets.lens);
  const [wallpaper, setWallpaper] = useState<WallpaperVariant>("stripes");
  const supported = useSvgBackdropSupport();
  const mounted = useMounted();
  // Regenerating the maps is the expensive part; let the sliders stay smooth.
  const glass = useDeferredValue(params);

  const set = (key: keyof Params, value: number) => {
    setParams((p) => ({ ...p, [key]: value }));
  };

  const applyPreset = (key: PresetKey) => {
    setPreset(key);
    setParams(presets[key]);
  };

  const maps = useMemo(() => {
    if (!mounted) return null;
    const shape = { width: glass.width, height: glass.height, radius: glass.radius, bezel: glass.bezel };
    return {
      displacement: createDisplacementMap(shape),
      specular: createSpecularMap({ ...shape, lightAngle: glass.lightAngle, intensity: Math.max(glass.specular, 0.6) }),
    };
  }, [mounted, glass.width, glass.height, glass.radius, glass.bezel, glass.lightAngle, glass.specular]);

  return (
    <section id="playground" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="Playground"
        title="Tune the glass, copy the code."
        body="Drag the glass over different backdrops and push the sliders. Bezel decides how wide the curved rim is, refraction how hard it bends."
      />

      {mounted && !supported && (
        <p className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/5 px-4 py-3 text-sm text-amber-100/90">
          Your browser can&apos;t use SVG filters as a backdrop (only Chromium can, for now), so you&apos;re seeing the
          frosted fallback. Open this page in Chrome, Edge, Arc or Brave to see the refraction.
        </p>
      )}

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="relative isolate h-[480px] overflow-hidden rounded-[28px] border border-line">
            <Wallpaper variant={wallpaper} className="-z-10" />
            <DraggableGlass
              width={glass.width}
              height={glass.height}
              radius={glass.radius}
              bezel={glass.bezel}
              refraction={glass.refraction}
              blur={glass.blur}
              saturation={glass.saturation}
              specular={glass.specular}
              chromatic={glass.chromatic}
              lightAngle={glass.lightAngle}
              tint={`rgba(255,255,255,${glass.tint})`}
              start={{ x: 0.5, y: 0.5 }}
              label="Playground glass"
            />
            <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
              <GlassSegmented
                aria-label="Backdrop"
                value={wallpaper}
                onValueChange={setWallpaper}
                tint="rgba(15,15,20,0.45)"
                blur={6}
                size="sm"
                options={wallpapers}
              />
            </div>
          </div>

          <CodeBlock code={toCode(params)} label="playground.tsx" />
        </div>

        <aside className="flex min-w-0 flex-col gap-6">
          <div className="rounded-[28px] border border-line bg-panel p-5">
            <div className="grid grid-cols-4 gap-1 rounded-full bg-white/5 p-1" role="radiogroup" aria-label="Preset">
              {(Object.keys(presets) as PresetKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={preset === k}
                  onClick={() => applyPreset(k)}
                  className={`rounded-full py-1.5 text-xs font-medium capitalize transition-colors ${
                    preset === k ? "bg-white text-black" : "text-muted hover:text-foreground"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3.5">
              {controls.map((c) => {
                const v = params[c.key];
                const fill = ((v - c.min) / (c.max - c.min)) * 100;
                const id = `pg-${c.key}`;
                return (
                  <div key={c.key}>
                    <div className="flex items-center justify-between text-[13px]">
                      <label htmlFor={id} className="text-muted">
                        {c.label}
                      </label>
                      <span className="font-mono text-xs tabular-nums">
                        {round(v)}
                        {c.unit}
                      </span>
                    </div>
                    <input
                      id={id}
                      type="range"
                      className="range"
                      min={c.min}
                      max={c.max}
                      step={c.step}
                      value={v}
                      onChange={(e) => set(c.key, Number(e.target.value))}
                      style={{ ["--fill" as string]: `${fill}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[28px] border border-line bg-panel p-5">
            <div className="text-sm font-medium">Under the hood</div>
            <p className="mt-1 text-xs leading-relaxed text-subtle">
              Generated live for the current shape. Red/green encode the push direction; grey means &ldquo;leave
              alone&rdquo;.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <MapPreview label="Displacement" src={maps?.displacement} aspect={glass.width / glass.height} />
              <MapPreview label="Specular" src={maps?.specular} aspect={glass.width / glass.height} dark />
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function MapPreview({ label, src, aspect, dark }: { label: string; src?: string; aspect: number; dark?: boolean }) {
  return (
    <figure>
      <div
        className={`flex aspect-square items-center justify-center overflow-hidden rounded-xl border border-line p-2 ${dark ? "bg-black" : "bg-[#808080]"}`}
      >
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={`${label} map`} className="max-h-full max-w-full" style={{ aspectRatio: aspect }} />
        )}
      </div>
      <figcaption className="mt-1.5 text-center text-[11px] text-subtle">{label}</figcaption>
    </figure>
  );
}
