"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useEffect, useId, useState } from "react";
import { GitHubIcon } from "@/components/ui/icons";
import { site } from "@/config/site";
import type { NavLink } from "./nav-links";

/** Glass droplet that opens a glass sheet of links on small screens. */
export function MobileMenu({ links, active }: { links: readonly NavLink[]; active: string | null }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <LiquidGlass
        as="button"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        radius={999}
        bezel={14}
        refraction={16}
        blur={3}
        glow
        tint="rgba(16,16,18,0.42)"
        className="lg-press grid size-11 place-items-center"
      >
        <span aria-hidden className="relative block h-3 w-4">
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0.5"}`}
          />
          <span
            className={`absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`}
          />
        </span>
      </LiquidGlass>

      {open && (
        <LiquidGlass
          id={panelId}
          as="nav"
          aria-label="Mobile"
          radius={28}
          bezel={22}
          refraction={24}
          blur={14}
          saturation={1.3}
          tint="rgba(14,14,16,0.72)"
          className="stage-in absolute! inset-x-0 top-full mt-3 p-2"
        >
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setOpen(false)}
              aria-current={active === l.id ? "true" : undefined}
              className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[17px] ${
                active === l.id ? "bg-white/10 text-foreground" : "text-muted"
              }`}
            >
              {l.label}
              <span aria-hidden className="font-serif text-lg text-subtle italic">
                {String(links.indexOf(l) + 1).padStart(2, "0")}
              </span>
            </a>
          ))}
          <a
            href={site.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 flex items-center gap-2 rounded-2xl px-4 py-3.5 text-[15px] text-muted"
          >
            <GitHubIcon size={16} />
            GitHub
          </a>
        </LiquidGlass>
      )}
    </>
  );
}
