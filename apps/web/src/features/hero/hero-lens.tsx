"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useEffect, useEffectEvent, useRef, useSyncExternalStore, type RefObject } from "react";

const STIFFNESS = 90;
const DAMPING = 14;
/** After this long without pointer input the lens starts drifting on its own. */
const IDLE_MS = 3500;

function subscribeResize(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

/** Lens diameter follows the viewport, within limits. */
function useLensSize() {
  return useSyncExternalStore(
    subscribeResize,
    () => Math.round(Math.min(440, Math.max(150, window.innerWidth * 0.3))),
    () => 360,
  );
}

interface HeroLensProps {
  /** Element the lens moves within (and tracks the pointer over). */
  area: RefObject<HTMLElement | null>;
  /** Element the lens rests on and drifts around when idle. */
  anchor: RefObject<HTMLElement | null>;
  /** Called every frame with the lens centre, relative to `area`. */
  onMove?: (x: number, y: number, size: number) => void;
}

/**
 * The hero's protagonist: a large lens that trails the cursor on a spring and
 * stretches along its direction of travel, like a drop of liquid.
 */
export function HeroLens({ area, anchor, onMove }: HeroLensProps) {
  const size = useLensSize();
  const lens = useRef<HTMLElement>(null);
  const report = useEffectEvent((x: number, y: number) => onMove?.(x, y, size));

  useEffect(() => {
    const el = lens.current;
    const box = area.current;
    if (!el || !box) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, last: 0, lastInput: 0, frame: 0, visible: true };

    const home = () => {
      const a = anchor.current?.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      if (!a) return { x: b.width * 0.62, y: b.height * 0.45 };
      return { x: a.left - b.left + a.width * 0.55, y: a.top - b.top + a.height * 0.5 };
    };
    const clamp = (x: number, y: number) => {
      const r = size / 2;
      return {
        x: Math.min(box.clientWidth - r * 0.4, Math.max(r * 0.4, x)),
        y: Math.min(box.clientHeight - r * 0.6, Math.max(r * 0.6, y)),
      };
    };

    const paint = () => {
      const speed = Math.hypot(s.vx, s.vy);
      const stretch = reduced ? 0 : Math.min(speed / 3200, 0.2);
      const angle = Math.atan2(s.vy, s.vx);
      const x = s.x - size / 2;
      const y = s.y - size / 2;
      // stretch along the direction of travel, squeeze across it
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}rad) scale(${1 + stretch}, ${1 - stretch * 0.7}) rotate(${-angle}rad)`;
      report(s.x, s.y);
    };

    // place on the anchor before the first frame, then fade in
    const start = clamp(home().x, home().y);
    Object.assign(s, { x: start.x, y: start.y, tx: start.x, ty: start.y });
    paint();
    el.style.opacity = "1";
    if (reduced) return;

    const tick = (t: number) => {
      const dt = Math.min(0.033, s.last ? (t - s.last) / 1000 : 1 / 60);
      s.last = t;
      if (performance.now() - s.lastInput > IDLE_MS) {
        // slow Lissajous drift around the anchor
        const h = home();
        const k = t / 1000;
        const target = clamp(h.x + Math.sin(k * 0.45) * size * 0.55, h.y + Math.sin(k * 0.31 + 1) * size * 0.28);
        s.tx = target.x;
        s.ty = target.y;
      }
      s.vx += (STIFFNESS * (s.tx - s.x) - DAMPING * s.vx) * dt;
      s.vy += (STIFFNESS * (s.ty - s.y) - DAMPING * s.vy) * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      paint();
      s.frame = s.visible ? requestAnimationFrame(tick) : 0;
    };

    const aim = (clientX: number, clientY: number) => {
      const b = box.getBoundingClientRect();
      const target = clamp(clientX - b.left, clientY - b.top);
      s.tx = target.x;
      s.ty = target.y;
      s.lastInput = performance.now();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const b = box.getBoundingClientRect();
      if (e.clientY < b.top || e.clientY > b.bottom) return;
      aim(e.clientX, e.clientY);
    };
    // on touch screens a tap sends the lens there
    const tap = (e: PointerEvent) => {
      if (e.pointerType === "touch") aim(e.clientX, e.clientY);
    };

    // pause the loop while the hero is off screen
    const io = new IntersectionObserver(([entry]) => {
      s.visible = entry.isIntersecting;
      if (s.visible && !s.frame) {
        s.last = 0;
        s.frame = requestAnimationFrame(tick);
      }
    });
    io.observe(box);
    window.addEventListener("pointermove", move, { passive: true });
    box.addEventListener("pointerdown", tap);
    s.lastInput = -IDLE_MS; // start drifting until the user moves
    s.frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(s.frame);
      io.disconnect();
      window.removeEventListener("pointermove", move);
      box.removeEventListener("pointerdown", tap);
    };
  }, [area, anchor, size]);

  const bezel = Math.round(size * 0.17);
  return (
    <LiquidGlass
      ref={lens}
      aria-hidden
      radius={999}
      bezel={bezel}
      refraction={Math.round(size * 0.16)}
      blur={0}
      chromatic={0.18}
      saturation={1.15}
      specular={1}
      tint="rgba(255,255,255,0.025)"
      className="pointer-events-none absolute! top-0 left-0"
      style={{ width: size, height: size, opacity: 0, transition: "opacity .7s ease", willChange: "transform" }}
    />
  );
}
