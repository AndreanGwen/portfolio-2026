"use client";

/**
 * TiltedCard — React Bits inspired pointer tilt for the hero iPhone.
 * Two springs chase the pointer; children keep their own 3D transform.
 */
import * as React from "react";
import { motion, useSpring, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type TiltedCardProps = {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  /** Max rotation in degrees on each axis. */
  max?: number;
};

export function TiltedCard({
  children,
  className,
  innerClassName,
  max = 6,
}: TiltedCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 140, damping: 18, mass: 0.6 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 18, mass: 0.6 });

  const onMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      ref={ref}
      className={cn("tilt", className)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className={cn("tilt-inner", innerClassName)}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
