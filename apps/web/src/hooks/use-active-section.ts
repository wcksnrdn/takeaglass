import { useEffect, useState } from "react";

/**
 * Id of the section currently in the middle of the viewport, or `null` when
 * none of `ids` is (e.g. while the hero is on screen).
 */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // the last section in document order wins when two overlap the band
        setActive([...ids].reverse().find((id) => visible.has(id)) ?? null);
      },
      // a thin band across the middle of the viewport
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}
