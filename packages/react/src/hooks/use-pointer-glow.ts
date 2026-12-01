import { useEffect } from "react";

const GLOW_STRENGTH = "0.22";

/**
 * Tracks the pointer over `node` and writes its position to CSS variables
 * (`--lg-x`, `--lg-y`, `--lg-glow`) without re-rendering.
 */
export function usePointerGlow(node: HTMLElement | null, enabled: boolean) {
  useEffect(() => {
    if (!node || !enabled) return;
    const move = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      node.style.setProperty("--lg-x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
      node.style.setProperty("--lg-y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
      node.style.setProperty("--lg-glow", GLOW_STRENGTH);
    };
    const leave = () => node.style.setProperty("--lg-glow", "0");
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", leave);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", leave);
    };
  }, [node, enabled]);
}
