"use client";

/**
 * SpotlightCard — React Bits inspired, rebuilt for dark editorial sites.
 * A pointer-tracked radial spotlight + matching border highlight.
 * Updates CSS custom properties directly (no React re-renders).
 */
import * as React from "react";
import { cn } from "@/lib/utils";

type SpotlightCardProps = React.ComponentProps<"div"> & {
  /** Any CSS colour; tints the spotlight and border glow. */
  color?: string;
  /** 0 – 1, how bright the fill glow is. */
  intensity?: number;
};

export function SpotlightCard({
  color = "#7f99ff",
  intensity = 0.16,
  className,
  children,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...props
}: SpotlightCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (event.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--sx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--sy", `${event.clientY - rect.top}px`);
  };

  const enter = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event);
    if (event.pointerType === "touch") return;
    ref.current?.style.setProperty("--so", "1");
  };

  const leave = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    ref.current?.style.setProperty("--so", "0");
  };

  return (
    <div
      ref={ref}
      className={cn("spotlight", className)}
      style={
        {
          "--spot-color": color,
          "--spot-intensity": intensity,
          ...props.style,
        } as React.CSSProperties
      }
      onPointerMove={move}
      onPointerEnter={enter}
      onPointerLeave={leave}
      {...props}
    >
      {children}
    </div>
  );
}
