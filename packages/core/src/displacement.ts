import { normalizeShape, sampleRoundedRect, type EdgeSample } from "./geometry";
import { refractionProfile, sampleProfile } from "./profile";
import type { GlassShape, PixelBuffer } from "./types";

/** Opaque neutral grey (128, 128, 128, 255) as a little-endian RGBA word. */
const NEUTRAL = 0xff808080;

/**
 * Displacement map for `feDisplacementMap`.
 *
 * R/G encode the x/y offset around 128 (neutral). `feDisplacementMap` samples
 * further along an axis for values above 128, so we encode the *inward*
 * direction: the rim magnifies what sits behind the glass. Blue is unused.
 */
export function computeDisplacementMap(shape: GlassShape): PixelBuffer {
  const { w, h, r, b } = normalizeShape(shape);
  const profile = refractionProfile();
  const data = new Uint8ClampedArray(w * h * 4);
  new Uint32Array(data.buffer).fill(NEUTRAL);

  const halfW = w / 2;
  const halfH = h / 2;
  const bezelCols = Math.ceil(b);
  const s: EdgeSample = { dist: 0, nx: 0, ny: 0 };

  const write = (x: number, y: number, py: number) => {
    sampleRoundedRect(x + 0.5 - halfW, py, halfW, halfH, r, s);
    if (s.dist < 0 || s.dist >= b) return;
    const m = sampleProfile(profile, s.dist / b);
    const i = (y * w + x) * 4;
    data[i] = Math.round(128 - s.nx * m * 127);
    data[i + 1] = Math.round(128 - s.ny * m * 127);
  };

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - halfH;
    // Rows clear of the top/bottom rim and the corners only have pixels to
    // write near the left and right edges.
    if (halfH - Math.abs(py) >= Math.max(b, r) && w > 2 * b) {
      for (let x = 0; x < bezelCols; x++) write(x, y, py);
      for (let x = Math.max(bezelCols, w - bezelCols); x < w; x++) write(x, y, py);
      continue;
    }
    for (let x = 0; x < w; x++) write(x, y, py);
  }

  return { width: w, height: h, data };
}
