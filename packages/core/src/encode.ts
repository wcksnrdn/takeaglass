import { LruCache } from "./cache";
import { computeDisplacementMap } from "./displacement";
import { normalizeShape } from "./geometry";
import { computeSpecularMap } from "./specular";
import type { GlassShape, PixelBuffer, SpecularOptions } from "./types";

const CACHE_LIMIT = 96;
const displacementCache = new LruCache<string>(CACHE_LIMIT);
const specularCache = new LruCache<string>(CACHE_LIMIT);

/** Encode a pixel buffer as a PNG data URL. Browser only. */
export function toDataURL(buffer: PixelBuffer): string {
  const canvas = document.createElement("canvas");
  canvas.width = buffer.width;
  canvas.height = buffer.height;
  const image = new ImageData(buffer.data as Uint8ClampedArray<ArrayBuffer>, buffer.width, buffer.height);
  canvas.getContext("2d")!.putImageData(image, 0, 0);
  return canvas.toDataURL("image/png");
}

/** Displacement map as a cached PNG data URL, ready for `<feImage href>`. Browser only. */
export function createDisplacementMap(shape: GlassShape): string {
  const { w, h, r, b } = normalizeShape(shape);
  return displacementCache.getOrCreate(`${w}x${h}r${r}b${b}`, () => toDataURL(computeDisplacementMap(shape)));
}

/** Specular rim as a cached PNG data URL, ready for `background-image`. Browser only. */
export function createSpecularMap(options: SpecularOptions): string {
  const { w, h, r, b } = normalizeShape(options, options.scale ?? 1);
  const key = `${w}x${h}r${r}b${b}a${options.lightAngle}i${options.intensity}`;
  return specularCache.getOrCreate(key, () => toDataURL(computeSpecularMap(options)));
}

/** Drop every cached map (e.g. in tests or after a large layout change). */
export function clearMapCache() {
  displacementCache.clear();
  specularCache.clear();
}
