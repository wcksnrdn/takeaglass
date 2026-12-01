/** Inputs for the SVG filter that refracts the backdrop. */
export interface FilterParams {
  refraction: number;
  blur: number;
  chromatic: number;
}

/** One `feDisplacementMap` pass. */
export interface DisplacementPass {
  /** Colour channel this pass contributes, or `null` for a single full-colour pass. */
  channel: "r" | "g" | "b" | null;
  scale: number;
}

/** Colour matrices that isolate a single channel (keeping alpha). */
export const CHANNEL_MATRIX = {
  r: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  g: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  b: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
} as const;

/** Max spread between the red and blue passes when `chromatic` is 1. */
const MAX_DISPERSION = 0.3;

/**
 * The displacement passes needed for a given set of options. The map encodes
 * ±0.5 around neutral, so `feDisplacementMap` scale = 2 × the max offset.
 * Red bends least and blue most, like real dispersion.
 */
export function displacementPasses({ refraction, chromatic }: FilterParams): DisplacementPass[] {
  const scale = refraction * 2;
  const spread = Math.max(0, Math.min(1, chromatic)) * MAX_DISPERSION;
  if (spread === 0) return [{ channel: null, scale }];
  return [
    { channel: "r", scale: scale * (1 - spread) },
    { channel: "g", scale },
    { channel: "b", scale: scale * (1 + spread) },
  ];
}
