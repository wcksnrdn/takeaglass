/** Size and outline of a piece of glass, in CSS pixels. */
export interface GlassShape {
  width: number;
  height: number;
  /** Corner radius. Clamped to half the shortest side, so a large value gives a pill. */
  radius: number;
  /** Width of the curved rim. The centre of the glass stays flat. */
  bezel: number;
}

export interface SpecularOptions extends GlassShape {
  /** Direction the light comes from, in degrees. 0 = top, 90 = right. */
  lightAngle: number;
  /** 0 – 1, how strong the rim highlight is. */
  intensity: number;
  /** Pixel density of the generated image (use devicePixelRatio for crisp rims). */
  scale?: number;
}

/** A raw RGBA image, compatible with `ImageData`. */
export interface PixelBuffer {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

/** Visual options shared by every framework binding. */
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
