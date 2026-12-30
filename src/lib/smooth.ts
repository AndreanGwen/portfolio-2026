import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function getLenis() {
  return lenisInstance;
}

/**
 * Anchor scrolling. Vertical breathing room comes from `scroll-margin-top`
 * in CSS (84px for sections, 0 for the hero and the pinned story), which
 * Lenis honours as well—so no manual offset is needed here.
 */
export function scrollToHash(hash: string) {
  if (typeof window === "undefined") return;
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lenis = lenisInstance;

  if (lenis && !reduce) {
    lenis.scrollTo(target, {
      duration: 1.45,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  } else if (reduce) {
    target.scrollIntoView({ block: "start" });
  } else {
    target.scrollIntoView({ block: "start", behavior: "smooth" });
  }
  window.history.replaceState(null, "", hash);
}
