// Components
export { LiquidGlass, type LiquidGlassProps } from "./components/liquid-glass";
export { GlassButton, type GlassButtonProps } from "./components/glass-button";
export { GlassCard, type GlassCardProps } from "./components/glass-card";
export { GlassSwitch, type GlassSwitchProps } from "./components/glass-switch";
export { GlassSegmented, type GlassSegmentedProps, type SegmentedOption } from "./components/glass-segmented";

// Hooks
export { useSvgBackdropSupport } from "./hooks/use-svg-backdrop-support";
export { useElementSize, type ElementSize } from "./hooks/use-element-size";

// Re-exported from core so most apps need a single import
export { glassDefaults, type GlassOptions } from "@takeaglass/core";
