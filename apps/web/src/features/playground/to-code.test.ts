import { describe, expect, it } from "vitest";
import { presets } from "./presets";
import { round, toCode } from "./to-code";

describe("toCode", () => {
  it("imports from the published package", () => {
    expect(toCode(presets.card)).toMatch(/^import \{ LiquidGlass \} from "@takeaglass\/react";/);
  });

  it("collapses a radius that already makes a pill to 999", () => {
    expect(toCode(presets.lens)).toContain("radius={999}");
    expect(toCode(presets.card)).toContain("radius={40}");
  });

  it("rounds floats so the snippet stays readable", () => {
    const code = toCode({ ...presets.card, saturation: 1.6000000001, tint: 0.123456 });
    expect(code).toContain("saturation={1.6}");
    expect(code).toContain('tint="rgba(255, 255, 255, 0.12)"');
  });

  it("produces balanced JSX", () => {
    const code = toCode(presets.frost);
    expect(code.match(/<LiquidGlass/g)).toHaveLength(1);
    expect(code).toContain("</LiquidGlass>");
  });
});

describe("round", () => {
  it("keeps two decimals", () => {
    expect(round(1.005)).toBe(1);
    expect(round(0.333333)).toBe(0.33);
  });
});
