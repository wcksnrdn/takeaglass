import type { GlassShape } from "./types";

export interface EdgeSample {
  /** Distance from the outer edge, in px. Negative when outside the shape. */
  dist: number;
  /** Outward unit normal. */
  nx: number;
  ny: number;
}

/**
 * Signed distance to a rounded rectangle and its outward normal, at point
 * (px, py) relative to the centre. Writes into `out` to avoid allocating in
 * per-pixel loops.
 */
export function sampleRoundedRect(
  px: number,
  py: number,
  halfW: number,
  halfH: number,
  r: number,
  out: EdgeSample = { dist: 0, nx: 0, ny: 0 },
): EdgeSample {
  const qx = Math.abs(px) - (halfW - r);
  const qy = Math.abs(py) - (halfH - r);
  if (qx > 0 && qy > 0) {
    const len = Math.hypot(qx, qy);
    out.dist = r - len;
    out.nx = (qx / len) * Math.sign(px);
    out.ny = (qy / len) * Math.sign(py);
  } else if (qx > qy) {
    out.dist = r - qx;
    out.nx = Math.sign(px) || 1;
    out.ny = 0;
  } else {
    out.dist = r - qy;
    out.nx = 0;
    out.ny = Math.sign(py) || 1;
  }
  return out;
}

/** Integer pixel size with radius and bezel clamped to what fits. */
export function normalizeShape(shape: GlassShape, scale = 1) {
  const w = Math.max(1, Math.round(shape.width * scale));
  const h = Math.max(1, Math.round(shape.height * scale));
  const r = Math.max(0, Math.min(shape.radius * scale, w / 2, h / 2));
  const b = Math.max(1, Math.min(shape.bezel * scale, Math.min(w, h) / 2));
  return { w, h, r, b };
}
