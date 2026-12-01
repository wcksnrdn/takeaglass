import type { GlassParams } from "./presets";

export function round(n: number) {
  return Math.round(n * 100) / 100;
}

/** JSX for the current playground settings, ready to paste. */
export function toCode(p: GlassParams) {
  const radius = p.radius >= Math.min(p.width, p.height) / 2 ? 999 : p.radius;
  return `import { LiquidGlass } from "@takeaglass/react";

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
