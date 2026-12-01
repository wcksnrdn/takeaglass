import type { WallpaperVariant } from "@/components/ui/wallpaper";

/** Everything the playground lets you tune. */
export interface GlassParams {
  width: number;
  height: number;
  radius: number;
  bezel: number;
  refraction: number;
  blur: number;
  saturation: number;
  specular: number;
  chromatic: number;
  tint: number;
  lightAngle: number;
}

export const presets = {
  lens: {
    width: 240,
    height: 240,
    radius: 120,
    bezel: 64,
    refraction: 72,
    blur: 0,
    saturation: 1.4,
    specular: 1,
    chromatic: 0.35,
    tint: 0.02,
    lightAngle: -45,
  },
  card: {
    width: 340,
    height: 220,
    radius: 40,
    bezel: 34,
    refraction: 48,
    blur: 1.5,
    saturation: 1.6,
    specular: 0.85,
    chromatic: 0.15,
    tint: 0.06,
    lightAngle: -45,
  },
  pill: {
    width: 300,
    height: 84,
    radius: 999,
    bezel: 26,
    refraction: 34,
    blur: 1,
    saturation: 1.6,
    specular: 0.9,
    chromatic: 0,
    tint: 0.06,
    lightAngle: -45,
  },
  frost: {
    width: 320,
    height: 220,
    radius: 32,
    bezel: 24,
    refraction: 26,
    blur: 10,
    saturation: 1.8,
    specular: 0.7,
    chromatic: 0,
    tint: 0.12,
    lightAngle: -30,
  },
} satisfies Record<string, GlassParams>;

export type PresetKey = keyof typeof presets;

export interface ControlSpec {
  key: keyof GlassParams;
  label: string;
  min: number;
  max: number;
  step: number;
  unit?: string;
}

export const controls: ControlSpec[] = [
  { key: "width", label: "Width", min: 80, max: 460, step: 1, unit: "px" },
  { key: "height", label: "Height", min: 60, max: 320, step: 1, unit: "px" },
  { key: "radius", label: "Radius", min: 0, max: 230, step: 1, unit: "px" },
  { key: "bezel", label: "Bezel", min: 4, max: 120, step: 1, unit: "px" },
  { key: "refraction", label: "Refraction", min: -80, max: 120, step: 1, unit: "px" },
  { key: "blur", label: "Frost", min: 0, max: 20, step: 0.5, unit: "px" },
  { key: "saturation", label: "Saturation", min: 0, max: 3, step: 0.05 },
  { key: "specular", label: "Specular", min: 0, max: 1, step: 0.01 },
  { key: "chromatic", label: "Chromatic", min: 0, max: 1, step: 0.01 },
  { key: "tint", label: "Tint", min: 0, max: 0.6, step: 0.01 },
  { key: "lightAngle", label: "Light angle", min: -180, max: 180, step: 1, unit: "°" },
];

export const wallpapers: { value: WallpaperVariant; label: string }[] = [
  { value: "stripes", label: "Stripes" },
  { value: "type", label: "Type" },
  { value: "paper", label: "Paper" },
  { value: "sunset", label: "Sunset" },
  { value: "aurora", label: "Aurora" },
];
