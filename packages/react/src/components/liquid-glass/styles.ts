import type { CSSProperties } from "react";

/** Injected once via React 19's `<style href precedence>` hoisting. */
export const BASE_CSS = `
.lg{position:relative;-webkit-tap-highlight-color:transparent}
.lg-press{cursor:pointer;border:0;font:inherit;color:inherit;transition:transform .45s cubic-bezier(.3,1.7,.5,1),box-shadow .3s ease}
.lg-press:hover{transform:scale(1.035)}
.lg-press:active{transform:scale(.95);transition-duration:.15s}
.lg-press:focus-visible{outline:2px solid rgba(255,255,255,.85);outline-offset:3px}
.lg-press:disabled{cursor:not-allowed;opacity:.5;transform:none}
@media (prefers-reduced-motion:reduce){.lg-press{transition:none}.lg-press:hover,.lg-press:active{transform:none}}
`;

const GLOW_LAYER =
  "radial-gradient(circle at var(--lg-x, 50%) var(--lg-y, 0%), rgba(255,255,255,var(--lg-glow, 0)), transparent 65%)";
const HAIRLINE = "inset 0 0 0 1px rgba(255,255,255,0.08)";
const FALLBACK_RIM = "inset 0 1px 0 rgba(255,255,255,0.35)";
const DROP_SHADOW = "0 10px 40px -8px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.12)";
/** Without refraction we lean on frost so the element still reads as glass. */
const MIN_FALLBACK_BLUR = 10;

interface GlassStyleInput {
  radius: number;
  tint: string;
  blur: number;
  saturation: number;
  shadow: boolean;
  glow: boolean;
  specularMap: string | null;
  /** `url(#id)` reference when refraction is active, otherwise `null`. */
  filterUrl: string | null;
}

/**
 * Everything is painted on the element itself (backdrop-filter, background
 * layers, box-shadow) so children are never covered and no wrapper is needed.
 */
export function glassStyle(i: GlassStyleInput): CSSProperties {
  const layers = [
    i.glow ? GLOW_LAYER : null,
    i.specularMap ? `url(${i.specularMap})` : null,
    `linear-gradient(${i.tint}, ${i.tint})`,
  ].filter(Boolean);

  const shadows = [HAIRLINE, i.specularMap ? null : FALLBACK_RIM, i.shadow ? DROP_SHADOW : null].filter(Boolean);

  const fallback = `blur(${Math.max(i.blur, MIN_FALLBACK_BLUR)}px) saturate(${i.saturation})`;

  return {
    borderRadius: i.radius,
    backgroundImage: layers.join(", "),
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    boxShadow: shadows.join(", "),
    ...(i.filterUrl ? { backdropFilter: i.filterUrl } : { backdropFilter: fallback, WebkitBackdropFilter: fallback }),
  };
}
