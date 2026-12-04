"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useEffect, useRef, useState } from "react";

export interface NavLink {
  id: string;
  label: string;
}

interface Spring {
  x: number;
  w: number;
  vx: number;
  vw: number;
  shown: number;
  frame: number;
  last: number;
  placed: boolean;
}

const STIFFNESS = 260;
const DAMPING = 22;

/**
 * Links with a liquid lens underneath: it rests on the section you're reading,
 * glides to whatever you hover, and stretches with its speed before settling —
 * the label under it is refracted through the rim.
 */
export function NavLinks({ links, active }: { links: readonly NavLink[]; active: string | null }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const items = useRef(new Map<string, HTMLAnchorElement>());
  const lens = useRef<HTMLElement>(null);
  const spring = useRef<Spring>({ x: 0, w: 0, vx: 0, vw: 0, shown: 0, frame: 0, last: 0, placed: false });
  const target = hovered ?? active;

  useEffect(() => {
    const el = lens.current;
    const s = spring.current;
    if (!el) return;
    const item = target ? items.current.get(target) : undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tx = item ? item.offsetLeft : s.x;
    const tw = item ? item.offsetWidth : s.w;
    const tShown = item ? 1 : 0;

    // first appearance: pop in place instead of sliding from the left edge
    if (item && !s.placed) {
      s.x = tx;
      s.w = tw;
      s.placed = true;
    }

    const paint = () => {
      const speed = Math.abs(s.vx);
      const stretch = Math.min(speed / 2600, 0.22);
      const scale = 0.6 + 0.4 * s.shown;
      el.style.width = `${Math.round(s.w)}px`;
      el.style.opacity = String(s.shown);
      el.style.transform = `translateX(${s.x}px) scale(${scale * (1 + stretch * 0.4)}, ${scale * (1 - stretch)})`;
    };

    if (reduced) {
      s.x = tx;
      s.w = tw;
      s.shown = tShown;
      paint();
      return;
    }

    const tick = (t: number) => {
      const dt = Math.min(0.032, s.last ? (t - s.last) / 1000 : 1 / 60);
      s.last = t;
      const ax = STIFFNESS * (tx - s.x) - DAMPING * s.vx;
      const aw = STIFFNESS * (tw - s.w) - DAMPING * s.vw;
      s.vx += ax * dt;
      s.vw += aw * dt;
      s.x += s.vx * dt;
      s.w += s.vw * dt;
      s.shown += (tShown - s.shown) * Math.min(1, dt * 14);
      paint();
      const settled =
        Math.abs(tx - s.x) < 0.3 &&
        Math.abs(tw - s.w) < 0.3 &&
        Math.abs(s.vx) < 4 &&
        Math.abs(s.vw) < 4 &&
        Math.abs(tShown - s.shown) < 0.01;
      if (settled) {
        Object.assign(s, { x: tx, w: tw, vx: 0, vw: 0, shown: tShown, last: 0, frame: 0 });
        paint();
        return;
      }
      s.frame = requestAnimationFrame(tick);
    };
    cancelAnimationFrame(s.frame);
    s.last = 0;
    s.frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(s.frame);
  }, [target]);

  return (
    <div className="relative flex items-center" onPointerLeave={() => setHovered(null)}>
      {links.map((l) => (
        <a
          key={l.id}
          ref={(el) => {
            if (el) items.current.set(l.id, el);
            else items.current.delete(l.id);
          }}
          href={`#${l.id}`}
          aria-current={active === l.id ? "true" : undefined}
          onPointerEnter={() => setHovered(l.id)}
          onFocus={() => setHovered(l.id)}
          onBlur={() => setHovered(null)}
          className={`relative rounded-full px-3.5 py-2 text-sm whitespace-nowrap transition-colors duration-300 ${
            target === l.id ? "text-foreground" : "text-muted hover:text-foreground"
          }`}
        >
          {l.label}
        </a>
      ))}
      {/* after the links in DOM order, so the labels are part of what it refracts */}
      <LiquidGlass
        ref={lens}
        aria-hidden
        radius={999}
        bezel={14}
        refraction={14}
        blur={0}
        saturation={1}
        specular={1}
        shadow={false}
        tint="rgba(255,255,255,0.09)"
        className="pointer-events-none absolute! top-0 left-0 h-full"
        style={{ opacity: 0, transformOrigin: "center", willChange: "transform" }}
      />
    </div>
  );
}
