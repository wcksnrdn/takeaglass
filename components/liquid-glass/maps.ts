/**
 * Map generation for liquid glass.
 *
 * The glass is modelled as a slab with a curved rim ("bezel") around a flat
 * centre. For every pixel inside the bezel we:
 *
 *   1. find the distance to the rounded-rect edge and the outward normal (SDF),
 *   2. look up the surface slope of a convex squircle profile at that distance,
 *   3. refract a straight-down view ray through that slope with Snell's law,
 *   4. store how far the ray is bent as a 2D vector in the R/G channels.
 *
 * `feDisplacementMap` then uses that image to shift the backdrop pixels,
 * which is what makes the edge of the glass bend whatever is behind it.
 */

export interface DisplacementMapOptions {
  width: number;
  height: number;
  radius: number;
  /** Width of the curved rim in px. The centre of the glass stays flat. */
  bezel: number;
}

export interface SpecularMapOptions extends DisplacementMapOptions {
  /** Direction the light comes from, in degrees. 0 = top, 90 = right. */
  lightAngle: number;
  /** 0 – 1, how strong the rim highlight is. */
  intensity: number;
  /** Pixel density of the generated image. */
  scale?: number;
}

const IOR = 1.5;
const PROFILE_SAMPLES = 256;
const CACHE_LIMIT = 96;

// Convex squircle: flat on top, steep near the edge. Smoother than a circle,
// which is what gives Apple-style glass its soft "liquid" rim.
const surface = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 0.25);

let profile: Float32Array | null = null;

/** Normalised displacement magnitude across the bezel (0 = outer edge, 1 = flat). */
function getProfile() {
  if (profile) return profile;
  const out = new Float32Array(PROFILE_SAMPLES);
  const dx = 1e-3;
  let max = 0;
  for (let i = 0; i < PROFILE_SAMPLES; i++) {
    const t = Math.min(Math.max(i / (PROFILE_SAMPLES - 1), dx), 1 - dx);
    const slope = (surface(t + dx) - surface(t - dx)) / (2 * dx);
    const incidence = Math.atan(slope);
    const refracted = Math.asin(Math.sin(incidence) / IOR);
    const bend = Math.tan(incidence - refracted);
    out[i] = bend;
    if (bend > max) max = bend;
  }
  for (let i = 0; i < PROFILE_SAMPLES; i++) out[i] /= max;
  out[PROFILE_SAMPLES - 1] = 0;
  profile = out;
  return out;
}

interface EdgeSample {
  /** Distance from the outer edge, in px. Negative when outside. */
  dist: number;
  nx: number;
  ny: number;
}

/** Rounded-rect signed distance + outward normal, at point (px, py) relative to the centre. */
function sampleEdge(
  px: number,
  py: number,
  halfW: number,
  halfH: number,
  r: number,
  out: EdgeSample,
) {
  const ax = Math.abs(px);
  const ay = Math.abs(py);
  const qx = ax - (halfW - r);
  const qy = ay - (halfH - r);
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

function clampShape(o: DisplacementMapOptions, scale = 1) {
  const w = Math.max(1, Math.round(o.width * scale));
  const h = Math.max(1, Math.round(o.height * scale));
  const r = Math.max(0, Math.min(o.radius * scale, w / 2, h / 2));
  const b = Math.max(1, Math.min(o.bezel * scale, Math.min(w, h) / 2));
  return { w, h, r, b };
}

function toDataURL(image: ImageData) {
  const canvas = document.createElement("canvas");
  canvas.width = image.width;
  canvas.height = image.height;
  canvas.getContext("2d")!.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}

function cached(cache: Map<string, string>, key: string, build: () => string) {
  const hit = cache.get(key);
  if (hit) {
    // refresh LRU position
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  const value = build();
  cache.set(key, value);
  if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value!);
  return value;
}

const displacementCache = new Map<string, string>();
const specularCache = new Map<string, string>();

/**
 * R/G encode the x/y displacement around 128 (neutral). Positive values in
 * `feDisplacementMap` sample further along the axis, so we encode the
 * *inward* direction: the rim magnifies what sits behind the glass.
 */
export function createDisplacementMap(options: DisplacementMapOptions) {
  const { w, h, r, b } = clampShape(options);
  const key = `${w}x${h}r${r}b${b}`;
  return cached(displacementCache, key, () => {
    const lut = getProfile();
    const image = new ImageData(w, h);
    const data = image.data;
    new Uint32Array(data.buffer).fill(0xff808080); // neutral grey, opaque (little-endian RGBA)
    const halfW = w / 2;
    const halfH = h / 2;
    const s: EdgeSample = { dist: 0, nx: 0, ny: 0 };

    for (let y = 0; y < h; y++) {
      const py = y + 0.5 - halfH;
      // rows fully inside the flat area of a wide shape can be skipped
      if (halfH - Math.abs(py) >= Math.max(b, r) && w > 2 * b) {
        // left + right bezels only
        for (const x0 of [0, w - Math.ceil(b)]) {
          for (let x = x0; x < Math.min(w, x0 + Math.ceil(b)); x++) {
            writeDisplacement(x, y, py);
          }
        }
        continue;
      }
      for (let x = 0; x < w; x++) writeDisplacement(x, y, py);
    }

    function writeDisplacement(x: number, y: number, py: number) {
      sampleEdge(x + 0.5 - halfW, py, halfW, halfH, r, s);
      if (s.dist < 0 || s.dist >= b) return;
      const t = s.dist / b;
      const m = lut[Math.min(PROFILE_SAMPLES - 1, (t * (PROFILE_SAMPLES - 1)) | 0)];
      const i = (y * w + x) * 4;
      data[i] = Math.round(128 - s.nx * m * 127);
      data[i + 1] = Math.round(128 - s.ny * m * 127);
    }

    return toDataURL(image);
  });
}

/**
 * White rim light with alpha. Brightest on the side facing the light, with a
 * softer internal reflection on the opposite side and a faint ring everywhere.
 */
export function createSpecularMap(options: SpecularMapOptions) {
  const scale = options.scale ?? 1;
  const { w, h, r, b } = clampShape(options, scale);
  const intensity = Math.max(0, Math.min(1, options.intensity));
  const angle = (options.lightAngle * Math.PI) / 180;
  const lx = Math.sin(angle);
  const ly = -Math.cos(angle);
  const key = `${w}x${h}r${r}b${b}a${options.lightAngle}i${intensity}`;

  return cached(specularCache, key, () => {
    const image = new ImageData(w, h);
    const data = image.data;
    const halfW = w / 2;
    const halfH = h / 2;
    const line = 1.1 * scale; // thickness of the crisp outer highlight
    const s: EdgeSample = { dist: 0, nx: 0, ny: 0 };

    for (let y = 0; y < h; y++) {
      const py = y + 0.5 - halfH;
      for (let x = 0; x < w; x++) {
        sampleEdge(x + 0.5 - halfW, py, halfW, halfH, r, s);
        if (s.dist < 0 || s.dist >= b) continue;
        const t = s.dist / b;
        const facing = s.nx * lx + s.ny * ly;
        const directional =
          Math.pow(Math.max(facing, 0), 1.6) +
          0.55 * Math.pow(Math.max(-facing, 0), 1.6) +
          0.12;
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

    return toDataURL(image);
  });
}
