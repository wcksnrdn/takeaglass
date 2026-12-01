"use client";

import { useState, type ReactNode } from "react";
import {
  GlassButton,
  GlassCard,
  GlassSegmented,
  GlassSwitch,
  LiquidGlass,
} from "@/components/liquid-glass";
import { MoonIcon, PauseIcon, PlayIcon, SkipIcon, SparkIcon, WifiIcon } from "./icons";
import { Wallpaper, type WallpaperVariant } from "./wallpaper";

function Tile({
  title,
  tag,
  description,
  wallpaper,
  className = "",
  children,
}: {
  title: string;
  tag: string;
  description: string;
  wallpaper: WallpaperVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <figure className={`flex min-w-0 flex-col gap-4 ${className}`}>
      <div className="relative isolate flex min-h-[340px] flex-1 items-center justify-center overflow-hidden rounded-[28px] border border-line p-6">
        <Wallpaper variant={wallpaper} className="-z-10" />
        {children}
      </div>
      <figcaption className="flex items-baseline justify-between gap-4 px-1">
        <div>
          <div className="font-medium">{title}</div>
          <div className="mt-1 text-sm text-muted">{description}</div>
        </div>
        <code className="shrink-0 rounded-md border border-line px-2 py-1 font-mono text-xs text-subtle">{tag}</code>
      </figcaption>
    </figure>
  );
}

function Player() {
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

function QuickToggle({ icon, label, defaultOn }: { icon: ReactNode; label: string; defaultOn?: boolean }) {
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

export function Showcase() {
  const [tab, setTab] = useState("glass");
  return (
    <section id="components" className="mx-auto w-full max-w-6xl scroll-mt-24 px-4 py-28">
      <SectionHeading
        eyebrow="Components"
        title="Buttons, panels and controls — all real glass."
        body="Every piece is built on one primitive, LiquidGlass. Drop it on any element and the backdrop bends at the rim, catches a highlight and stays crisp in the middle."
      />

      <div className="mt-14 grid gap-x-6 gap-y-10 md:grid-cols-6">
        <Tile
          className="md:col-span-4"
          wallpaper="sunset"
          title="GlassCard"
          tag="<GlassCard />"
          description="Panels, sheets and widgets with a thick, lens-like rim."
        >
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            <Player />
            <div className="grid grid-cols-2 gap-3">
              <QuickToggle icon={<WifiIcon size={22} />} label="Wi-Fi" defaultOn />
              <QuickToggle icon={<MoonIcon size={22} />} label="Focus" />
              <QuickToggle icon={<SparkIcon size={22} />} label="Glow" />
              <QuickToggle icon={<span className="text-lg leading-none font-semibold">Aa</span>} label="Text" />
            </div>
          </div>
        </Tile>

        <Tile
          className="md:col-span-2"
          wallpaper="stripes"
          title="GlassButton"
          tag="<GlassButton />"
          description="Pill buttons that squish on press."
        >
          <div className="flex flex-col items-center gap-4">
            <GlassButton size="lg" tint="rgba(255,255,255,0.1)" style={{ textShadow: "0 1px 8px rgba(0,0,0,.35)" }}>
              Get started
            </GlassButton>
            <GlassButton size="md" tint="rgba(0,0,0,0.12)" style={{ textShadow: "0 1px 8px rgba(0,0,0,.35)" }}>
              Secondary
            </GlassButton>
            <GlassButton size="sm" tint="rgba(255,255,255,0.1)" style={{ textShadow: "0 1px 8px rgba(0,0,0,.35)" }}>
              Small
            </GlassButton>
          </div>
        </Tile>

        <Tile
          className="md:col-span-3"
          wallpaper="type"
          title="GlassSegmented"
          tag="<GlassSegmented />"
          description="Tab bars and filters with a sliding selection."
        >
          <GlassSegmented
            aria-label="Material"
            value={tab}
            onValueChange={setTab}
            tint="rgba(12,12,16,0.62)"
            blur={3}
            options={[
              { value: "glass", label: "Glass" },
              { value: "frost", label: "Frost" },
              { value: "prism", label: "Prism" },
              { value: "clear", label: "Clear" },
            ]}
          />
        </Tile>

        <Tile
          className="md:col-span-3"
          wallpaper="paper"
          title="GlassSwitch"
          tag="<GlassSwitch />"
          description="The thumb turns into a lens while you hold it."
        >
          <LiquidGlass radius={28} bezel={22} refraction={34} tint="rgba(255,255,255,0.25)" className="w-64 p-2 text-neutral-900">
            {["Liquid mode", "Chromatic edges", "Reduce motion"].map((label, i) => (
              <label key={label} className="flex items-center justify-between gap-4 rounded-2xl px-3 py-2.5">
                <span className="text-sm font-medium">{label}</span>
                <GlassSwitch defaultChecked={i < 2} aria-label={label} />
              </label>
            ))}
          </LiquidGlass>
        </Tile>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="max-w-2xl">
      <div className="text-sm font-medium tracking-wide text-[#a9c4ff]">{eyebrow}</div>
      <h2 className="mt-3 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl">{title}</h2>
      <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{body}</p>
    </div>
  );
}
