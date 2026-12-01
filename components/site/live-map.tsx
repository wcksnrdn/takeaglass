"use client";

import { useSyncExternalStore } from "react";
import { createDisplacementMap } from "@/components/liquid-glass";

const noop = () => () => {};
const shape = { width: 280, height: 168, radius: 48, bezel: 40 };

let cached: string | null = null;
const getMap = () => (cached ??= createDisplacementMap(shape));

export function LiveMap() {
  const src = useSyncExternalStore(noop, getMap, () => null);
  return (
    <div className="flex aspect-[5/3] items-center justify-center rounded-2xl border border-line bg-[#808080] p-3">
      {src && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Displacement map of a rounded rectangle" className="h-full w-auto" />
      )}
    </div>
  );
}
