"use client";

/**
 * Brand intro — a cinematic title card, not a loading screen.
 *
 * Only plays when the inline boot script added `intro-on` to <html>
 * (first visit in a tab, no hash, no reduced-motion preference) AND the
 * visitor is on the home page. Click or any key skips.
 *
 * Hero entrance elements carry the `intro-gate` class: they are paused by
 * CSS while `intro-on` is present and start as the curtain opens.
 * Styling: assets/styles/intro.css. Boot script: references/stack-setup.md.
 */
import * as React from "react";
import { siteConfig } from "@/lib/site-config";

const EXIT_AT = 1920;
const EXIT_DURATION = 780;
const EXIT_FAST = 440;

export function Intro() {
  const ref = React.useRef<HTMLDivElement>(null);
  const [gone, setGone] = React.useState(false);
  const doneRef = React.useRef(false);
  const { intro, name, logoIcon } = siteConfig;

  React.useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on")) return;
    // The intro is a home-only overlay; bail out if React mounted it elsewhere.

    let exitTimer = 0;
    let endTimer = 0;

    const end = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      setGone(true);
      window.dispatchEvent(new CustomEvent("intro:complete"));
    };

    const exit = (fast = false) => {
      if (doneRef.current) return;
      const overlay = ref.current;
      if (!overlay) return end();
      window.clearTimeout(exitTimer);
      window.clearTimeout(endTimer);
      const duration = fast ? EXIT_FAST : EXIT_DURATION;
      // hero entrance animations are paused by `intro-on`; removing the
      // class lets them start as the intro dissolves.
      html.classList.remove("intro-on");
      overlay.classList.add("intro-exit");
      if (fast) overlay.classList.add("intro-fast");
      overlay.style.pointerEvents = "none";
      window.dispatchEvent(new CustomEvent("intro:exit"));
      endTimer = window.setTimeout(end, duration + 40);
    };

    const onKey = (event: KeyboardEvent) => {
      if (["Escape", "Enter", " ", "Spacebar"].includes(event.key)) {
        event.preventDefault();
        exit(true);
      }
    };
    const onPointer = () => exit(true);

    // The CSS timeline starts at first paint; align the exit with it so slow
    // hydration never stretches the intro beyond its intended length.
    const wait = Math.max(650, EXIT_AT - performance.now());
    exitTimer = window.setTimeout(() => exit(false), wait);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer, { passive: true });

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  if (gone) return null;

  return (
    <div ref={ref} className="intro" aria-hidden="true">
      <div className="intro-bg" />
      <div className="intro-grid" />
      <div className="intro-glow intro-glow--a" />
      <div className="intro-glow intro-glow--b" />

      <div className="intro-center">
        <div className="intro-coin">
          <span className="intro-coin-orbit" />
          <svg className="intro-ring" viewBox="0 0 240 240" fill="none">
            <circle
              className="intro-ring-track"
              cx="120"
              cy="120"
              r="112"
              stroke="rgba(244,241,234,0.12)"
              strokeWidth="1"
            />
            <circle
              className="intro-ring-draw"
              cx="120"
              cy="120"
              r="112"
              stroke="#69e8c7"
              strokeWidth="1.4"
              strokeLinecap="round"
              pathLength="100"
            />
            <circle
              className="intro-ring-tick"
              cx="120"
              cy="8"
              r="3.2"
              fill="#f4f1ea"
            />
          </svg>
          <div className="intro-disc">
            <img src={logoIcon} alt="" width={96} height={96} fetchPriority="high" />
          </div>
        </div>

        <div className="intro-word" aria-label={name}>
          {name.split("").map((letter, i) => (
            <span className="intro-letter" key={i}>
              <span style={{ "--i": i } as React.CSSProperties}>{letter}</span>
            </span>
          ))}
        </div>

        <p className="intro-tag">
          {intro.tagline.split("·").map((part, i, all) => (
            <React.Fragment key={i}>
              {part.trim()}
              {i < all.length - 1 && <span>·</span>}
            </React.Fragment>
          ))}
        </p>

      </div>

      <div className="intro-foot">
        <span className="intro-foot-side">{intro.metaLeft}</span>
        <div className="intro-mid">
          <div className="intro-words">
            {intro.words.map((word, i) => (
              <span key={word} style={{ "--i": i } as React.CSSProperties}>
                {word}
              </span>
            ))}
          </div>
          <span className="intro-progress">
            <i />
          </span>
        </div>
        <span className="intro-foot-side intro-foot-right">{intro.metaRight}</span>
      </div>

      <span className="intro-skip">{intro.skipLabel}</span>
    </div>
  );
}
