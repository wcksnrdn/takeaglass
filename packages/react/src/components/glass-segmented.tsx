"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { GlassOptions } from "@takeaglass/core";
import { LiquidGlass } from "./liquid-glass";

export interface SegmentedOption<V extends string> {
  value: V;
  label: ReactNode;
}

export interface GlassSegmentedProps<V extends string> extends GlassOptions {
  options: SegmentedOption<V>[];
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
  size?: "sm" | "md";
  className?: string;
  style?: CSSProperties;
  "aria-label"?: string;
}

/** A glass tab bar with a sliding indicator. */
export function GlassSegmented<V extends string>({
  options,
  value: controlled,
  defaultValue,
  onValueChange,
  size = "md",
  className,
  style,
  "aria-label": ariaLabel,
  ...glass
}: GlassSegmentedProps<V>) {
  const [uncontrolled, setUncontrolled] = useState(defaultValue ?? options[0]?.value);
  const value = controlled ?? uncontrolled;
  const itemRefs = useRef(new Map<V, HTMLButtonElement>());
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const el = value ? itemRefs.current.get(value) : undefined;
    if (!el) return;
    const update = () => setIndicator({ left: el.offsetLeft, width: el.offsetWidth });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, options]);

  const select = (v: V) => {
    if (controlled === undefined) setUncontrolled(v);
    onValueChange?.(v);
  };

  return (
    <LiquidGlass
      radius={999}
      bezel={16}
      refraction={22}
      role="tablist"
      aria-label={ariaLabel}
      className={className}
      style={{ display: "inline-flex", padding: 4, gap: 2, ...style }}
      {...glass}
    >
      {indicator && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            top: 4,
            bottom: 4,
            left: indicator.left,
            width: indicator.width,
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.28), rgba(255,255,255,0.14))",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -1px 0 rgba(255,255,255,0.12), 0 2px 10px rgba(0,0,0,0.15)",
            transition: "left .5s cubic-bezier(.3,1.4,.5,1), width .5s cubic-bezier(.3,1.4,.5,1)",
          }}
        />
      )}
      {options.map((o) => (
        <button
          key={o.value}
          ref={(el) => {
            if (el) itemRefs.current.set(o.value, el);
            else itemRefs.current.delete(o.value);
          }}
          type="button"
          role="tab"
          aria-selected={o.value === value}
          onClick={() => select(o.value)}
          style={{
            position: "relative",
            border: 0,
            background: "transparent",
            color: "inherit",
            font: "inherit",
            fontSize: size === "sm" ? 13 : 14,
            fontWeight: 500,
            padding: size === "sm" ? "6px 11px" : "8px 16px",
            borderRadius: 999,
            cursor: "pointer",
            opacity: o.value === value ? 1 : 0.7,
            transition: "opacity .2s",
            whiteSpace: "nowrap",
          }}
        >
          {o.label}
        </button>
      ))}
    </LiquidGlass>
  );
}
