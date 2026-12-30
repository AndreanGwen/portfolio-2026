"use client";

import type { CSSProperties } from "react";

import { useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Compass } from "lucide-react";
import { gsap, initGsap, ScrollTrigger } from "@/lib/gsap";
import { featuredProjects, projects } from "@/lib/portfolio-data";

const accents = ["#7f99ff", "#69e8c7", "#ff987c", "#b9a4ff"];

function formatUrl(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

export function SelectedWork() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    initGsap();
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      wrap.classList.add("work-horizontal");
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) {
              barRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        wrap.classList.remove("work-horizontal");
        gsap.set(track, { clearProps: "transform" });
      };
    });

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="work"
      data-anchor="flush"
      className="work-pin"
      ref={wrapRef}
    >
      <div className="work-track" ref={trackRef}>
        <div className="work-opener">
          <span className="label-mono">04 — Selected work</span>
          <h2 className="h-section">
            Built to be
            <br />
            <em className="serif-it tone-blue">used.</em>
          </h2>
          <p className="lead">
            A collection of recent projects that demonstrate my skills in web
            development and IoT engineering — built with a focus on performance,
            usability, and real-world impact.
          </p>

          <div className="work-opener-dial" aria-hidden="true">
            <svg viewBox="0 0 240 240" fill="none">
              <circle cx="120" cy="120" r="112" stroke="rgba(244,241,234,0.12)" />
              <circle cx="120" cy="120" r="82" stroke="rgba(244,241,234,0.12)" strokeDasharray="3 7" />
              <circle cx="120" cy="120" r="52" stroke="rgba(127,153,255,0.45)" />
              <circle cx="120" cy="8" r="4" fill="#69e8c7" />
              <circle cx="120" cy="232" r="3" fill="#ff987c" />
            </svg>
            <div>
              <strong>{String(projects.length).padStart(2, "0")}</strong>
              <span>projects</span>
            </div>
          </div>

          <div className="work-hint">
            <span>{String(featuredProjects.length).padStart(2, "0")} featured · {String(projects.length).padStart(2, "0")} total</span>
            <span className="work-hint-scroll">
              <ArrowRight size={15} aria-hidden="true" /> Scroll to pan
            </span>
          </div>
        </div>

        {featuredProjects.map((project, index) => (
          <article
            key={project.slug}
            className={`work-chapter ${index % 2 === 1 ? "is-flipped" : ""}`}
            style={{ "--accent": accents[index % accents.length] } as CSSProperties}
          >
            <span className="work-ghost" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="work-chapter-copy">
              <div className="work-chapter-meta">
                <span className="label-mono no-rule">
                  {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
                </span>
                <span className="work-chip">{project.year}</span>
                <span className="work-chip">{project.type}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <ul className="work-tags" aria-label="Technologies">
                {project.specifications.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
              <a
                className="work-link"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{/github\.com/.test(project.url) ? "View repository" : "Visit project"}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="work-chapter-visual">
              <div className="work-frame">
                <div className="work-frame-bar">
                  <span className="bento-window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <em>{formatUrl(project.url)}</em>
                </div>
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  width={1200}
                  height={750}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="work-hud" aria-hidden="true">
        <span className="label-mono no-rule">
          <Compass size={13} /> Selected work
        </span>
        <span className="work-hud-bar">
          <i ref={barRef} />
        </span>
      </div>
    </section>
  );
}
