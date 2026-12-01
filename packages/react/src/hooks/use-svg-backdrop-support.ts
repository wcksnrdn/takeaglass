import { supportsSvgBackdropFilter } from "@takeaglass/core";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () => supportsSvgBackdropFilter();
const getServerSnapshot = () => false;

/**
 * `true` when the browser can refract the backdrop (Chromium). Always `false`
 * on the server and during hydration, so markup never mismatches.
 */
export function useSvgBackdropSupport() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
