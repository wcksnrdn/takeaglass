"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useState, type CSSProperties } from "react";
import { PauseIcon, PlayIcon, SkipIcon } from "@/components/ui/icons";

export function MiniPlayer({ className, style }: { className?: string; style?: CSSProperties }) {
  const [playing, setPlaying] = useState(true);
  return (
    <LiquidGlass
      radius={999}
      bezel={22}
      refraction={30}
      tint="rgba(255,255,255,0.05)"
      className={`flex h-[68px] w-[316px] items-center gap-3 pr-3 pl-2.5 ${className ?? ""}`}
      style={style}
    >
      <div
        aria-hidden
        className="size-12 shrink-0 rounded-full"
        style={{
          background: "conic-gradient(from 200deg, #1d2f66, #4a68b8, #c98a72, #efc9a8, #1d2f66)",
          boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.15)",
        }}
      />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">Refraction</div>
        <div className="truncate text-xs text-white/60">Snell &amp; the Bezels</div>
      </div>
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={() => setPlaying((p) => !p)}
        className="grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
      >
        {playing ? <PauseIcon size={18} /> : <PlayIcon size={18} />}
      </button>
      <button
        type="button"
        aria-label="Next"
        className="-ml-1 grid size-10 place-items-center rounded-full transition-colors hover:bg-white/10"
      >
        <SkipIcon size={16} />
      </button>
    </LiquidGlass>
  );
}
