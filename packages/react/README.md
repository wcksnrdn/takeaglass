# @takeaglass/react

Real liquid glass for React 19. The backdrop is refracted through a physically-based lens profile, with specular rim highlights and optional chromatic dispersion.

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

See the [main README](../../README.md) for props, browser support and how it works.

## License

MIT
