"use client";

import { GlassSegmented, useSvgBackdropSupport } from "@takeaglass/react";
import { useState } from "react";
import { DraggableGlass } from "@/components/ui/draggable-glass";
import { Wallpaper } from "@/components/ui/wallpaper";
import { useMounted } from "@/hooks/use-mounted";
import { MiniPlayer } from "./mini-player";
import { WeatherWidget } from "./weather-widget";

const tabs = [
  { value: "home", label: "Home" },
  { value: "browse", label: "Browse" },
  { value: "library", label: "Library" },
  { value: "search", label: "Search" },
];

const lens = { blur: 0, chromatic: 0.12, specular: 1, saturation: 1.2, tint: "rgba(255,255,255,0.03)" } as const;

/** The product, in context: a few glass surfaces over a calm wallpaper. */
export function HeroStage() {
  const [tab, setTab] = useState("home");
  const supported = useSvgBackdropSupport();
  const mounted = useMounted();

  return (
    <figure className="mx-auto mt-16 w-full max-w-6xl sm:mt-20">
      <div className="relative isolate h-[500px] overflow-hidden rounded-[28px] text-white ring-1 ring-white/10 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.9)] sm:h-[clamp(520px,56vw,660px)]">
        <Wallpaper variant="dusk" className="-z-10" />

        <WeatherWidget className="absolute! top-5 left-5 sm:top-7 sm:left-7" />
        <MiniPlayer className="absolute! top-7 right-7 max-md:hidden" />

        <div className="absolute inset-x-0 bottom-5 flex justify-center px-4 sm:bottom-7">
          <GlassSegmented
            aria-label="Sections"
            value={tab}
            onValueChange={setTab}
            tint="rgba(12,16,32,0.42)"
            blur={3}
            options={tabs}
          />
        </div>

        <DraggableGlass
          width={184}
          height={184}
          radius={92}
          bezel={30}
          refraction={34}
          start={{ x: 0.64, y: 0.66 }}
          label="Glass lens"
          className="max-md:hidden!"
          {...lens}
        />
        <DraggableGlass
          width={124}
          height={124}
          radius={62}
          bezel={22}
          refraction={26}
          start={{ x: 0.66, y: 0.64 }}
          label="Glass lens"
          className="md:hidden!"
          {...lens}
        />
      </div>
      <figcaption className="mt-4 text-center text-[13px] text-subtle">
        {mounted && !supported
          ? "You're seeing the frosted fallback — open this page in Chrome, Edge or Arc to see refraction."
          : "Rendered live in your browser. Drag the lens."}
      </figcaption>
    </figure>
  );
}
