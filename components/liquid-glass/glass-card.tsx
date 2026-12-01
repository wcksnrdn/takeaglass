"use client";

import type { ComponentPropsWithoutRef, Ref } from "react";
import { LiquidGlass, type GlassOptions } from "./liquid-glass";

export interface GlassCardProps
  extends GlassOptions,
    Omit<ComponentPropsWithoutRef<"div">, keyof GlassOptions> {
  ref?: Ref<HTMLElement>;
}

/** A container with sensible defaults for panels, sheets and widgets. */
export function GlassCard({ style, ...props }: GlassCardProps) {
  return (
    <LiquidGlass
      radius={32}
      bezel={28}
      refraction={44}
      style={{ padding: 24, ...style }}
      {...props}
    />
  );
}
