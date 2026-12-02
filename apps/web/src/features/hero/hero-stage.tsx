"use client";

import { GlassSegmented, useSvgBackdropSupport } from "@takeaglass/react";
import { useState, type ReactNode } from "react";
import { DraggableGlass } from "@/components/ui/draggable-glass";
import { Wallpaper, type WallpaperVariant } from "@/components/ui/wallpaper";
import { useMounted } from "@/hooks/use-mounted";
import { BrowseScene, HomeScene, LibraryScene, SearchScene } from "./scenes";

type Tab = "home" | "browse" | "library" | "search";

const scenes: Record<Tab, { label: string; wallpaper: WallpaperVariant; Scene: () => ReactNode; tabTint: string }> = {
  home: { label: "Home", wallpaper: "dusk", Scene: HomeScene, tabTint: "rgba(12,16,32,0.42)" },
  browse: { label: "Browse", wallpaper: "tide", Scene: BrowseScene, tabTint: "rgba(4,24,22,0.42)" },
  library: { label: "Library", wallpaper: "ember", Scene: LibraryScene, tabTint: "rgba(30,10,6,0.42)" },
  search: { label: "Search", wallpaper: "type", Scene: SearchScene, tabTint: "rgba(18,16,14,0.5)" },
};

const tabs = (Object.keys(scenes) as Tab[]).map((value) => ({ value, label: scenes[value].label }));

const lens = { blur: 0, chromatic: 0.12, specular: 1, saturation: 1.2, tint: "rgba(255,255,255,0.03)" } as const;

/** The product, in context: a few glass surfaces over a calm wallpaper. */
export function HeroStage() {
  const [tab, setTab] = useState<Tab>("home");
  const { Scene, tabTint } = scenes[tab];
  const supported = useSvgBackdropSupport();
  const mounted = useMounted();

  return (
    <figure className="mx-auto mt-16 w-full max-w-6xl sm:mt-20">
      <div className="relative isolate h-[500px] overflow-hidden rounded-[28px] text-white ring-1 ring-white/10 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.9)] sm:h-[clamp(520px,56vw,660px)]">
        {/* every wallpaper stays mounted so switching tabs is a crossfade, not a flash */}
        {(Object.keys(scenes) as Tab[]).map((key) => (
          <Wallpaper
            key={key}
            variant={scenes[key].wallpaper}
            className={`-z-10 transition-opacity duration-700 ${key === tab ? "opacity-100" : "opacity-0"}`}
          />
        ))}

        <div role="tabpanel" aria-label={scenes[tab].label} key={tab}>
          <Scene />
        </div>

        <div className="absolute inset-x-0 bottom-5 flex justify-center px-4 sm:bottom-7">
          <GlassSegmented
            aria-label="Sections"
            value={tab}
            onValueChange={setTab}
            tint={tabTint}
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
