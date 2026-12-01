import { createDisplacementMap, createSpecularMap } from "@takeaglass/core";
import { useMemo } from "react";

interface UseGlassMapsOptions {
  width: number;
  height: number;
  radius: number;
  bezel: number;
  lightAngle: number;
  specular: number;
  /** Skip the displacement map when the browser can't use it. */
  refract: boolean;
  dpr: number;
}

/** Generated (and cached) displacement + specular images for the current shape. */
export function useGlassMaps({
  width,
  height,
  radius,
  bezel,
  lightAngle,
  specular,
  refract,
  dpr,
}: UseGlassMapsOptions) {
  const ready = width > 0 && height > 0;

  const displacement = useMemo(
    () => (ready && refract ? createDisplacementMap({ width, height, radius, bezel }) : null),
    [ready, refract, width, height, radius, bezel],
  );

  const specularMap = useMemo(
    () =>
      ready && specular > 0
        ? createSpecularMap({ width, height, radius, bezel, lightAngle, intensity: specular, scale: dpr })
        : null,
    [ready, width, height, radius, bezel, lightAngle, specular, dpr],
  );

  return { displacement, specular: specularMap };
}
