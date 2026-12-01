import { describe, expect, it } from "vitest";
import { PROFILE_SAMPLES, refractionProfile, sampleProfile, surfaceHeight } from "../src";

describe("surfaceHeight", () => {
  it("runs from the edge (0) to the flat top (1)", () => {
    expect(surfaceHeight(0)).toBe(0);
    expect(surfaceHeight(1)).toBe(1);
  });

  it("is monotonic", () => {
    let prev = -1;
    for (let t = 0; t <= 1; t += 0.01) {
      const h = surfaceHeight(t);
      expect(h).toBeGreaterThanOrEqual(prev);
      prev = h;
    }
  });
});

describe("refractionProfile", () => {
  const profile = refractionProfile();

  it("is normalised to a peak of 1", () => {
    expect(profile).toHaveLength(PROFILE_SAMPLES);
    expect(Math.max(...profile)).toBeCloseTo(1, 5);
  });

  it("bends most at the outer edge and not at all where the flat centre starts", () => {
    expect(sampleProfile(profile, 0)).toBeCloseTo(1, 2);
    expect(sampleProfile(profile, 1)).toBe(0);
  });

  it("never increases towards the centre", () => {
    for (let i = 1; i < profile.length; i++) expect(profile[i]).toBeLessThanOrEqual(profile[i - 1] + 1e-6);
  });

  it("is memoised per index of refraction", () => {
    expect(refractionProfile()).toBe(profile);
    expect(refractionProfile(1.33)).not.toBe(profile);
  });
});
