"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useState, type ReactNode } from "react";

/** Control Center style tile: frosted when off, near-opaque when on. */
export function QuickToggle({ icon, label, defaultOn }: { icon: ReactNode; label: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(!!defaultOn);
  return (
    <LiquidGlass
      as="button"
      type="button"
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
      radius={26}
      bezel={18}
      refraction={24}
      glow
      tint={on ? "rgba(255,255,255,0.78)" : "rgba(255,255,255,0.06)"}
      className="lg-press flex size-[92px] flex-col items-start justify-between p-3.5 text-left"
      style={{ color: on ? "#111" : "#fff" }}
    >
      {icon}
      <span className="text-xs font-semibold">{label}</span>
    </LiquidGlass>
  );
}
