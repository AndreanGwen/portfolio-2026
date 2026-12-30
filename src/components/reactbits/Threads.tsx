"use client";

/**
 * Threads — React Bits inspired, rebuilt on a light 2D canvas for dark editorial sites.
 * A slow sheet of brand-coloured threads: blue → violet → coral.
 * Pauses off-screen, caps DPR, renders a still frame for reduced motion.
 */
import * as React from "react";
import { cn } from "@/lib/utils";

type ThreadsProps = {
  className?: string;
  /** Number of threads in the sheet. */
  lines?: number;
  /** Animation speed multiplier. */
  speed?: number;
  /** 0 – 1 overall opacity. */
  opacity?: number;
  /** CSS colour stops drawn left → right. */
  colors?: string[];
  /** Vertical space of the sheet relative to canvas height (0 – 1). */
  spread?: number;
  /** Draw a single static frame (reduced motion). */
  still?: boolean;
};

const DEFAULT_COLORS = ["#4d6cff", "#7f99ff", "#b9a4ff", "#ff987c", "#f3c867"];

export function Threads({
  className,
  lines = 64,
  speed = 1,
  opacity = 0.6,
  colors = DEFAULT_COLORS,
  spread = 0.62,
  still = false,
}: ThreadsProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce =
      still ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let gradient: CanvasGradient | null = null;
    let raf = 0;
    let visible = true;
    let last = 0;
    let running = false;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gradient = ctx.createLinearGradient(0, 0, width, 0);
      colors.forEach((color, i) => {
        gradient?.addColorStop(i / (colors.length - 1), color);
      });
    };

    const draw = (elapsed: number) => {
      if (!gradient || !width || !height) return;
      const t = elapsed * 0.001 * speed;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "lighter";

      const segments = 30;
      for (let i = 0; i < lines; i++) {
        const f = lines === 1 ? 0.5 : i / (lines - 1);
        const envelope = Math.pow(Math.sin(Math.PI * f), 0.65);
        const hero = i % 11 === 0;
        ctx.globalAlpha = opacity * (0.16 + 0.72 * envelope) * (hero ? 1.35 : 1);
        ctx.lineWidth = hero ? 1.25 : 0.75;
        ctx.strokeStyle = gradient;
        const p = new Path2D();
        for (let s = 0; s <= segments; s++) {
          const nx = s / segments;
          const arch = Math.sin(Math.PI * nx);
          const center =
            height *
            (0.5 + 0.05 * Math.sin(nx * 2.3 + t * 0.14) + 0.07 * (f - 0.5) * Math.sin(t * 0.11));
          const band = height * spread * arch * (0.82 + 0.18 * Math.sin(nx * 3.1 + t * 0.21));
          const w1 = Math.sin(nx * 4.3 + t * 0.42 + f * 2.4);
          const w2 = Math.sin(nx * 2.0 - t * 0.31 + f * 4.6 + 1.2);
          const w3 = Math.sin(nx * 8.2 + t * 0.24 - f * 3.4);
          const y =
            center +
            (f - 0.5) * band +
            height * 0.045 * w1 * (0.3 + 0.7 * f) +
            height * 0.036 * w2 * (0.3 + 0.7 * (1 - f)) +
            height * 0.008 * w3;
          const x = nx * width;
          if (s === 0) p.moveTo(x, y);
          else p.lineTo(x, y);
        }
        ctx.stroke(p);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now: number) => {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      if (now - last < 32) return; // ~30fps ceiling
      last = now;
      draw(now - startTime);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    resize();
    if (reduce) draw(6.5);
    else start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(6.5);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduce) start();
    });
    io.observe(canvas);

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible && !reduce) start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [lines, speed, opacity, colors, spread, still]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("rb-threads", className)}
      aria-hidden="true"
    />
  );
}
