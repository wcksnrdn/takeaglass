<p align="center">
  <img src="./.github/assets/hero.jpg" alt="Take a Glass: the words “Glass that bends light” with a liquid lens refracting “bends” as it trails the cursor" width="100%" />
</p>

<h1 align="center">Take a Glass</h1>

<p align="center">
  Real liquid glass for React.<br />
  The backdrop is <em>refracted</em> through a physically-based lens, not blurred behind a border.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@takeaglass/react"><img alt="npm" src="https://img.shields.io/npm/v/@takeaglass/react?style=flat-square&label=npm&labelColor=111&color=333" /></a>
  <a href="https://github.com/wcksnrdn/takeaglass/actions/workflows/ci.yml"><img alt="CI" src="https://img.shields.io/github/actions/workflow/status/wcksnrdn/takeaglass/ci.yml?branch=main&style=flat-square&label=ci&labelColor=111&color=333" /></a>
  <img alt="Types included" src="https://img.shields.io/npm/types/@takeaglass/react?style=flat-square&labelColor=111&color=333" />
  <a href="https://scorecard.dev/viewer/?uri=github.com/wcksnrdn/takeaglass"><img alt="OpenSSF Scorecard" src="https://img.shields.io/ossf-scorecard/github.com/wcksnrdn/takeaglass?style=flat-square&label=scorecard&labelColor=111&color=333" /></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/npm/l/@takeaglass/react?style=flat-square&labelColor=111&color=333" /></a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#components">Components</a> ·
  <a href="#props">Props</a> ·
  <a href="#browser-support">Browser support</a> ·
  <a href="#how-it-works">How it works</a>
</p>

<br />

Most "glassmorphism" is a `backdrop-filter: blur()` with a white border. Take a Glass models every element as a slab of glass with a curved rim, traces how light bends through that rim with Snell's law, and displaces the page behind it accordingly. You get the edge distortion, the specular highlight and, if you want it, the colour fringing of a real lens.

- **Physically based.** A convex squircle rim with a refractive index of 1.5. Only the rim bends light, just like a real pane.
- **Specular rim** that follows a light direction you choose, in every browser.
- **Chromatic dispersion**, optional, by splitting the displacement per colour channel.
- **Drop-in.** React 19, server-rendering safe, ships `"use client"`, zero runtime dependencies.

## Quick start

```bash
npm install @takeaglass/react
```

```tsx
"use client";

import { GlassButton, GlassCard } from "@takeaglass/react";

export function NowPlaying() {
  return (
    <GlassCard style={{ width: 360, padding: 24 }}>
      <h2>Now playing</h2>
      <GlassButton size="lg">Play</GlassButton>
    </GlassCard>
  );
}
```

Glass needs something behind it to bend, so put it over an image, a gradient or busy content.

## Components

| Component        | What it is                                                                     |
| ---------------- | ------------------------------------------------------------------------------ |
| `LiquidGlass`    | The primitive. Turns any element or component into glass with the `as` prop.   |
| `GlassCard`      | A `div` of glass for panels, sheets and widgets.                               |
| `GlassButton`    | A glass `button` in three sizes (`sm`, `md`, `lg`) with matching rim settings. |
| `GlassSwitch`    | An iOS-style switch whose thumb turns into a lens while pressed.               |
| `GlassSegmented` | A segmented control whose glass indicator slides between options.              |

```tsx
// Any element can be glass
<LiquidGlass as="a" href="/docs" radius={999} bezel={16} refraction={24}>
  Read the docs
</LiquidGlass>

<GlassSwitch defaultChecked onCheckedChange={(on) => console.log(on)} />

<GlassSegmented
  defaultValue="week"
  options={[
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
  ]}
/>
```

Hooks: `useSvgBackdropSupport()` tells you whether the browser renders refraction (see [Browser support](#browser-support)), and `useElementSize(element)` tracks an element's layout size without reacting to CSS transforms.

## Props

`LiquidGlass`, `GlassCard`, `GlassButton` and `GlassSegmented` accept these, on top of the usual props of the element they render. The defaults are exported as `glassDefaults`.

| Prop         | Default                  | Description                                            |
| ------------ | ------------------------ | ------------------------------------------------------ |
| `radius`     | `28`                     | Corner radius in px. `999` for a pill.                 |
| `bezel`      | `22`                     | Width of the curved rim. Only the rim bends light.     |
| `refraction` | `36`                     | Max backdrop displacement in px. Negative inverts.     |
| `blur`       | `1.5`                    | Frost, in px.                                          |
| `saturation` | `1.6`                    | Backdrop saturation multiplier.                        |
| `specular`   | `0.85`                   | Rim highlight strength, 0 – 1.                         |
| `chromatic`  | `0`                      | RGB split at the rim, 0 – 1. Costs 3× the filter work. |
| `tint`       | `rgba(255,255,255,0.06)` | Any CSS colour laid over the glass.                    |
| `lightAngle` | `-45`                    | Light direction in degrees. `0` = top, `90` = right.   |
| `shadow`     | `true`                   | Soft drop shadow.                                      |
| `glow`       | `false`                  | Pointer-following sheen.                               |
| `as`         | `"div"`                  | Element or component to render (`LiquidGlass` only).   |

## Browser support

| Browser                         | What you get                    |
| ------------------------------- | ------------------------------- |
| Chrome, Edge, Arc, Brave, Opera | Full refraction and specular    |
| Safari, Firefox                 | Frosted fallback + specular rim |

Only Chromium renders SVG filters inside `backdrop-filter` today. Detection is automatic and hydration-safe: the server and the first client render always agree, then Chromium upgrades to refraction.

## How it works

```
element size ──▶ rounded-rect SDF ──▶ rim profile + Snell's law ──▶ displacement map (R/G)
                                                       └──────────▶ specular map (alpha)

backdrop ──▶ feGaussianBlur ──▶ feDisplacementMap (×1, or ×3 for R/G/B) ──▶ saturate ──▶ element
```

For every pixel on the rim, a straight-down view ray is refracted through the rim's slope. How far it bends is baked into a displacement map, and an SVG `feDisplacementMap` applied through `backdrop-filter` moves whatever is behind the element by that amount. Maps are cached and shared between same-sized elements, so a row of buttons costs one map.

The full pipeline, the design decisions and the known limitations are in [docs/architecture.md](./docs/architecture.md).

## Packages

| Package                                 | Version                                                                                                                                      | Description                                                               |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [`@takeaglass/react`](./packages/react) | [![npm](https://img.shields.io/npm/v/@takeaglass/react?style=flat-square&label=&color=333)](https://www.npmjs.com/package/@takeaglass/react) | React components and hooks.                                               |
| [`@takeaglass/core`](./packages/core)   | [![npm](https://img.shields.io/npm/v/@takeaglass/core?style=flat-square&label=&color=333)](https://www.npmjs.com/package/@takeaglass/core)   | Framework-agnostic physics and maps. Build bindings for other frameworks. |

Both are ESM-only, versioned together, and published from CI with [npm provenance](https://docs.npmjs.com/generating-provenance-statements).

## Contributing

Contributions are welcome. Setup is one command; read [CONTRIBUTING.md](./CONTRIBUTING.md) for the scripts and the release flow. Please report security issues privately as described in [SECURITY.md](./SECURITY.md).

<details>
<summary>Repository layout</summary>

```
.
├── apps/
│   └── web/                  # Landing page & playground (Next.js 16, App Router)
├── packages/
│   ├── core/                 # @takeaglass/core — physics & maps, no framework
│   ├── react/                # @takeaglass/react — components & hooks
│   ├── tsconfig/             # Shared TypeScript presets
│   └── eslint-config/        # Shared ESLint config for packages
├── docs/                     # Architecture & decisions
├── .changeset/               # Pending release notes
└── .github/                  # CI, release, issue & PR templates
```

</details>

## License

[MIT](./LICENSE)
