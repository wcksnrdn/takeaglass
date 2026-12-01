import type { GlassOptions } from "./types";

export const glassDefaults = {
  radius: 28,
  bezel: 22,
  refraction: 36,
  blur: 1.5,
  saturation: 1.6,
  specular: 0.85,
  chromatic: 0,
  tint: "rgba(255, 255, 255, 0.06)",
  lightAngle: -45,
  shadow: true,
  glow: false,
} as const satisfies Required<GlassOptions>;

/** Index of refraction of the modelled glass. */
export const IOR = 1.5;
