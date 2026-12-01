"use client";

import { GlassButton, GlassCard } from "@takeaglass/react";
import { useState } from "react";
import { PauseIcon, PlayIcon, SkipIcon } from "@/components/ui/icons";

/** A media widget: shows a card with glass buttons inside it. */
export function Player() {
  const [playing, setPlaying] = useState(true);
  return (
    <GlassCard className="w-full max-w-[360px]" tint="rgba(255,255,255,0.05)" chromatic={0.15}>
      <div className="flex items-center gap-4">
        <div
          aria-hidden
          className="size-16 shrink-0 rounded-2xl shadow-lg"
          style={{ background: "conic-gradient(from 210deg, #ff6b6b, #ffd166, #06d6a0, #4cc9f0, #b388ff, #ff6b6b)" }}
        />
        <div className="min-w-0">
          <div className="truncate font-semibold">Refraction (Extended Mix)</div>
          <div className="truncate text-sm text-white/65">Snell & the Bezels</div>
        </div>
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-[62%] rounded-full bg-white/85" />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-white/55">
        <span>2:18</span>
        <span>-1:24</span>
      </div>
      <div className="mt-3 flex items-center justify-center gap-4">
        <GlassButton size="md" aria-label="Previous" style={{ width: 46, padding: 0 }}>
          <SkipIcon flip size={16} />
        </GlassButton>
        <GlassButton
          size="lg"
          aria-label={playing ? "Pause" : "Play"}
          onClick={() => setPlaying((p) => !p)}
          tint="rgba(255,255,255,0.16)"
          style={{ width: 58, padding: 0 }}
        >
          {playing ? <PauseIcon size={20} /> : <PlayIcon size={20} />}
        </GlassButton>
        <GlassButton size="md" aria-label="Next" style={{ width: 46, padding: 0 }}>
          <SkipIcon size={16} />
        </GlassButton>
      </div>
    </GlassCard>
  );
}
