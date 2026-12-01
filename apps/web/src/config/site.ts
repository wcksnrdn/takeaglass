export const site = {
  name: "take a glass",
  title: "Take a Glass — real liquid glass for React",
  description:
    "Physically-based liquid glass for React. Real refraction, specular rims and chromatic dispersion — zero-dependency components.",
  /** Canonical origin. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  repo: "https://github.com/wcksnrdn/takeaglass",
  npm: {
    react: "@takeaglass/react",
    core: "@takeaglass/core",
  },
} as const;
