"use client";

import { GlassButton, GlassSegmented, GlassSwitch, LiquidGlass } from "@takeaglass/react";
import { useState } from "react";
import { MoonIcon, SparkIcon, WifiIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/section-heading";
import { Player } from "./player";
import { QuickToggle } from "./quick-toggle";
import { Tile } from "./tile";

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
          <LiquidGlass
            radius={28}
            bezel={22}
            refraction={34}
            tint="rgba(255,255,255,0.25)"
            className="w-64 p-2 text-neutral-900"
          >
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
