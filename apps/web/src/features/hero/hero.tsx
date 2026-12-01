"use client";

import { GlassButton, LiquidGlass } from "@takeaglass/react";
import { DraggableGlass } from "@/components/ui/draggable-glass";
import { ArrowRightIcon, GitHubIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { AuroraBlobs } from "@/components/ui/wallpaper";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col items-center overflow-hidden px-4 pt-36 pb-56 md:pb-24"
    >
      <div aria-hidden className="wp-aurora absolute inset-0 -z-10">
        <AuroraBlobs intense />
        <div className="wp-grid-lines absolute inset-0" />
      </div>

      <LiquidGlass
        radius={999}
        bezel={10}
        refraction={10}
        blur={4}
        shadow={false}
        tint="rgba(255,255,255,0.05)"
        className="mb-8 flex items-center gap-2 px-4 py-1.5 text-[13px] text-muted"
      >
        <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_2px] shadow-emerald-400/60" />
        Open source · MIT · zero dependencies
      </LiquidGlass>

      <h1 className="max-w-5xl text-center text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.045em]">
        Glass that
        <br />
        <span className="bg-gradient-to-r from-[#9ec5ff] via-[#e3b4ff] to-[#ffb3c7] bg-clip-text text-transparent">
          actually bends light.
        </span>
      </h1>

      <p className="mt-7 max-w-xl text-center text-lg leading-relaxed text-muted text-balance">
        Not another <code className="font-mono text-[0.9em] text-foreground">blur()</code>. Take a Glass refracts
        whatever sits behind your UI through a real lens profile — with specular rims and chromatic dispersion — as
        drop-in React components.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <GlassButton
          size="lg"
          tint="rgba(255,255,255,0.14)"
          onClick={() => document.getElementById("playground")?.scrollIntoView()}
        >
          Open the playground
          <ArrowRightIcon size={18} />
        </GlassButton>
        <GlassButton size="lg" onClick={() => window.open(site.repo, "_blank", "noopener")}>
          <GitHubIcon size={18} />
          View source
        </GlassButton>
      </div>

      <DraggableGlass
        width={220}
        height={220}
        radius={110}
        bezel={60}
        refraction={70}
        blur={0}
        chromatic={0.35}
        specular={1}
        tint="rgba(255,255,255,0.02)"
        start={{ x: 0.74, y: 0.36 }}
        label="Glass lens"
        className="max-md:hidden!"
      >
        <span className="pointer-events-none absolute inset-x-0 bottom-5 text-center text-[11px] font-medium tracking-wide text-white/70 uppercase">
          drag me
        </span>
      </DraggableGlass>

      <DraggableGlass
        width={140}
        height={140}
        radius={70}
        bezel={42}
        refraction={46}
        blur={0}
        chromatic={0.3}
        specular={1}
        tint="rgba(255,255,255,0.02)"
        start={{ x: 0.5, y: 0.89 }}
        label="Glass lens"
        className="md:hidden!"
      />
    </section>
  );
}
