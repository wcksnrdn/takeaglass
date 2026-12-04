"use client";

import { CHANNEL_MATRIX, displacementPasses } from "@takeaglass/core";
import { useSvgBackdropSupport } from "@takeaglass/react";
import { Fragment, useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";

/*
 * Turns a word into glass letterforms.
 *
 * The word is drawn to a canvas with the exact computed font. Blurring its
 * alpha gives a smooth height field — high inside strokes, falling off at the
 * edges — and the gradient of that field is the surface slope. From it we bake:
 *   - a displacement map (bend inwards at the edges, like the lens rim),
 *   - a specular map (rim light facing the top-left),
 *   - the glyphs themselves, used as a CSS mask.
 * An element over the word then refracts whatever is behind it through the
 * letters. The real text stays in the DOM (transparent) for selection and
 * assistive tech.
 */

interface Art {
  pad: number;
  width: number;
  height: number;
  mask: string;
  map: string;
  specular: string;
  refraction: number;
}

/** Bevel width and bend, relative to the font size. */
const BEVEL = 0.05;
const REFRACTION = 0.09;
const LIGHT = { x: -0.6, y: -0.8 };

function blur1D(src: Float32Array, dst: Float32Array, w: number, h: number, r: number, horizontal: boolean) {
  const len = horizontal ? w : h;
  const lines = horizontal ? h : w;
  const stride = horizontal ? 1 : w;
  const step = horizontal ? w : 1;
  const norm = 1 / (2 * r + 1);
  for (let l = 0; l < lines; l++) {
    const base = l * step;
    let sum = 0;
    for (let i = 0; i <= r && i < len; i++) sum += src[base + i * stride];
    for (let i = 0; i < len; i++) {
      dst[base + i * stride] = sum * norm;
      const add = i + r + 1;
      const remove = i - r;
      if (add < len) sum += src[base + add * stride];
      if (remove >= 0) sum -= src[base + remove * stride];
    }
  }
}

/** Three box-blur passes ≈ a Gaussian. */
function blur(src: Float32Array, w: number, h: number, r: number) {
  const a = src.slice();
  const b = new Float32Array(src.length);
  for (let i = 0; i < 3; i++) {
    blur1D(a, b, w, h, r, true);
    blur1D(b, a, w, h, r, false);
  }
  return a;
}

function toPng(data: ImageData) {
  const c = document.createElement("canvas");
  c.width = data.width;
  c.height = data.height;
  c.getContext("2d")!.putImageData(data, 0, 0);
  return c.toDataURL("image/png");
}

function render(word: HTMLElement, probe: HTMLElement, text: string): Art {
  const cs = getComputedStyle(word);
  const fontSize = parseFloat(cs.fontSize);
  const bevel = fontSize * BEVEL;
  const pad = Math.ceil(bevel * 2);
  const rect = word.getBoundingClientRect();
  const baseline = probe.getBoundingClientRect().bottom - rect.top;
  const width = Math.ceil(rect.width + pad * 2);
  const height = Math.ceil(rect.height + pad * 2);
  const s = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(width * s);
  const h = Math.round(height * s);

  // 1. the glyphs, exactly as the page draws them
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(s, s);
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;
  if ("letterSpacing" in ctx)
    (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing;
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff";
  ctx.fillText(text, pad, pad + baseline);
  const mask = canvas.toDataURL("image/png");

  // 2. height field and its slope
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const alpha = new Float32Array(w * h);
  for (let i = 0; i < alpha.length; i++) alpha[i] = pixels[i * 4 + 3] / 255;
  const field = blur(alpha, w, h, Math.max(1, Math.round(bevel * s * 0.6)));

  const gx = new Float32Array(w * h);
  const gy = new Float32Array(w * h);
  let max = 1e-6;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      gx[i] = (field[i + 1] - field[i - 1]) / 2;
      gy[i] = (field[i + w] - field[i - w]) / 2;
      if (alpha[i] > 0.02) max = Math.max(max, Math.hypot(gx[i], gy[i]));
    }
  }

  // 3. bake maps
  const map = new ImageData(w, h);
  const spec = new ImageData(w, h);
  new Uint32Array(map.data.buffer).fill(0xff808080);
  for (let i = 0; i < alpha.length; i++) {
    const a = alpha[i];
    if (a < 0.01) continue;
    const nx = gx[i] / max;
    const ny = gy[i] / max;
    // the slope points into the stroke: sample inward, like the rim of a lens
    map.data[i * 4] = Math.round(128 + Math.max(-1, Math.min(1, nx)) * 127);
    map.data[i * 4 + 1] = Math.round(128 + Math.max(-1, Math.min(1, ny)) * 127);

    const edge = Math.min(1, Math.hypot(nx, ny));
    const len = Math.hypot(gx[i], gy[i]) || 1;
    const facing = (-gx[i] / len) * LIGHT.x + (-gy[i] / len) * LIGHT.y; // outward normal · light
    const lit = Math.pow(Math.max(facing, 0), 1.4) + 0.45 * Math.pow(Math.max(-facing, 0), 1.4) + 0.12;
    // crisp outline on the anti-aliased edge plus a soft bevel glow
    const outline = a < 0.98 ? 0.55 : 0;
    const value = Math.min(1, (lit * Math.pow(edge, 0.8) * 0.9 + outline) * a);
    spec.data[i * 4] = 255;
    spec.data[i * 4 + 1] = 255;
    spec.data[i * 4 + 2] = 255;
    spec.data[i * 4 + 3] = Math.round(value * 255);
  }

  return { pad, width, height, mask, map: toPng(map), specular: toPng(spec), refraction: fontSize * REFRACTION };
}

export function GlassText({ children, className = "" }: { children: string; className?: string }) {
  const word = useRef<HTMLSpanElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [art, setArt] = useState<Art | null>(null);
  const supported = useSvgBackdropSupport();
  const filterId = `glass-text-${useId().replace(/[^\w-]/g, "")}`;

  useEffect(() => {
    const el = word.current;
    const baseline = probe.current;
    if (!el || !baseline) return;
    let frame = 0;
    let cancelled = false;
    const build = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.fonts.ready.then(() => {
          if (!cancelled) setArt(render(el, baseline, children));
        });
      });
    };
    const ro = new ResizeObserver(build);
    ro.observe(el);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [children]);

  const fallback = "blur(6px) saturate(1.8) brightness(1.2)";
  const glass: CSSProperties | undefined = art
    ? {
        left: -art.pad,
        top: -art.pad,
        width: art.width,
        height: art.height,
        maskImage: `url(${art.mask})`,
        WebkitMaskImage: `url(${art.mask})`,
        maskSize: "100% 100%",
        WebkitMaskSize: "100% 100%",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        backgroundImage: `url(${art.specular}), linear-gradient(rgba(255,255,255,${supported ? 0.05 : 0.14}), rgba(255,255,255,${supported ? 0.05 : 0.14}))`,
        backgroundSize: "100% 100%",
        ...(supported
          ? { backdropFilter: `url(#${filterId})` }
          : { backdropFilter: fallback, WebkitBackdropFilter: fallback }),
      }
    : undefined;

  return (
    <span ref={word} className={`relative inline-block ${className}`}>
      <span className={art ? "text-transparent" : undefined}>{children}</span>
      <span ref={probe} aria-hidden className="inline-block h-0 w-0 align-baseline" />
      {art && <span aria-hidden className="pointer-events-none absolute" style={glass} />}
      {art && supported && createPortal(<TextFilter id={filterId} art={art} />, document.body)}
    </span>
  );
}

function TextFilter({ id, art }: { id: string; art: Art }) {
  const passes = displacementPasses({ refraction: art.refraction, blur: 0, chromatic: 0.35 });
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}>
      <filter
        id={id}
        x="0"
        y="0"
        width={art.width}
        height={art.height}
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feImage
          href={art.map}
          x="0"
          y="0"
          width={art.width}
          height={art.height}
          preserveAspectRatio="none"
          result="map"
        />
        {passes.map(({ channel, scale }) => (
          <Fragment key={channel ?? "all"}>
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result={channel ? `d-${channel}` : "refracted"}
            />
            {channel && (
              <feColorMatrix
                in={`d-${channel}`}
                type="matrix"
                values={CHANNEL_MATRIX[channel]}
                result={`c-${channel}`}
              />
            )}
          </Fragment>
        ))}
        {passes.length > 1 && (
          <>
            <feBlend in="c-r" in2="c-g" mode="screen" result="rg" />
            <feBlend in="rg" in2="c-b" mode="screen" result="refracted" />
          </>
        )}
        {/* glass gathers light: a touch brighter and richer than its surroundings */}
        <feColorMatrix in="refracted" type="saturate" values="1.5" result="sat" />
        <feComponentTransfer in="sat">
          <feFuncR type="linear" slope="1.25" intercept="0.02" />
          <feFuncG type="linear" slope="1.25" intercept="0.02" />
          <feFuncB type="linear" slope="1.25" intercept="0.03" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}
