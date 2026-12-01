"use client";

import { useState, type ComponentPropsWithoutRef } from "react";
import { LiquidGlass } from "./liquid-glass";

export interface GlassSwitchProps
  extends Omit<ComponentPropsWithoutRef<"button">, "onChange" | "value"> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Track colour when on. */
  color?: string;
}

const W = 64;
const H = 28;
const THUMB_W = 38;
const THUMB_H = 24;

/**
 * iOS-style switch. The thumb is solid at rest and turns into a glass lens
 * while it is being pressed, refracting the track underneath.
 */
export function GlassSwitch({
  checked: controlled,
  defaultChecked = false,
  onCheckedChange,
  color = "#34c759",
  disabled,
  style,
  ...props
}: GlassSwitchProps) {
  const [uncontrolled, setUncontrolled] = useState(defaultChecked);
  const [pressed, setPressed] = useState(false);
  const checked = controlled ?? uncontrolled;

  const toggle = () => {
    const next = !checked;
    if (controlled === undefined) setUncontrolled(next);
    onCheckedChange?.(next);
  };

  const inset = (H - THUMB_H) / 2;
  const x = checked ? W - THUMB_W - inset : inset;
  const grow = pressed ? 1.45 : 1;

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={toggle}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      style={{
        position: "relative",
        width: W,
        height: H,
        padding: 0,
        border: 0,
        borderRadius: H,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        background: checked ? color : "rgba(120,120,128,0.32)",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.25)",
        transition: "background .3s ease",
        WebkitTapHighlightColor: "transparent",
        ...style,
      }}
      {...props}
    >
      <LiquidGlass
        radius={999}
        bezel={10}
        refraction={10}
        blur={0}
        specular={1}
        tint="rgba(255,255,255,0.08)"
        style={{
          position: "absolute",
          top: inset,
          left: 0,
          width: THUMB_W,
          height: THUMB_H,
          transform: `translateX(${x}px) scale(${grow})`,
          transition: "transform .45s cubic-bezier(.3,1.6,.5,1)",
        }}
      >
        <span
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            background: "#fff",
            opacity: pressed ? 0 : 1,
            transition: "opacity .2s ease",
          }}
        />
      </LiquidGlass>
    </button>
  );
}
