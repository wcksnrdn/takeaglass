"use client";

import type { ComponentPropsWithoutRef, CSSProperties, Ref } from "react";
import type { GlassOptions } from "@takeaglass/core";
import { LiquidGlass } from "./liquid-glass";

const sizes = {
  sm: { height: 36, padding: "0 16px", fontSize: 14, bezel: 12, refraction: 14 },
  md: { height: 46, padding: "0 22px", fontSize: 15, bezel: 16, refraction: 20 },
  lg: { height: 58, padding: "0 30px", fontSize: 17, bezel: 20, refraction: 26 },
} as const;

export interface GlassButtonProps extends GlassOptions, Omit<ComponentPropsWithoutRef<"button">, keyof GlassOptions> {
  size?: keyof typeof sizes;
  ref?: Ref<HTMLElement>;
}

export function GlassButton({ size = "md", className, style, children, ...props }: GlassButtonProps) {
  const s = sizes[size];
  const buttonStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: s.height,
    padding: s.padding,
    fontSize: s.fontSize,
    fontWeight: 500,
    letterSpacing: "-0.01em",
    whiteSpace: "nowrap",
    ...style,
  };

  return (
    <LiquidGlass
      as="button"
      type="button"
      radius={999}
      bezel={s.bezel}
      refraction={s.refraction}
      glow
      className={className ? `lg-press ${className}` : "lg-press"}
      style={buttonStyle}
      {...props}
    >
      {children}
    </LiquidGlass>
  );
}
