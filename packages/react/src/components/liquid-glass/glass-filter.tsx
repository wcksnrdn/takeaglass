import { CHANNEL_MATRIX, displacementPasses } from "@takeaglass/core";
import { Fragment } from "react";

export interface GlassFilterProps {
  id: string;
  width: number;
  height: number;
  /** Displacement map data URL. */
  map: string;
  refraction: number;
  blur: number;
  saturation: number;
  chromatic: number;
}

const HIDDEN = { position: "absolute", width: 0, height: 0, overflow: "hidden", pointerEvents: "none" } as const;

/**
 * frost → displace (once, or per colour channel) → saturate.
 * Must not be `display: none`, or Chromium ignores the filter.
 */
export function GlassFilter({ id, width, height, map, refraction, blur, saturation, chromatic }: GlassFilterProps) {
  const source = blur > 0 ? "frosted" : "SourceGraphic";
  const passes = displacementPasses({ refraction, blur, chromatic });

  return (
    <svg aria-hidden width="0" height="0" style={HIDDEN}>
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
        <feImage href={map} x="0" y="0" width={width} height={height} preserveAspectRatio="none" result="map" />
        {passes.map(({ channel, scale }) =>
          channel ? (
            <Fragment key={channel}>
              <feDisplacementMap
                in={source}
                in2="map"
                scale={scale}
                xChannelSelector="R"
                yChannelSelector="G"
                result={`d-${channel}`}
              />
              <feColorMatrix
                in={`d-${channel}`}
                type="matrix"
                values={CHANNEL_MATRIX[channel]}
                result={`c-${channel}`}
              />
            </Fragment>
          ) : (
            <feDisplacementMap
              key="all"
              in={source}
              in2="map"
              scale={scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
          ),
        )}
        {passes.length > 1 && (
          <>
            <feBlend in="c-r" in2="c-g" mode="screen" result="rg" />
            <feBlend in="rg" in2="c-b" mode="screen" result="refracted" />
          </>
        )}
        <feColorMatrix in="refracted" type="saturate" values={String(saturation)} />
      </filter>
    </svg>
  );
}
