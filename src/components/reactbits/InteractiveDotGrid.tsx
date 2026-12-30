"use client";

/**
 * InteractiveDotGrid — React Bits' DotGrid idea, done with two CSS layers.
 * A static dot field with a brighter layer masked to the pointer.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

export function InteractiveDotGrid({ className }: { className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let px = 0;
    let py = 0;
    let inside = false;

    const paint = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${px - rect.left}px`);
      el.style.setProperty("--my", `${py - rect.top}px`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const nowInside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (nowInside !== inside) {
        inside = nowInside;
        el.classList.toggle("is-lit", inside);
      }
      if (!inside) return;
      px = event.clientX;
      py = event.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={cn("dotgrid-wrap", className)} aria-hidden="true">
      <div className="dotgrid" />
      <div className="dotgrid dotgrid--interactive" />
    </div>
  );
}
