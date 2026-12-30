"use client";

/**
 * ScrollReveal — adapted from React Bits' ScrollReveal for dark editorial sites.
 * Words illuminate one by one, scrubbed by scroll with GSAP ScrollTrigger.
 * Server-renders fully legible text; enhances on the client only.
 */
import * as React from "react";
import { gsap, ScrollTrigger, initGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

export type RevealSegment = {
  text: string;
  className?: string;
};

type ScrollRevealProps = {
  segments: RevealSegment[];
  className?: string;
  /** Starting opacity of unrevealed words. */
  baseOpacity?: number;
  /** ScrollTrigger end position. */
  end?: string;
  stagger?: number;
};

export function ScrollReveal({
  segments,
  className,
  baseOpacity = 0.55,
  end = "bottom 60%",
  stagger = 0.32,
}: ScrollRevealProps) {
  const ref = React.useRef<HTMLHeadingElement>(null);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    initGsap();
    const words = gsap.utils.toArray<HTMLElement>("[data-word]", el);
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: baseOpacity, yPercent: 18, filter: "blur(6px)" });
      const tween = gsap.to(words, {
        opacity: 1,
        yPercent: 0,
        filter: "blur(0px)",
        ease: "none",
        duration: 1,
        stagger,
        scrollTrigger: {
          trigger: el,
          start: "top 84%",
          end,
          scrub: 0.55,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, el);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => ctx.revert();
  }, [baseOpacity, end, stagger]);

  return (
    <h2 ref={ref} className={cn("rb-scroll-reveal", className)}>
      {segments.map((segment, s) => (
        <span key={s} className={segment.className}>
          {segment.text.split(/(\s+)/).map((chunk, i) =>
            chunk.trim() === "" ? (
              chunk
            ) : (
              <React.Fragment key={i}>
                <span data-word className="rb-word">
                  {chunk}
                </span>{" "}
              </React.Fragment>
            )
          )}
        </span>
      ))}
    </h2>
  );
}
