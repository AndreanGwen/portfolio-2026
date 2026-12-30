"use client";

/**
 * ScrollVelocity — React Bits inspired marquee, tuned for dark editorial sites.
 * Base drift + scroll-velocity boost, direction flips with scroll direction.
 * Uses Motion's velocity hooks; pauses off-screen; static under reduced motion.
 */
import * as React from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { cn } from "@/lib/utils";

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

type RowProps = {
  children: React.ReactNode;
  baseVelocity: number;
  damping?: number;
  stiffness?: number;
  className?: string;
  copies?: number;
  visibleRef: React.RefObject<boolean>;
};

function VelocityRow({
  children,
  baseVelocity,
  damping = 46,
  stiffness = 320,
  className,
  copies = 4,
  visibleRef,
}: RowProps) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping,
    stiffness,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1800], [0, 3.2], {
    clamp: false,
  });

  const copyRef = React.useRef<HTMLSpanElement>(null);
  const widthRef = React.useRef(0);
  const direction = React.useRef(1);

  React.useEffect(() => {
    const el = copyRef.current;
    if (!el) return;
    const measure = () => {
      widthRef.current = el.getBoundingClientRect().width;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, []);

  const x = useTransform(baseX, (v) => {
    const w = widthRef.current;
    if (!w) return "0px";
    return `${wrap(-w, 0, v)}px`;
  });

  useAnimationFrame((_, delta) => {
    if (reduce || !visibleRef.current) return;
    const w = widthRef.current;
    if (!w) return;
    const dt = Math.min(delta, 48) / 1000;
    const factor = velocityFactor.get();
    if (factor < -0.05) direction.current = -1;
    else if (factor > 0.05) direction.current = 1;
    const boost = 1 + Math.abs(factor) * 1.15;
    baseX.set(baseX.get() + direction.current * baseVelocity * boost * dt);
  });

  return (
    <div className={cn("velocity-row", className)} aria-hidden="true">
      <motion.div className="velocity-track" style={{ x }}>
        {Array.from({ length: copies }, (_, i) => (
          <span
            key={i}
            ref={i === 0 ? copyRef : undefined}
            className="velocity-copy"
          >
            {children}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

type ScrollVelocityProps = {
  rows: Array<{
    content: React.ReactNode;
    baseVelocity: number;
    className?: string;
    copies?: number;
  }>;
  className?: string;
};

export function ScrollVelocity({ rows, className }: ScrollVelocityProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const visibleRef = React.useRef(true);

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapRef} className={cn("velocity", className)}>
      {rows.map((row, i) => (
        <VelocityRow
          key={i}
          baseVelocity={row.baseVelocity}
          className={row.className}
          copies={row.copies}
          visibleRef={visibleRef}
        >
          {row.content}
        </VelocityRow>
      ))}
    </div>
  );
}
