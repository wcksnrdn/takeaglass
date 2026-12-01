import { normalizeShape, sampleRoundedRect, type EdgeSample } from "./geometry";
import type { PixelBuffer, SpecularOptions } from "./types";

/**
 * White rim light with alpha. Brightest on the side facing the light, with a
 * softer internal reflection on the opposite side and a faint ring all round.
 */
export function computeSpecularMap(options: SpecularOptions): PixelBuffer {
  const scale = options.scale ?? 1;
  const { w, h, r, b } = normalizeShape(options, scale);
  const intensity = Math.max(0, Math.min(1, options.intensity));
  const angle = (options.lightAngle * Math.PI) / 180;
  const lx = Math.sin(angle);
  const ly = -Math.cos(angle);

  const data = new Uint8ClampedArray(w * h * 4);
  const halfW = w / 2;
  const halfH = h / 2;
  const line = 1.1 * scale; // thickness of the crisp outer highlight
  const s: EdgeSample = { dist: 0, nx: 0, ny: 0 };

  for (let y = 0; y < h; y++) {
    const py = y + 0.5 - halfH;
    for (let x = 0; x < w; x++) {
      sampleRoundedRect(x + 0.5 - halfW, py, halfW, halfH, r, s);
      if (s.dist < 0 || s.dist >= b) continue;
      const t = s.dist / b;
      const facing = s.nx * lx + s.ny * ly;
      const directional = Math.pow(Math.max(facing, 0), 1.6) + 0.55 * Math.pow(Math.max(-facing, 0), 1.6) + 0.12;
      const rim = Math.exp(-s.dist / line);
      const glow = Math.pow(1 - t, 3) * 0.32;
      const a = Math.min(1, directional * (rim + glow) * intensity);
      if (a <= 0.004) continue;
      const i = (y * w + x) * 4;
      data[i] = 255;
      data[i + 1] = 255;
      data[i + 2] = 255;
      data[i + 3] = Math.round(a * 255);
    }
  }

  return { width: w, height: h, data };
}
