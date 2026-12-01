"use client";

import { glassDefaults, type GlassOptions } from "@takeaglass/core";
import {
  useCallback,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ElementType,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { useDevicePixelRatio } from "../../hooks/use-device-pixel-ratio";
import { useElementSize } from "../../hooks/use-element-size";
import { useGlassMaps } from "../../hooks/use-glass-maps";
import { usePointerGlow } from "../../hooks/use-pointer-glow";
import { useSvgBackdropSupport } from "../../hooks/use-svg-backdrop-support";
import { assignRef } from "../../utils/assign-ref";
import { toCssId } from "../../utils/sanitize-id";
import { GlassFilter } from "./glass-filter";
import { BASE_CSS, glassStyle } from "./styles";

type OwnProps<T extends ElementType> = GlassOptions & {
  /** Element or component to render. Defaults to `div`. */
  as?: T;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLElement>;
};

export type LiquidGlassProps<T extends ElementType = "div"> = OwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof OwnProps<T>>;

/**
 * Turns any element into refracting glass.
 *
 * On Chromium the backdrop is bent through an SVG displacement filter; other
 * browsers get a frosted fallback. The specular rim works everywhere.
 */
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
  const filterId = toCssId("lg", useId());
  const [node, setNode] = useState<HTMLElement | null>(null);
  const { width, height } = useElementSize(node);
  const supported = useSvgBackdropSupport();
  const dpr = useDevicePixelRatio();
  const maps = useGlassMaps({ width, height, radius, bezel, lightAngle, specular, refract: supported, dpr });
  usePointerGlow(node, glow);

  const setRefs = useCallback(
    (el: HTMLElement | null) => {
      setNode(el);
      assignRef(ref, el);
    },
    [ref],
  );

  const refracting = supported && maps.displacement !== null;

  return (
    <>
      <style href="take-a-glass" precedence="default">
        {BASE_CSS}
      </style>
      <Comp
        ref={setRefs}
        className={className ? `lg ${className}` : "lg"}
        style={{
          ...glassStyle({
            radius,
            tint,
            blur,
            saturation,
            shadow,
            glow,
            specularMap: maps.specular,
            filterUrl: refracting ? `url(#${filterId})` : null,
          }),
          ...style,
        }}
        {...rest}
      >
        {children}
      </Comp>
      {refracting &&
        createPortal(
          <GlassFilter
            id={filterId}
            width={width}
            height={height}
            map={maps.displacement!}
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
