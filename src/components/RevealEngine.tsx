"use client";

/**
 * Global scroll-reveal engine.
 * Watches every [data-reveal] element and adds .is-in once it enters the
 * viewport. Works for SSR markup and for content mounted later (tabs, demos).
 */
import * as React from "react";

export function RevealEngine() {
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const elements = () =>
      Array.from(
        document.querySelectorAll<HTMLElement>(
          "[data-reveal]:not([data-revealed])"
        )
      );

    const reveal = (el: Element) => {
      const node = el as HTMLElement;
      node.classList.add("is-in");
      // React may rewrite className on re-render; data-revealed is ours and
      // keeps the element visible even if `is-in` gets dropped.
      node.dataset.revealed = "true";
    };

    if (reduce) {
      elements().forEach(reveal);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -7% 0px", threshold: 0.08 }
    );

    const observe = () => {
      elements().forEach((el) => io.observe(el));
    };

    observe();

    let timer = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(observe, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
