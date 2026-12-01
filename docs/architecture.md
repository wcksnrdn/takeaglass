# Architecture

## The rendering pipeline

```
element size ──▶ rounded-rect SDF ──▶ rim profile + Snell's law ──▶ displacement map (R/G)
                                                       └──────────▶ specular map (alpha)

backdrop ──▶ feGaussianBlur ──▶ feDisplacementMap (×1, or ×3 for R/G/B) ──▶ saturate ──▶ element
                                         ▲
                              feImage(displacement map)

element background = pointer sheen + specular map + tint
```

1. **Shape.** `sampleRoundedRect` (core/geometry) gives the distance to the edge and the outward normal for every pixel.
2. **Profile.** The rim is a convex squircle, `h(t) = (1 − (1 − t)⁴)^¼`. `refractionProfile` refracts a straight-down view ray through its slope (n = 1.5) and stores how far the ray bends, normalised to 0 – 1.
3. **Maps.** `computeDisplacementMap` writes the inward bend as R/G offsets around 128. `computeSpecularMap` writes a rim light in alpha, brightest where the normal faces `lightAngle`. Both return raw RGBA buffers, so they are testable in Node; `encode.ts` turns them into cached PNG data URLs in the browser.
4. **Filter.** The React binding renders an SVG `<filter>` (portalled to `body`) and points `backdrop-filter: url(#id)` at it. Chromatic mode runs `feDisplacementMap` once per colour channel with different strengths and recombines them with `screen` blends.
5. **Paint.** Specular, tint and sheen are background layers on the element itself, so children are never covered and no wrapper element is needed.

## Decisions

### Core and React are separate packages

The physics has nothing to do with React. Keeping it in `@takeaglass/core` means it is unit-tested without a DOM, and bindings for Vue, Svelte or Web Components can reuse it unchanged. The two packages are versioned together (changesets `fixed` group) to avoid compatibility matrices.

### Browser detection by engine, not `CSS.supports`

Safari and Firefox report `CSS.supports("backdrop-filter", "url(#x)")` as `true` but render nothing. `supportsSvgBackdropFilter` checks for Chromium instead and the React hook reads it through `useSyncExternalStore` with a `false` server snapshot, so server HTML and the first client render always match.

### Fallback is frost, not nothing

Without refraction, a light blur doesn't read as glass, so the fallback uses at least 10 px of blur. The specular rim is a plain image and renders everywhere.

### Maps are regenerated on resize and cached

Generation is O(pixels) but only the rim does real work: rows clear of the top/bottom rim only touch the left and right bezel columns. An LRU cache (96 entries) shares maps between same-sized elements, e.g. a row of buttons. Size is read with `offsetWidth/Height` so CSS transforms (hover, press) never trigger a rebuild.

### ESM only

Both packages ship ESM with type declarations. Every supported React 19 environment handles ESM; CJS would double the build matrix for no real user. The React bundle starts with `"use client"` so it works in React Server Components frameworks without wrappers.

## Known limitations

- **Glass on glass.** An element with `backdrop-filter` becomes a backdrop root: glass nested inside glass only sees its parent's content, not the page.
- **Cost.** Each instance is a GPU filter. Dozens are fine; hundreds in a scrolling list are not.
- **Aliasing.** `feDisplacementMap` samples without interpolation, so high refraction over hard-edged backgrounds shows slight stair-stepping on 1× screens.
