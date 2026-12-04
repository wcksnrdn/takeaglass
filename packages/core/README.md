# @takeaglass/core

Framework-agnostic building blocks for liquid glass. Most people want [`@takeaglass/react`](https://www.npmjs.com/package/@takeaglass/react) instead; use this package to build bindings for another framework or to render maps yourself.

```bash
npm install @takeaglass/core
```

## API

| Export                                        | Environment | Description                                                            |
| --------------------------------------------- | ----------- | ---------------------------------------------------------------------- |
| `computeDisplacementMap(shape)`               | any         | RGBA buffer for `feDisplacementMap` (R/G = x/y offset around 128).     |
| `computeSpecularMap(options)`                 | any         | RGBA buffer with the rim highlight in alpha.                           |
| `createDisplacementMap` / `createSpecularMap` | browser     | Same, encoded as cached PNG data URLs.                                 |
| `displacementPasses(params)`                  | any         | The `feDisplacementMap` passes (one, or R/G/B for chromatic).          |
| `supportsSvgBackdropFilter(navigator?)`       | any         | `true` on Chromium, the only engine that renders SVG backdrop filters. |
| `refractionProfile(ior?)`                     | any         | Normalised bend across the rim, from Snell's law.                      |
| `glassDefaults`                               | any         | Default visual options.                                                |

## How it works

The pipeline and design decisions are documented in [docs/architecture.md](https://github.com/wcksnrdn/takeaglass/blob/main/docs/architecture.md).

## License

[MIT](https://github.com/wcksnrdn/takeaglass/blob/main/LICENSE)
