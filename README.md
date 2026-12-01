# glassmorph

Real liquid glass for React. Not a `blur()` with a border: the backdrop is **refracted** through a physically-based lens profile, with specular rim highlights and optional chromatic dispersion.

- 🫧 Refraction computed from a convex squircle rim + Snell's law
- ✨ Directional specular highlight (works in every browser)
- 🌈 Optional chromatic aberration
- 📦 Zero dependencies besides React 19. Copy the folder, own the code.

## Install

```bash
npx degit wcksnrdn/glassmorph/components/liquid-glass components/liquid-glass
```

## Usage

```tsx
"use client";

import { GlassButton, GlassCard, LiquidGlass } from "@/components/liquid-glass";

export function Example() {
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

### Components

| Component        | What it is                                                      |
| ---------------- | --------------------------------------------------------------- |
| `LiquidGlass`    | The primitive. Polymorphic (`as`), works on any element.        |
| `GlassButton`    | Pill button with press/hover spring and pointer sheen.          |
| `GlassCard`      | Container with a thick, lens-like rim.                          |
| `GlassSwitch`    | iOS-style switch; the thumb turns into a lens while pressed.    |
| `GlassSegmented` | Tab bar / filter with a sliding selection.                      |

### Props

| Prop         | Default                  | Description                                              |
| ------------ | ------------------------ | -------------------------------------------------------- |
| `radius`     | `28`                     | Corner radius in px. `999` for a pill.                   |
| `bezel`      | `22`                     | Width of the curved rim. Only the rim bends light.       |
| `refraction` | `36`                     | Max backdrop displacement in px. Negative inverts.       |
| `blur`       | `1.5`                    | Frost, in px.                                            |
| `saturation` | `1.6`                    | Backdrop saturation multiplier.                          |
| `specular`   | `0.85`                   | Rim highlight strength, 0 – 1.                           |
| `chromatic`  | `0`                      | RGB split at the rim, 0 – 1. Costs 3× the filter work.   |
| `tint`       | `rgba(255,255,255,0.06)` | Any CSS colour laid over the glass.                      |
| `lightAngle` | `-45`                    | Light direction in degrees. `0` = top, `90` = right.     |
| `shadow`     | `true`                   | Soft drop shadow.                                        |
| `glow`       | `false`                  | Pointer-following sheen.                                 |

## How it works

1. **Lens model.** Each element is a slab with a convex squircle rim (`bezel`) around a flat centre.
2. **Refraction.** For each rim pixel we take the rounded-rect SDF for distance + normal, read the surface slope, refract a straight-down view ray with Snell's law (n = 1.5) and store the bend as a 2D vector in the R/G channels of a displacement map (`maps.ts`).
3. **Filter.** An SVG filter (`feImage` → `feDisplacementMap` → `feColorMatrix`) is applied with `backdrop-filter: url(#id)`. Chromatic mode runs the displacement once per colour channel with slightly different strengths.
4. **Specular.** A second generated image adds a rim light, brightest where the edge faces `lightAngle`.

Maps are regenerated on resize (ResizeObserver) and cached by shape.

## Browser support

| Browser                          | Result                              |
| -------------------------------- | ----------------------------------- |
| Chrome, Edge, Arc, Brave, Opera  | Full refraction + specular          |
| Safari, Firefox                  | Frosted fallback + specular rim     |

Only Chromium supports SVG filters inside `backdrop-filter` today. Detection is automatic.

## Tips

- Glass needs something to bend. Put it over imagery, colour or text, not flat fills.
- Don't stack glass on glass: an element with a backdrop filter only sees what is inside it.
- Keep `bezel` under about a third of the shortest side so the centre stays clear.
- Each instance is a GPU filter. Dozens are fine; hundreds in a scrolling list are not.

## Developing the site

```bash
npm install
npm run dev
```

The landing page lives in `app/` and `components/site/`. The library is `components/liquid-glass/`.

## License

MIT
