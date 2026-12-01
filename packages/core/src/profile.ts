import { IOR } from "./defaults";

/**
 * Height of the rim at `t` (0 = outer edge, 1 = where the flat centre begins).
 * A convex squircle: flat on top, steep near the edge. Smoother than a circle,
 * which is what gives the rim its soft "liquid" look.
 */
export const surfaceHeight = (t: number) => Math.pow(1 - Math.pow(1 - t, 4), 0.25);

export const PROFILE_SAMPLES = 256;

const profiles = new Map<number, Float32Array>();

/**
 * How far a straight-down view ray is bent at each point across the rim,
 * normalised to 0 – 1. Computed by refracting the ray through the surface
 * slope with Snell's law.
 */
export function refractionProfile(ior = IOR): Float32Array {
  const hit = profiles.get(ior);
  if (hit) return hit;

  const out = new Float32Array(PROFILE_SAMPLES);
  const dx = 1e-3;
  let max = 0;
  for (let i = 0; i < PROFILE_SAMPLES; i++) {
    const t = Math.min(Math.max(i / (PROFILE_SAMPLES - 1), dx), 1 - dx);
    const slope = (surfaceHeight(t + dx) - surfaceHeight(t - dx)) / (2 * dx);
    const incidence = Math.atan(slope);
    const refracted = Math.asin(Math.sin(incidence) / ior);
    const bend = Math.tan(incidence - refracted);
    out[i] = bend;
    if (bend > max) max = bend;
  }
  if (max > 0) for (let i = 0; i < PROFILE_SAMPLES; i++) out[i] /= max;
  out[PROFILE_SAMPLES - 1] = 0;

  profiles.set(ior, out);
  return out;
}

/** Sample the profile at `t` ∈ [0, 1]. */
export function sampleProfile(profile: Float32Array, t: number) {
  const i = Math.min(PROFILE_SAMPLES - 1, Math.max(0, (t * (PROFILE_SAMPLES - 1)) | 0));
  return profile[i];
}
