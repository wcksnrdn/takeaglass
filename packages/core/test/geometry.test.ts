import { describe, expect, it } from "vitest";
import { normalizeShape, sampleRoundedRect } from "../src";

describe("sampleRoundedRect", () => {
  // 200 × 100 rect, radius 20
  const sample = (x: number, y: number) => sampleRoundedRect(x, y, 100, 50, 20);

  it("measures distance to the nearest straight edge", () => {
    expect(sample(0, 0).dist).toBeCloseTo(50);
    expect(sample(90, 0).dist).toBeCloseTo(10);
  });

  it("is negative outside the shape", () => {
    expect(sample(110, 0).dist).toBeLessThan(0);
    // the corner is cut off by the radius
    expect(sample(99, 49).dist).toBeLessThan(0);
  });

  it("returns outward unit normals", () => {
    expect(sample(90, 0)).toMatchObject({ nx: 1, ny: 0 });
    expect(sample(-90, 0)).toMatchObject({ nx: -1, ny: 0 });
    expect(sample(0, 45)).toMatchObject({ nx: 0, ny: 1 });

    const corner = sample(90, 40);
    expect(Math.hypot(corner.nx, corner.ny)).toBeCloseTo(1);
    expect(corner.nx).toBeGreaterThan(0);
    expect(corner.ny).toBeGreaterThan(0);
  });
});

describe("normalizeShape", () => {
  it("clamps radius to a pill and bezel to half the short side", () => {
    expect(normalizeShape({ width: 120, height: 40, radius: 999, bezel: 999 })).toEqual({
      w: 120,
      h: 40,
      r: 20,
      b: 20,
    });
  });

  it("scales for device pixel ratio", () => {
    expect(normalizeShape({ width: 100, height: 50, radius: 10, bezel: 8 }, 2)).toEqual({
      w: 200,
      h: 100,
      r: 20,
      b: 16,
    });
  });

  it("never produces an empty image", () => {
    expect(normalizeShape({ width: 0, height: 0, radius: 0, bezel: 0 })).toMatchObject({ w: 1, h: 1 });
  });
});
