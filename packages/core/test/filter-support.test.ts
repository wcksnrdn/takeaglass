import { describe, expect, it } from "vitest";
import { displacementPasses, LruCache, supportsSvgBackdropFilter } from "../src";

describe("displacementPasses", () => {
  it("uses a single pass without dispersion", () => {
    expect(displacementPasses({ refraction: 20, blur: 0, chromatic: 0 })).toEqual([{ channel: null, scale: 40 }]);
  });

  it("splits into R/G/B with red bending least", () => {
    const [r, g, b] = displacementPasses({ refraction: 20, blur: 0, chromatic: 1 });
    expect(g.scale).toBe(40);
    expect(r.scale).toBeLessThan(g.scale);
    expect(b.scale).toBeGreaterThan(g.scale);
  });

  it("clamps chromatic to 0 – 1", () => {
    expect(displacementPasses({ refraction: 10, blur: 0, chromatic: 5 })).toEqual(
      displacementPasses({ refraction: 10, blur: 0, chromatic: 1 }),
    );
  });
});

describe("supportsSvgBackdropFilter", () => {
  const nav = (userAgent: string, brands?: string[]) =>
    ({ userAgent, userAgentData: brands && { brands: brands.map((brand) => ({ brand })) } }) as unknown as Navigator;

  it.each([
    ["Chrome", nav("Mozilla/5.0 (Macintosh) AppleWebKit/537.36 Chrome/142.0 Safari/537.36"), true],
    ["Chromium via client hints", nav("", ["Chromium", "Google Chrome"]), true],
    ["Edge", nav("Mozilla/5.0 AppleWebKit/537.36 Chrome/142.0 Safari/537.36 Edg/142.0"), true],
    ["Safari", nav("Mozilla/5.0 (Macintosh) AppleWebKit/605.1.15 Version/26.0 Safari/605.1.15"), false],
    ["Firefox", nav("Mozilla/5.0 (Macintosh; rv:145.0) Gecko/20100101 Firefox/145.0"), false],
    [
      "Chrome on iOS (WebKit)",
      nav("Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 CriOS/142.0 Mobile/15E148 Safari/604.1"),
      false,
    ],
  ])("%s", (_, navigator, expected) => {
    expect(supportsSvgBackdropFilter(navigator)).toBe(expected);
  });

  it("is false on the server", () => {
    expect(supportsSvgBackdropFilter(undefined)).toBe(false);
  });
});

describe("LruCache", () => {
  it("evicts the least recently used entry", () => {
    const cache = new LruCache<number>(2);
    cache.getOrCreate("a", () => 1);
    cache.getOrCreate("b", () => 2);
    cache.getOrCreate("a", () => -1); // touch a
    cache.getOrCreate("c", () => 3); // evicts b
    expect(cache.size).toBe(2);
    expect(cache.getOrCreate("a", () => -1)).toBe(1);
    expect(cache.getOrCreate("b", () => 20)).toBe(20);
  });
});
