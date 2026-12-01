import { site } from "@/config/site";

export const installCode = `npm install ${site.npm.react}`;

export const usageCode = `"use client";

import { GlassButton, GlassCard, LiquidGlass } from "${site.npm.react}";

export function NowPlaying() {
  return (
    <GlassCard style={{ width: 360 }}>
      <h2>Now playing</h2>
      <GlassButton size="lg">Play</GlassButton>
    </GlassCard>
  );
}

// any element can be glass — links, navs, list items…
<LiquidGlass as="a" href="/docs" radius={999} bezel={16} refraction={24}>
  Read the docs
</LiquidGlass>`;

/** [prop, default, description] */
export const propRows: [string, string, string][] = [
  ["radius", "28", "Corner radius in px. 999 for a pill."],
  ["bezel", "22", "Width of the curved rim. Only the rim bends light."],
  ["refraction", "36", "Max backdrop displacement in px. Negative inverts."],
  ["blur", "1.5", "Frost, in px."],
  ["saturation", "1.6", "Backdrop saturation multiplier."],
  ["specular", "0.85", "Rim highlight strength, 0 – 1."],
  ["chromatic", "0", "RGB split at the rim, 0 – 1. Costs 3× the filter work."],
  ["tint", "white 6%", "Any CSS colour laid over the glass."],
  ["lightAngle", "-45", "Where the light comes from, in degrees. 0 = top."],
  ["glow", "false", "Pointer-following sheen."],
  ["as", '"div"', "Render as any element or component."],
];

export const browserSupport = [
  { browser: "Chrome, Edge, Arc, Brave, Opera", result: "Full refraction + specular", full: true },
  { browser: "Safari (macOS, iOS)", result: "Frosted fallback + specular rim", full: false },
  { browser: "Firefox", result: "Frosted fallback + specular rim", full: false },
] as const;

export const tips = [
  "Glass needs something to bend: put it over imagery, colour or text — not flat fills.",
  "Don't stack glass on glass. An element with a backdrop filter only sees what's inside it, not the page.",
  "Keep the bezel under about a third of the shortest side so the centre stays clear.",
  "Each instance is a GPU filter. Dozens are fine; hundreds in a scrolling list are not.",
];
