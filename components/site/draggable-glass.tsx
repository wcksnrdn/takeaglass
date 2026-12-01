"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { LiquidGlass, type GlassOptions } from "@/components/liquid-glass";

interface DraggableGlassProps extends GlassOptions {
  width: number;
  height: number;
  /** Starting position of the centre, as a fraction of the parent (0 – 1). */
  start: { x: number; y: number };
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

/**
 * Drag a piece of glass around its parent. Movement squashes and stretches
 * it along the direction of travel, then it springs back — the "liquid" bit.
 */
export function DraggableGlass({
  width,
  height,
  start,
  children,
  className,
  style,
  label = "Draggable glass lens",
  ...glass
}: DraggableGlassProps) {
  const ref = useRef<HTMLElement>(null);
  const state = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    lift: 1,
    dragging: false,
    pointer: { x: 0, y: 0 },
    origin: { x: 0, y: 0 },
    frame: 0,
    last: 0,
  });

  useEffect(() => {
    const el = ref.current;
    const s = state.current;
    if (!el) return;
    const parent = el.offsetParent as HTMLElement | null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = () => {
      const speedX = Math.min(Math.abs(s.vx) / 900, 0.2);
      const speedY = Math.min(Math.abs(s.vy) / 900, 0.2);
      const sx = reduced ? 1 : 1 + speedX - speedY * 0.6;
      const sy = reduced ? 1 : 1 + speedY - speedX * 0.6;
      el.style.transform = `translate(-50%, -50%) translate3d(${s.x}px, ${s.y}px, 0) scale(${sx * s.lift}, ${sy * s.lift})`;
    };

    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - (s.last || t)) / 1000) || 1 / 60;
      s.last = t;
      const targetLift = s.dragging ? 1.06 : 1;
      s.lift += (targetLift - s.lift) * Math.min(1, dt * 14);
      if (!s.dragging) {
        const decay = Math.exp(-dt * 9);
        s.vx *= decay;
        s.vy *= decay;
      }
      render();
      const settled =
        !s.dragging && Math.abs(s.vx) < 2 && Math.abs(s.vy) < 2 && Math.abs(s.lift - 1) < 0.001;
      if (settled) {
        s.vx = s.vy = 0;
        s.lift = 1;
        s.last = 0;
        s.frame = 0;
        render();
        return;
      }
      s.frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!s.frame) s.frame = requestAnimationFrame(tick);
    };

    const clamp = () => {
      if (!parent) return;
      const pw = parent.clientWidth;
      const ph = parent.clientHeight;
      const cx = start.x * pw;
      const cy = start.y * ph;
      const hw = el.offsetWidth / 2;
      const hh = el.offsetHeight / 2;
      s.x = Math.max(hw - cx, Math.min(pw - hw - cx, s.x));
      s.y = Math.max(hh - cy, Math.min(ph - hh - cy, s.y));
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      el.setPointerCapture(e.pointerId);
      s.dragging = true;
      s.pointer = { x: e.clientX, y: e.clientY };
      s.origin = { x: s.x, y: s.y };
      s.last = 0;
      el.style.cursor = "grabbing";
      wake();
    };
    let lastMove = 0;
    const move = (e: PointerEvent) => {
      if (!s.dragging) return;
      const now = performance.now();
      const prevX = s.x;
      const prevY = s.y;
      s.x = s.origin.x + e.clientX - s.pointer.x;
      s.y = s.origin.y + e.clientY - s.pointer.y;
      clamp();
      const dt = Math.max(1, now - lastMove) / 1000;
      lastMove = now;
      // smoothed velocity in px/s
      s.vx = s.vx * 0.6 + ((s.x - prevX) / dt) * 0.4;
      s.vy = s.vy * 0.6 + ((s.y - prevY) / dt) * 0.4;
      wake();
    };
    const up = () => {
      s.dragging = false;
      el.style.cursor = "grab";
      wake();
    };
    const key = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 40 : 12;
      const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
      if (!d) return;
      e.preventDefault();
      s.x += d[0];
      s.y += d[1];
      s.vx = d[0] * 30;
      s.vy = d[1] * 30;
      clamp();
      wake();
    };
    const resize = () => {
      clamp();
      render();
    };

    // stay inside the parent when the size changes from the outside
    clamp();
    render();

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("keydown", key);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(s.frame);
      s.frame = 0;
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("keydown", key);
      window.removeEventListener("resize", resize);
    };
  }, [start.x, start.y, width, height]);

  return (
    <LiquidGlass
      ref={ref}
      role="group"
      tabIndex={0}
      aria-roledescription="draggable"
      aria-label={`${label}. Use arrow keys to move.`}
      className={className}
      style={{
        position: "absolute",
        left: `${start.x * 100}%`,
        top: `${start.y * 100}%`,
        width,
        height,
        transform: "translate(-50%, -50%)",
        cursor: "grab",
        touchAction: "none",
        userSelect: "none",
        ...style,
      }}
      {...glass}
    >
      {children}
    </LiquidGlass>
  );
}
