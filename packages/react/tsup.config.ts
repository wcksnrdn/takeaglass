import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true,
  target: "es2022",
  external: ["react", "react-dom", "@takeaglass/core"],
  // Every export uses hooks; mark the whole bundle as a client module for RSC frameworks.
  banner: { js: '"use client";' },
});
