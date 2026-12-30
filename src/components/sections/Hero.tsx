import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Threads } from "@/components/reactbits/Threads";
import { InteractiveDotGrid } from "@/components/reactbits/InteractiveDotGrid";
import { TiltedCard } from "@/components/reactbits/TiltedCard";

export function Hero() {
  return (
    <section id="beranda" data-anchor="flush" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <Threads
          className="hero-threads"
          lines={58}
          speed={0.85}
          opacity={0.5}
          spread={0.68}
        />
        <InteractiveDotGrid className="hero-dots" />
        <span className="hero-glow hero-glow--a" />
        <span className="hero-glow hero-glow--b" />
        <span className="hero-vignette" />
      </div>

      <div className="container-x hero-inner">
        <div className="hero-copy">
          <span
            className="hero-badge intro-gate"
            style={{ "--d": "0.05s" } as CSSProperties}
          >
            <span className="live-dot" /> Open to web &amp; IoT projects
          </span>

          <h1
            className="display-1 hero-title intro-gate"
            style={{ "--d": "0.14s" } as CSSProperties}
          >
            <span className="hero-line">
              <span>Web apps,</span>
            </span>
            <span className="hero-line">
              <span>smart devices,</span>
            </span>
            <span className="hero-line hero-line--accent">
              <span>
                <em className="serif-it tone-blue">one craft.</em>
                <svg
                  className="hero-scribble"
                  viewBox="0 0 240 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 10 C 56 2, 132 2, 236 8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    pathLength="1"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p
            className="lead hero-lead intro-gate"
            style={{ "--d": "0.34s" } as CSSProperties}
          >
            I&apos;m <strong>Andrean Satriya Gwen</strong> — a Junior Full Stack
            Web Developer and Computer Science student at Binus University,
            building MERN-stack products and IoT systems that connect screens to
            the physical world.
          </p>

          <div
            className="hero-actions intro-gate"
            style={{ "--d": "0.44s" } as CSSProperties}
          >
            <a className="btn-ivory glare" href="#work">
              <span className="glare-sheen" aria-hidden="true" />
              <span className="btn-ivory-chip" aria-hidden="true">
                <ArrowDown size={15} />
              </span>
              <span>See selected work</span>
            </a>
            <Link className="btn-outline" href="/resume">
              <span>Check resume</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <ul
            className="hero-meta intro-gate"
            style={{ "--d": "0.54s" } as CSSProperties}
          >
            <li>
              <span className="hero-meta-dot" aria-hidden="true" /> MERN stack
            </li>
            <li>
              <span className="hero-meta-dot" aria-hidden="true" /> ESP32 &amp;
              IoT
            </li>
            <li>
              <span className="hero-meta-dot" aria-hidden="true" /> Binus
              University
            </li>
          </ul>
        </div>

        <div
          className="hero-visual intro-gate"
          style={{ "--d": "0.2s" } as CSSProperties}
        >
          <div className="hero-orbit hero-orbit--a" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--b" aria-hidden="true" />

          <TiltedCard
            className="hero-tilt"
            innerClassName="hero-tilt-inner"
            max={5}
          >
            <figure className="hero-card">
              <div className="hero-card-top">
                <span className="label-mono no-rule">Portrait · 2026</span>
                <span className="hero-card-badge">CS @ Binus</span>
              </div>
              <div className="hero-photo">
                <img
                  src="/images/profile.webp"
                  alt="Portrait of Andrean Satriya Gwen"
                  width={760}
                  height={760}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <figcaption className="hero-card-foot">
                <strong>Andrean Satriya Gwen</strong>
                <span>Junior Full Stack Web Developer</span>
              </figcaption>
            </figure>
          </TiltedCard>

          <div className="hero-float hero-float--tl" aria-hidden="true">
            <span className="hero-float-label">Focus</span>
            <span className="hero-float-value">MERN + IoT</span>
          </div>

          <div className="hero-float hero-float--r" aria-hidden="true">
            <span className="hero-float-ring">
              <i />
            </span>
            <div>
              <span className="hero-float-label">Experience</span>
              <span className="hero-float-value">1.5+ years</span>
            </div>
          </div>

          <div className="hero-float hero-float--bl" aria-hidden="true">
            <span className="live-dot" />
            <div>
              <span className="hero-float-label">Shipped</span>
              <span className="hero-float-value">8+ projects</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-foot container-x">
        <span className="label-mono no-rule">Scroll to explore</span>
        <span className="scroll-cue" aria-hidden="true">
          <i />
        </span>
        <span className="label-mono no-rule">Web + hardware · 2026</span>
      </div>
    </section>
  );
}
