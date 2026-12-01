# Take a Glass

Real liquid glass for the web. Not a `blur()` with a border: the backdrop is **refracted** through a physically-based lens profile, with specular rim highlights and optional chromatic dispersion.

[![CI](https://github.com/wcksnrdn/takeaglass/actions/workflows/ci.yml/badge.svg)](https://github.com/wcksnrdn/takeaglass/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@takeaglass/react.svg)](https://www.npmjs.com/package/@takeaglass/react)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

- 🫧 Refraction computed from a convex squircle rim + Snell's law
- ✨ Directional specular highlight that works in every browser
- 🌈 Optional chromatic aberration
- ⚛️ React 19, server-rendering safe, zero runtime dependencies

```bash
npm install @takeaglass/react
```

```tsx
"use client";

import { GlassButton, GlassCard, LiquidGlass } from "@takeaglass/react";

export function NowPlaying() {
  return (
    <GlassCard style={{ width: 360 }}>
      <h2>Now playing</h2>
      <GlassButton size="lg">Play</GlassButton>
    </GlassCard>
  );
}

// Any element can be glass
<LiquidGlass as="a" href="/docs" radius={999} bezel={16} refraction={24}>
  Read the docs
</LiquidGlass>;
```

## Packages

| Package                                 | Description                                                                                      |
| --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| [`@takeaglass/react`](./packages/react) | React components: `LiquidGlass`, `GlassButton`, `GlassCard`, `GlassSwitch`, `GlassSegmented`.    |
| [`@takeaglass/core`](./packages/core)   | Framework-agnostic physics and map generation. Build bindings for other frameworks on top of it. |

## Props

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
| `as`         | `"div"`                  | Element or component to render.                        |

## Browser support

| Browser                         | Result                          |
| ------------------------------- | ------------------------------- |
| Chrome, Edge, Arc, Brave, Opera | Full refraction + specular      |
| Safari, Firefox                 | Frosted fallback + specular rim |

Only Chromium supports SVG filters inside `backdrop-filter` today. Detection is automatic.

## How it works

See [docs/architecture.md](./docs/architecture.md) for the full pipeline. In short: each element is modelled as a slab with a curved rim; for every rim pixel a view ray is refracted with Snell's law, the bend is baked into a displacement map, and an SVG `feDisplacementMap` filter applied through `backdrop-filter` bends whatever is behind the element.

## Repository layout

```
.
├── apps/
│   └── web/                  # Landing page & playground (Next.js 16, App Router)
│       └── src/
│           ├── app/          # Routes, metadata, OG image, sitemap, robots
│           ├── components/   # Shared UI: layout/ (header, footer) and ui/ (primitives)
│           ├── features/     # One folder per page section: hero, showcase, playground, …
│           ├── config/       # Site-wide constants
│           └── hooks/
├── packages/
│   ├── core/                 # @takeaglass/core — physics & maps, no framework
│   ├── react/                # @takeaglass/react — components & hooks
│   ├── tsconfig/             # Shared TypeScript presets
│   └── eslint-config/        # Shared ESLint config for packages
├── docs/                     # Architecture & decisions
├── .changeset/               # Pending release notes
└── .github/                  # CI, release, issue & PR templates
```

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) to get set up — it takes one command.

## License

[MIT](./LICENSE)
