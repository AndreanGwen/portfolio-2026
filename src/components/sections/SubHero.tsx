import type { CSSProperties } from "react";
import type { ReactNode } from "react";

type SubHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  meta?: string[];
  children: ReactNode;
};

export function SubHero({ eyebrow, title, lead, meta, children }: SubHeroProps) {
  return (
    <section className="subhero" data-anchor="flush">
      <div className="subhero-bg" aria-hidden="true">
        <span className="subhero-glow subhero-glow--a" />
        <span className="subhero-glow subhero-glow--b" />
        <div className="dotgrid subhero-dots" />
      </div>
      <div className="container-x subhero-inner">
        <div className="subhero-copy">
          <span className="hero-badge intro-gate" style={{ "--d": "0.05s" } as CSSProperties}>
            <span className="live-dot" /> {eyebrow}
          </span>
          <h1 className="display-1 subhero-title intro-gate" style={{ "--d": "0.14s" } as CSSProperties}>
            {title}
          </h1>
          <p className="lead subhero-lead intro-gate" style={{ "--d": "0.3s" } as CSSProperties}>
            {lead}
          </p>
          {meta && meta.length > 0 && (
            <ul className="hero-meta intro-gate" style={{ "--d": "0.38s" } as CSSProperties}>
              {meta.map((item) => (
                <li key={item}>
                  <span className="hero-meta-dot" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="subhero-visual intro-gate" style={{ "--d": "0.2s" } as CSSProperties}>
          {children}
        </div>
      </div>
    </section>
  );
}
