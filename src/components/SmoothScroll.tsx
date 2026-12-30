"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, initGsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, scrollToHash } from "@/lib/smooth";

/**
 * Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger, with
 * graceful fallbacks for reduced motion, the intro overlay and multi-page
 * navigation (landing "/" ↔ "/budget").
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);
  const firstRoute = React.useRef(true);

  /* one-time setup: Lenis, GSAP ticker, anchor click enhancement */
  React.useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    initGsap();

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let onIntroExit: (() => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.095,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        autoRaf: false,
      });
      lenisRef.current = lenis;
      setLenis(lenis);

      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis?.raf(time * 1000);
      tick = raf;
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      if (html.classList.contains("intro-on")) {
        lenis.stop();
        onIntroExit = () => lenis?.start();
        window.addEventListener("intro:exit", onIntroExit, { once: true });
      }
    }

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      scrollToHash(href);
    };

    document.addEventListener("click", onClick);

    const onFonts = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(onFonts).catch(() => {});

    return () => {
      document.removeEventListener("click", onClick);
      if (onIntroExit) window.removeEventListener("intro:exit", onIntroExit);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  /* route changes + deep links: land on the hash target or at the top */
  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFirst = firstRoute.current;
    firstRoute.current = false;
    const timers: number[] = [];

    const jumpToHashOrTop = (allowTop: boolean) => {
      ScrollTrigger.refresh();
      const lenis = lenisRef.current;
      const hash = window.location.hash;
      let target: HTMLElement | null = null;
      if (hash) {
        try {
          target = document.querySelector<HTMLElement>(hash);
        } catch {
          target = null;
        }
      }
      if (target) {
        if (lenis && !reduce) {
          // Compute the destination from the live scroll position so a native
          // hash jump during hydration can never desync Lenis's animatedScroll.
          const margin =
            Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
          const y = target.getBoundingClientRect().top + window.scrollY - margin;
          lenis.scrollTo(y, { immediate: true });
        } else {
          target.scrollIntoView({ block: "start" });
        }
      } else if (allowTop) {
        if (lenis && !reduce) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
    };

    if (!isFirst) {
      timers.push(window.setTimeout(() => jumpToHashOrTop(true), 60));
      // second pass once the new page's layout, fonts and pins have settled
      timers.push(
        window.setTimeout(() => {
          jumpToHashOrTop(true);
          ScrollTrigger.refresh();
        }, 520)
      );
    } else if (window.location.hash) {
      timers.push(window.setTimeout(() => jumpToHashOrTop(false), 140));
      document.fonts?.ready
        .then(() => {
          timers.push(window.setTimeout(() => jumpToHashOrTop(false), 60));
        })
        .catch(() => {});
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [pathname]);

  return null;
}
