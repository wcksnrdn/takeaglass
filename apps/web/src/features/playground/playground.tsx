"use client";

import { createDisplacementMap, createSpecularMap } from "@takeaglass/core";
import { GlassSegmented, useSvgBackdropSupport } from "@takeaglass/react";
import { useDeferredValue, useMemo, useState } from "react";
import { CodeBlock } from "@/components/ui/code-block";
import { DraggableGlass } from "@/components/ui/draggable-glass";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Wallpaper, type WallpaperVariant } from "@/components/ui/wallpaper";
import { useMounted } from "@/hooks/use-mounted";
import { MapPreview } from "./map-preview";
import { controls, presets, wallpapers, type GlassParams, type PresetKey } from "./presets";
import { round, toCode } from "./to-code";

export function Playground() {
  const [preset, setPreset] = useState<PresetKey>("lens");
  const [params, setParams] = useState<GlassParams>(presets.lens);
  const [wallpaper, setWallpaper] = useState<WallpaperVariant>("lines");
  const supported = useSvgBackdropSupport();
  const mounted = useMounted();
  // Regenerating the maps is the expensive part; let the sliders stay smooth.
  const glass = useDeferredValue(params);

  const set = (key: keyof GlassParams, value: number) => {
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
        title={
          <>
            Tune the glass, <Accent>copy the code.</Accent>
          </>
        }
        body="Drag the glass over different backdrops and push the sliders. Bezel decides how wide the curved rim is, refraction how hard it bends."
      />

      {mounted && !supported && (
        <p className="mt-8 rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-muted">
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
