"use client";

import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { createDisplacementMap, createSpecularMap } from "./maps";

export interface GlassOptions {
  /** Corner radius in px. Use a large value (e.g. 999) for a pill. */
  radius?: number;
  /** Width of the curved rim in px. Only the rim bends light; the centre stays clear. */
  bezel?: number;
  /** Maximum displacement of the backdrop in px. Negative values invert the lens. */
  refraction?: number;
  /** Frost, in px (Gaussian blur of the backdrop). */
  blur?: number;
  /** Backdrop saturation multiplier. 1 = unchanged. */
  saturation?: number;
  /** 0 – 1, strength of the rim highlight. */
  specular?: number;
  /** 0 – 1, splits R/G/B refraction for a prism-like fringe. Costs extra GPU work. */
  chromatic?: number;
  /** Any CSS colour laid over the glass. */
  tint?: string;
  /** Light direction in degrees. 0 = top, 90 = right. */
  lightAngle?: number;
  /** Soft drop shadow under the glass. */
  shadow?: boolean;
  /** Pointer-following sheen, nice for interactive elements. */
  glow?: boolean;
}

type PolymorphicProps<T extends ElementType> = GlassOptions & {
  as?: T;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
} & Omit<ComponentPropsWithoutRef<T>, keyof GlassOptions | "as" | "children" | "className" | "style">;

export type LiquidGlassProps<T extends ElementType = "div"> = PolymorphicProps<T>;

export const glassDefaults = {
  radius: 28,
  bezel: 22,
  refraction: 36,
  blur: 1.5,
  saturation: 1.6,
  specular: 0.85,
  chromatic: 0,
  tint: "rgba(255, 255, 255, 0.06)",
  lightAngle: -45,
  shadow: true,
  glow: false,
} satisfies Required<GlassOptions>;

/* -------------------------------------------------------------------------- */
/*                               Browser support                              */
/* -------------------------------------------------------------------------- */

// Only Chromium can use an SVG filter as a `backdrop-filter`. Safari and
// Firefox parse it but render nothing, so we sniff the engine instead of
// relying on `CSS.supports` (which lies here).
function detectSvgBackdrop() {
  const nav = navigator as Navigator & {
    userAgentData?: { brands: { brand: string }[] };
  };
  if (nav.userAgentData?.brands.some((b) => b.brand === "Chromium")) return true;
  const ua = nav.userAgent;
  return /Chrome\/|Chromium\//.test(ua) && !/Firefox\/|FxiOS|CriOS|EdgiOS/.test(ua);
}

const noopSubscribe = () => () => {};

export function useSvgBackdropSupport() {
  return useSyncExternalStore(noopSubscribe, detectSvgBackdrop, () => false);
}

/* -------------------------------------------------------------------------- */
/*                                   Styles                                   */
/* -------------------------------------------------------------------------- */

const BASE_CSS = `
.lg{position:relative;-webkit-tap-highlight-color:transparent}
.lg-press{cursor:pointer;border:0;font:inherit;color:inherit;transition:transform .45s cubic-bezier(.3,1.7,.5,1),box-shadow .3s ease}
.lg-press:hover{transform:scale(1.035)}
.lg-press:active{transform:scale(.95);transition-duration:.15s}
.lg-press:focus-visible{outline:2px solid rgba(255,255,255,.85);outline-offset:3px}
.lg-press:disabled{cursor:not-allowed;opacity:.5;transform:none}
@media (prefers-reduced-motion:reduce){.lg-press{transition:none}.lg-press:hover,.lg-press:active{transform:none}}
`;

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */

function useElementSize(el: HTMLElement | null) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    if (!el) return;
    let frame = 0;
    // offsetWidth/Height ignore transforms, so hover/press scaling won't
    // trigger a regenerate.
    const measure = () => {
      const width = el.offsetWidth;
      const height = el.offsetHeight;
      setSize((s) => (s.width === width && s.height === height ? s : { width, height }));
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [el]);
  return size;
}

function useDevicePixelRatio() {
  return useSyncExternalStore(
    noopSubscribe,
    () => Math.min(2, window.devicePixelRatio || 1),
    () => 1,
  );
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as { current: T | null }).current = value;
}

export function LiquidGlass<T extends ElementType = "div">(props: LiquidGlassProps<T>) {
  const {
    as,
    radius = glassDefaults.radius,
    bezel = glassDefaults.bezel,
    refraction = glassDefaults.refraction,
    blur = glassDefaults.blur,
    saturation = glassDefaults.saturation,
    specular = glassDefaults.specular,
    chromatic = glassDefaults.chromatic,
    tint = glassDefaults.tint,
    lightAngle = glassDefaults.lightAngle,
    shadow = glassDefaults.shadow,
    glow = glassDefaults.glow,
    className,
    style,
    children,
    ref,
    ...rest
  } = props as LiquidGlassProps<"div">;

  const Comp: ElementType = as ?? "div";
  const filterId = "lg-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [node, setNode] = useState<HTMLElement | null>(null);
  const { width, height } = useElementSize(node);
  const supported = useSvgBackdropSupport();
  const dpr = useDevicePixelRatio();

  const setRefs = useCallback(
    (el: HTMLElement | null) => {
      setNode(el);
      assignRef(ref, el);
    },
    [ref],
  );

  const ready = width > 0 && height > 0;

  const displacement = useMemo(
    () => (ready && supported ? createDisplacementMap({ width, height, radius, bezel }) : null),
    [ready, supported, width, height, radius, bezel],
  );
  const specularMap = useMemo(
    () =>
      ready && specular > 0
        ? createSpecularMap({ width, height, radius, bezel, lightAngle, intensity: specular, scale: dpr })
        : null,
    [ready, width, height, radius, bezel, lightAngle, specular, dpr],
  );

  // Pointer-following sheen: written straight to CSS variables, no re-render.
  useEffect(() => {
    if (!node || !glow) return;
    const move = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--lg-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      node.style.setProperty("--lg-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      node.style.setProperty("--lg-glow", "0.22");
    };
    const leave = () => node.style.setProperty("--lg-glow", "0");
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, [node, glow]);

  const useSvg = supported && displacement !== null;
  // Without refraction we lean on frost to still read as glass.
  const fallbackFilter = `blur(${Math.max(blur, 10)}px) saturate(${saturation})`;

  const layers = [
    glow
      ? "radial-gradient(circle at var(--lg-x, 50%) var(--lg-y, 0%), rgba(255,255,255,var(--lg-glow, 0)), transparent 65%)"
      : null,
    specularMap ? `url(${specularMap})` : null,
    `linear-gradient(${tint}, ${tint})`,
  ].filter(Boolean) as string[];

  const glassStyle: CSSProperties = {
    borderRadius: radius,
    backgroundImage: layers.join(", "),
    backgroundSize: "100% 100%",
    backgroundRepeat: "no-repeat",
    boxShadow: [
      // hairline that keeps the edge readable before the maps are ready / on fallback
      "inset 0 0 0 1px rgba(255,255,255,0.08)",
      specularMap ? null : "inset 0 1px 0 rgba(255,255,255,0.35)",
      shadow ? "0 10px 40px -8px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.12)" : null,
    ]
      .filter(Boolean)
      .join(", "),
    ...(useSvg
      ? { backdropFilter: `url(#${filterId})` }
      : { backdropFilter: fallbackFilter, WebkitBackdropFilter: fallbackFilter }),
    ...style,
  };

  return (
    <>
      <style href="liquid-glass" precedence="default">
        {BASE_CSS}
      </style>
      <Comp ref={setRefs} className={className ? `lg ${className}` : "lg"} style={glassStyle} {...rest}>
        {children}
      </Comp>
      {useSvg &&
        createPortal(
          <GlassFilter
            id={filterId}
            width={width}
            height={height}
            map={displacement}
            refraction={refraction}
            blur={blur}
            saturation={saturation}
            chromatic={chromatic}
          />,
          document.body,
        )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 SVG filter                                 */
/* -------------------------------------------------------------------------- */

const CHANNEL = {
  r: "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  g: "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  b: "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0",
};

function GlassFilter({
  id,
  width,
  height,
  map,
  refraction,
  blur,
  saturation,
  chromatic,
}: {
  id: string;
  width: number;
  height: number;
  map: string;
  refraction: number;
  blur: number;
  saturation: number;
  chromatic: number;
}) {
  // The map encodes ±0.5 around neutral, so scale = 2× the max offset.
  const scale = refraction * 2;
  const source = blur > 0 ? "frosted" : "SourceGraphic";
  const spread = Math.max(0, Math.min(1, chromatic)) * 0.3;

  return (
    <svg
      aria-hidden
      width="0"
      height="0"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" }}
    >
      <filter
        id={id}
        x="0"
        y="0"
        width={width}
        height={height}
        filterUnits="userSpaceOnUse"
        primitiveUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        {blur > 0 && <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="frosted" />}
        <feImage
          href={map}
          x="0"
          y="0"
          width={width}
          height={height}
          preserveAspectRatio="none"
          result="map"
        />
        {spread > 0 ? (
          <>
            {(["r", "g", "b"] as const).map((c, i) => (
              <Fragment key={c}>
                <feDisplacementMap
                  in={source}
                  in2="map"
                  scale={scale * (1 + (i - 1) * spread)}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result={`d-${c}`}
                />
                <feColorMatrix in={`d-${c}`} type="matrix" values={CHANNEL[c]} result={`c-${c}`} />
              </Fragment>
            ))}
            <feBlend in="c-r" in2="c-g" mode="screen" result="rg" />
            <feBlend in="rg" in2="c-b" mode="screen" result="refracted" />
          </>
        ) : (
          <feDisplacementMap
            in={source}
            in2="map"
            scale={scale}
            xChannelSelector="R"
            yChannelSelector="G"
            result="refracted"
          />
        )}
        <feColorMatrix in="refracted" type="saturate" values={String(saturation)} />
      </filter>
    </svg>
  );
}
