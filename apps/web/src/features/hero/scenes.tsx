"use client";

import { GlassCard, LiquidGlass } from "@takeaglass/react";
import type { CSSProperties, ReactNode } from "react";
import { SearchIcon } from "@/components/ui/icons";
import { MiniPlayer } from "./mini-player";
import { WeatherWidget } from "./weather-widget";

/*
 * One scene per tab in the hero stage. The enter animation sits on each glass
 * element itself: fading a wrapper would give it opacity < 1, which turns it
 * into a backdrop root and the glass inside would stop refracting the page.
 */

const enter = (i: number): CSSProperties => ({ animationDelay: `${i * 70}ms` });

export function HomeScene() {
  return (
    <>
      <WeatherWidget className="stage-in absolute! top-5 left-5 sm:top-7 sm:left-7" style={enter(0)} />
      <MiniPlayer className="stage-in absolute! top-7 right-7 max-md:hidden" style={enter(1)} />
    </>
  );
}

const playlists = [
  { title: "Ambient", meta: "48 tracks", art: "conic-gradient(from 160deg, #0f3f3c, #2d7d72, #8fbfae, #0f3f3c)" },
  { title: "Deep focus", meta: "32 tracks", art: "conic-gradient(from 40deg, #165a54, #e4eadf, #2d7d72, #165a54)" },
  { title: "Late night", meta: "27 tracks", art: "conic-gradient(from 270deg, #0b2b2a, #56a89b, #0b2b2a)" },
];

export function BrowseScene() {
  return (
    <div className="absolute inset-x-5 top-5 sm:inset-x-7 sm:top-7">
      <div className="stage-in mb-4 text-sm font-medium text-white/80" style={enter(0)}>
        Made for you
      </div>
      <div className="grid grid-cols-2 gap-3 sm:flex sm:gap-4">
        {playlists.map((p, i) => (
          <GlassCard
            key={p.title}
            radius={26}
            bezel={22}
            refraction={34}
            tint="rgba(255,255,255,0.05)"
            className={`stage-in sm:w-[200px] ${i === 2 ? "max-sm:hidden" : ""}`}
            style={{ padding: 12, ...enter(i + 1) }}
          >
            <div aria-hidden className="aspect-square rounded-[16px]" style={{ background: p.art }} />
            <div className="mt-3 px-1 text-sm font-medium">{p.title}</div>
            <div className="px-1 pb-1 text-xs text-white/60">{p.meta}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

const recent = [
  ["Refraction", "Snell & the Bezels", "3:42"],
  ["Total Internal", "The Critical Angles", "4:05"],
  ["Caustics", "Prism Club", "2:58"],
  ["Low Iron", "Float Glass", "3:21"],
];

export function LibraryScene() {
  return (
    <GlassCard
      radius={28}
      bezel={24}
      refraction={36}
      tint="rgba(30,10,6,0.12)"
      className="stage-in absolute! top-5 left-5 w-[calc(100%-2.5rem)] sm:top-7 sm:left-7 sm:w-[360px]"
      style={{ padding: 8, ...enter(0) }}
    >
      <div className="px-3 pt-2 pb-1 text-sm font-medium text-white/80">Recently played</div>
      <ol>
        {recent.map(([title, artist, time], i) => (
          <li key={title} className="flex items-center gap-3 rounded-2xl px-3 py-2.5">
            <span className="w-4 text-xs text-white/50 tabular-nums">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{title}</div>
              <div className="truncate text-xs text-white/60">{artist}</div>
            </div>
            <span className="text-xs text-white/50 tabular-nums">{time}</span>
          </li>
        ))}
      </ol>
    </GlassCard>
  );
}

const suggestions = ["Ambient glass", "Snell", "Prism Club", "Caustics"];

export function SearchScene() {
  return (
    <div className="absolute inset-x-5 top-5 flex flex-col items-center sm:inset-x-7 sm:top-10">
      <LiquidGlass
        as="label"
        radius={999}
        bezel={20}
        refraction={30}
        tint="rgba(18,16,14,0.35)"
        className="stage-in flex h-14 w-full max-w-[520px] items-center gap-3 px-5"
        style={enter(0)}
      >
        <SearchIcon size={18} className="shrink-0 opacity-70" />
        <input
          type="search"
          placeholder="Artists, songs, playlists"
          aria-label="Search"
          className="min-w-0 flex-1 bg-transparent text-[15px] text-white outline-none placeholder:text-white/50"
        />
      </LiquidGlass>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {suggestions.map((s, i) => (
          <Chip key={s} delay={i + 1}>
            {s}
          </Chip>
        ))}
      </div>
    </div>
  );
}

function Chip({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <LiquidGlass
      as="button"
      type="button"
      radius={999}
      bezel={12}
      refraction={14}
      glow
      tint="rgba(18,16,14,0.3)"
      className="lg-press stage-in px-4 py-2 text-[13px]"
      style={enter(delay)}
    >
      {children}
    </LiquidGlass>
  );
}
