import { useSyncExternalStore } from "react";

const MAX_DPR = 2;

function subscribe(onChange: () => void) {
  // Fires when the window moves to a screen with a different density or the page is zoomed.
  const query = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Device pixel ratio, capped at 2 (sharper maps aren't visibly better and cost 2.25× more). */
export function useDevicePixelRatio() {
  return useSyncExternalStore(
    subscribe,
    () => Math.min(MAX_DPR, window.devicePixelRatio || 1),
    () => 1,
  );
}
