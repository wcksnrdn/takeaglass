<p align="center">
  <img src="https://raw.githubusercontent.com/wcksnrdn/takeaglass/main/.github/assets/hero.jpg" alt="Take a Glass: a liquid lens refracting the word “bends” in “Glass that bends light”" width="100%" />
</p>

# @takeaglass/react

Real liquid glass for React 19. The backdrop is refracted through a physically-based lens profile, with specular rim highlights and optional chromatic dispersion. Server-rendering safe, zero runtime dependencies.

```bash
npm install @takeaglass/react
```

```tsx
"use client";

import { GlassButton, GlassCard, LiquidGlass } from "@takeaglass/react";

export function NowPlaying() {
  return (
    <GlassCard style={{ width: 360, padding: 24 }}>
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

**Components:** `LiquidGlass`, `GlassCard`, `GlassButton`, `GlassSwitch`, `GlassSegmented`. **Hooks:** `useSvgBackdropSupport`, `useElementSize`.

Full refraction renders in Chromium browsers (Chrome, Edge, Arc, Brave, Opera); Safari and Firefox get a frosted fallback with the specular rim. Detection is automatic.

See the [project README](https://github.com/wcksnrdn/takeaglass#readme) for every prop, browser support and how it works.

## License

[MIT](https://github.com/wcksnrdn/takeaglass/blob/main/LICENSE)
