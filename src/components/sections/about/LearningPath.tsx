"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, BookOpen } from "lucide-react";
import { learningPath } from "@/lib/portfolio-data";

export function LearningPath() {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const elements = stepsRef.current.filter(
      (element): element is HTMLElement => Boolean(element)
    );
    if (!elements.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );

    elements.forEach((element) => io.observe(element));
    return () => io.disconnect();
  }, []);

  const total = learningPath.length;
  const progress = ((active + 1) / total) * 100;

  return (
    <section id="journey" className="section journey">
      <div className="container-x journey-grid">
        <aside className="journey-aside">
          <span className="label-mono">03 — Learning path</span>
          <h2 className="h-section">
            From vocational
            <br />
            to <em className="serif-it tone-blue">university.</em>
          </h2>
          <p className="lead">
            My educational journey through every stage of learning — the
            experiences, achievements, and knowledge gained along the way.
          </p>

          <div className="journey-dial" aria-hidden="true">
            <svg viewBox="0 0 120 120" fill="none">
              <circle
                cx="60"
                cy="60"
                r="52"
                stroke="rgba(244,241,234,0.12)"
                strokeWidth="5"
              />
              <circle
                className="journey-dial-progress"
                cx="60"
                cy="60"
                r="52"
                stroke="#7f99ff"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray="100"
                strokeDashoffset={100 - progress}
                transform="rotate(-90 60 60)"
              />
            </svg>
            <span>
              {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <a className="btn-outline journey-cta" href="/education">
            <span>Certificates &amp; activities</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </aside>

        <ol className="journey-steps">
          {learningPath.map((step, index) => {
            const isActive = index === active;
            return (
              <li
                key={step.id}
                ref={(element) => {
                  stepsRef.current[index] = element;
                }}
                data-index={index}
                className={`journey-step ${isActive ? "is-active" : ""}`}
                data-reveal="up"
              >
                <div className="journey-step-head">
                  <span className="journey-step-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="journey-step-line" aria-hidden="true" />
                  <span className="journey-period">{step.period}</span>
                </div>

                <h3>{step.title}</h3>
                <p className="journey-desc">{step.description}</p>

                <div className="journey-card">
                  <div>
                    <h4>
                      <BookOpen size={14} aria-hidden="true" /> Learn
                    </h4>
                    <ul>
                      {step.learn.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true">+</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>
                      <Award size={14} aria-hidden="true" /> Achievements
                    </h4>
                    <ul>
                      {step.achievements.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true">+</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  className="work-link"
                  href={step.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{step.short}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
