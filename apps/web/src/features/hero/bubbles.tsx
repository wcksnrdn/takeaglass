"use client";

import { LiquidGlass } from "@takeaglass/react";
import { useState, type CSSProperties } from "react";

/*
 * Carbonation: a few glass bubbles rising through the light — it is called
 * "take a glass". Each one is a real refracting lens. Click to pop; a new one
 * rises from the bottom.
 *
 * The rise lives on a wrapper (transform only) and the sway + fade on the
 * glass itself: animating opacity on a wrapper would make it a backdrop root
 * and the bubble would stop refracting the page.
 */

const bubbles = [
  { x: 6, size: 22, duration: 19, delay: -2, sway: 18, mobile: true },
  { x: 14, size: 46, duration: 26, delay: -15, sway: -26, mobile: false },
  { x: 27, size: 16, duration: 16, delay: -9, sway: 14, mobile: true },
  { x: 41, size: 30, duration: 22, delay: -4, sway: -18, mobile: false },
  { x: 53, size: 58, duration: 31, delay: -20, sway: 30, mobile: true },
  { x: 66, size: 20, duration: 18, delay: -12, sway: -12, mobile: false },
  { x: 78, size: 38, duration: 24, delay: -7, sway: 22, mobile: true },
  { x: 88, size: 14, duration: 15, delay: -1, sway: -10, mobile: false },
  { x: 95, size: 28, duration: 21, delay: -17, sway: 16, mobile: false },
];

function Bubble({ x, size, duration, delay, sway, mobile }: (typeof bubbles)[number]) {
  const [generation, setGeneration] = useState(0);
  const [popping, setPopping] = useState(false);

  const pop = () => {
    if (popping) return;
    setPopping(true);
    setTimeout(() => {
      setPopping(false);
      setGeneration((g) => g + 1);
    }, 320);
  };

  return (
    <div
      key={generation}
      className={`bubble-rise absolute bottom-0 ${mobile ? "" : "max-sm:hidden"}`}
      style={
        {
          left: `${x}%`,
          "--duration": `${duration}s`,
          // a fresh bubble starts at the bottom; the initial set is spread over the height
          "--delay": generation === 0 ? `${delay}s` : "0s",
        } as CSSProperties
      }
    >
      <LiquidGlass
        as="button"
        type="button"
        tabIndex={-1}
        aria-label="Pop bubble"
        onClick={pop}
        radius={999}
        bezel={Math.max(5, Math.round(size * 0.32))}
        refraction={Math.round(size * 0.3)}
        blur={0}
        chromatic={0.25}
        saturation={1.3}
        specular={1}
        shadow={false}
        tint="rgba(255,255,255,0.02)"
        className={`${popping ? "bubble-pop" : "bubble-sway"} block cursor-pointer border-0 p-0`}
        style={{ width: size, height: size, "--sway": `${sway}px` } as CSSProperties}
      />
    </div>
  );
}

export function Bubbles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {bubbles.map((b) => (
        <div key={b.x} className="pointer-events-auto">
          <Bubble {...b} />
        </div>
      ))}
    </div>
  );
}
