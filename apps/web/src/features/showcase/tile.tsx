import type { ReactNode } from "react";
import { Wallpaper, type WallpaperVariant } from "@/components/ui/wallpaper";

export function Tile({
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
