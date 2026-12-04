import { GlassCard } from "@takeaglass/react";
import type { CSSProperties } from "react";
import { MoonIcon } from "@/components/ui/icons";

const hours = [
  ["Now", "21°"],
  ["20", "20°"],
  ["21", "19°"],
  ["22", "18°"],
  ["23", "17°"],
];

export function WeatherWidget({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <GlassCard
      radius={30}
      bezel={26}
      refraction={40}
      chromatic={0.12}
      tint="rgba(255,255,255,0.05)"
      className={className}
      style={{ padding: 20, width: 236, ...style }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[13px] font-medium">Lisbon</div>
          <div className="mt-1 text-[52px] leading-none font-extralight tracking-tight">21°</div>
        </div>
        <MoonIcon size={20} className="mt-1 opacity-80" />
      </div>
      <div className="mt-3 text-xs text-white/70">Clear evening · H 24° L 16°</div>
      <div className="mt-4 grid grid-cols-5 border-t border-white/15 pt-3 text-center text-[11px]">
        {hours.map(([h, t]) => (
          <div key={h} className="flex flex-col gap-1.5">
            <span className="text-white/60">{h}</span>
            <span className="font-medium">{t}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
