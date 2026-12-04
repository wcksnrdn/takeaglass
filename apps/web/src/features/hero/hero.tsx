"use client";

import { useSvgBackdropSupport } from "@takeaglass/react";
import { useRef, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useMounted } from "@/hooks/use-mounted";
import { GlassText } from "./glass-text";
import { HeroLens } from "./hero-lens";
import { InstallChip } from "./install-chip";
import { Plasma, type LensLight } from "./plasma";

const pad = (n: number) => String(Math.round(n)).padStart(4, "0");

/** One line of the poster headline, sitting on a faint typographic baseline. */
function Line({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className="block border-b border-white/[0.07]">
      <span className={`block translate-y-[0.06em] ${className}`}>{children}</span>
    </span>
  );
}

export function Hero() {
  const area = useRef<HTMLElement>(null);
  // shared with the plasma shader so light pools under the lens
  const light = useRef<LensLight>({ x: -9999, y: -9999, size: 360 });
  const anchor = useRef<HTMLSpanElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const coarse = useMediaQuery("(pointer: coarse)");
  const supported = useSvgBackdropSupport();
  const mounted = useMounted();

  const hint = !mounted
    ? " "
    : !supported
      ? "Frosted fallback here — open in Chrome, Edge or Arc to see refraction."
      : coarse
        ? "Tap anywhere — the lens follows."
        : "Move your cursor — the lens follows.";

  return (
    <section
      id="top"
      ref={area}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden px-4 pt-28 pb-8 sm:px-8 sm:pt-32"
    >
      <Plasma lens={light} />

      {/* editorial meta row */}
      <div className="relative flex items-start justify-between gap-6 font-mono text-[11px] tracking-[0.12em] text-subtle uppercase">
        <a
          href={site.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden transition-colors hover:text-foreground sm:inline"
        >
          v0.1 — Open source, MIT ↗
        </a>
      </div>

      <h1 className="relative mt-10 text-[20vw] sm:text-[clamp(3.6rem,14.6vw,15rem)] leading-[0.86] font-medium tracking-[-0.06em] select-none sm:mt-6">
        <Line className="flex items-end justify-between gap-8">
          <GlassText>Glass</GlassText>
          <span className="mb-[0.18em] hidden max-w-[19rem] text-left text-[15px] leading-relaxed font-normal tracking-normal text-muted lg:block">
            Refraction, specular rims and chromatic dispersion computed from a real lens profile, rendered live in your
            browser.
          </span>
        </Line>
        <Line className="text-right">
          that{" "}
          <span ref={anchor} className="font-serif font-normal tracking-[-0.03em] italic">
            bends
          </span>
        </Line>
        <Line className="pl-[16vw]">light.</Line>
      </h1>

      <p className="relative mt-8 max-w-md text-[17px] leading-relaxed text-pretty text-muted lg:hidden">
        Refraction, specular rims and chromatic dispersion computed from a real lens profile, rendered live in your
        browser.
      </p>

      <div className="relative mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <a
            href="#install"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-5 text-[15px] font-medium text-background transition-opacity hover:opacity-90"
          >
            Get started
            <ArrowRightIcon size={16} />
          </a>
          <InstallChip />
        </div>
        <div className="flex flex-col gap-1 font-mono text-[11px] tracking-[0.08em] text-subtle sm:items-end">
          <span>{hint}</span>
          <span aria-hidden>
            lens · n 1.50 · <span ref={readout}>x 0000 y 0000</span>
          </span>
        </div>
      </div>

      <HeroLens
        area={area}
        anchor={anchor}
        onMove={(x, y, size) => {
          light.current = { x, y, size };
          if (readout.current) readout.current.textContent = `x ${pad(x)}  y ${pad(y)}`;
        }}
      />
    </section>
  );
}
