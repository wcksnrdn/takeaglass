import { describe, expect, it } from "vitest";
import {
  computeDisplacementMap,
  computeSpecularMap,
  refractionProfile,
  sampleProfile,
  sampleRoundedRect,
} from "../src";
import type { PixelBuffer } from "../src";

const px = (buf: PixelBuffer, x: number, y: number) => {
  const i = (y * buf.width + x) * 4;
  return Array.from(buf.data.subarray(i, i + 4));
};

describe("computeDisplacementMap", () => {
  const shape = { width: 120, height: 80, radius: 20, bezel: 16 };
  const map = computeDisplacementMap(shape);

  it("matches the element size", () => {
    expect(map.width).toBe(120);
    expect(map.height).toBe(80);
    expect(map.data).toHaveLength(120 * 80 * 4);
  });

  it("leaves the flat centre neutral", () => {
    expect(px(map, 60, 40)).toEqual([128, 128, 128, 255]);
  });

  it("pushes samples inward at the rim", () => {
    const [rRight] = px(map, 119, 40);
    const [rLeft] = px(map, 0, 40);
    const [, gTop] = px(map, 60, 0);
    const [, gBottom] = px(map, 60, 79);
    expect(rRight).toBeLessThan(128); // sample to the left
    expect(rLeft).toBeGreaterThan(128); // sample to the right
    expect(gTop).toBeGreaterThan(128); // sample downwards
    expect(gBottom).toBeLessThan(128); // sample upwards
  });

  it("is mirror-symmetric", () => {
    for (const [x, y] of [
      [3, 40],
      [10, 5],
      [2, 70],
    ]) {
      const [r] = px(map, x, y);
      const [rMirror] = px(map, map.width - 1 - x, y);
      expect(r - 128).toBeCloseTo(-(rMirror - 128), -0.5);
    }
  });

  it("matches a brute-force pass over every pixel (the row fast path is lossless)", () => {
    // wide + small radius: most rows take the fast path
    const shape = { width: 300, height: 120, radius: 12, bezel: 20 };
    const fast = computeDisplacementMap(shape);
    const profile = refractionProfile();
    const edge = { dist: 0, nx: 0, ny: 0 };
    for (let y = 0; y < shape.height; y++) {
      for (let x = 0; x < shape.width; x++) {
        sampleRoundedRect(x + 0.5 - 150, y + 0.5 - 60, 150, 60, 12, edge);
        const inside = edge.dist >= 0 && edge.dist < 20;
        const m = inside ? sampleProfile(profile, edge.dist / 20) : 0;
        const expected = inside
          ? [Math.round(128 - edge.nx * m * 127), Math.round(128 - edge.ny * m * 127)]
          : [128, 128];
        expect(px(fast, x, y).slice(0, 2)).toEqual(expected);
      }
    }
  });
});

describe("computeSpecularMap", () => {
  const base = { width: 100, height: 100, radius: 50, bezel: 20, intensity: 1 };

  it("is transparent outside the rim", () => {
    const map = computeSpecularMap({ ...base, lightAngle: -45 });
    expect(px(map, 50, 50)[3]).toBe(0);
    expect(px(map, 0, 0)[3]).toBe(0); // outside the circle
  });

  it("is brightest on the side facing the light", () => {
    const fromTop = computeSpecularMap({ ...base, lightAngle: 0 });
    expect(px(fromTop, 50, 0)[3]).toBeGreaterThan(px(fromTop, 50, 99)[3]);

    const fromRight = computeSpecularMap({ ...base, lightAngle: 90 });
    expect(px(fromRight, 99, 50)[3]).toBeGreaterThan(px(fromRight, 0, 50)[3]);
  });

  it("scales alpha with intensity and can be turned off", () => {
    const strong = computeSpecularMap({ ...base, lightAngle: 0 });
    const off = computeSpecularMap({ ...base, lightAngle: 0, intensity: 0 });
    expect(px(strong, 50, 0)[3]).toBeGreaterThan(0);
    expect(off.data.every((v) => v === 0)).toBe(true);
  });

  it("renders at device pixel ratio", () => {
    const map = computeSpecularMap({ ...base, lightAngle: 0, scale: 2 });
    expect(map.width).toBe(200);
  });
});
