"use client";

import * as React from "react";

/**
 * Tracks which section id is currently closest to the top third of the
 * viewport. Used by the header nav, dock and scroll progress.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = React.useState<string>("");

  React.useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const visible = new Map<string, number>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) visible.set(id, entry.intersectionRatio);
          else visible.delete(id);
        }
        // pick the section closest to the top of the viewport among visible
        let best = "";
        let bestTop = Infinity;
        for (const id of visible.keys()) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = Math.abs(el.getBoundingClientRect().top - 96);
          if (visible.get(id)! > 0.02 && top < bestTop) {
            bestTop = top;
            best = id;
          }
        }
        if (best) setActive(best);
      },
      {
        rootMargin: "-12% 0px -55% 0px",
        threshold: [0, 0.02, 0.15, 0.4, 0.75, 1],
      }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);

  return active;
}
