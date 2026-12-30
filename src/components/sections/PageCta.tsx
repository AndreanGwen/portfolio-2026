import type { CSSProperties } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Threads } from "@/components/reactbits/Threads";
import { GitHubButton } from "@/components/GitHubButton";
import { socials } from "@/lib/portfolio-data";

type PageCtaProps = {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  secondary?: { label: string; href: string };
};

export function PageCta({ eyebrow, title, lead, secondary }: PageCtaProps) {
  return (
    <section className="page-cta">
      <div className="page-cta-bg" aria-hidden="true">
        <span className="cta-glow" />
        <Threads
          className="cta-threads"
          lines={40}
          speed={0.65}
          opacity={0.38}
          spread={0.6}
        />
      </div>
      <div className="container-x page-cta-inner">
        <span className="label-mono" data-reveal="up">
          {eyebrow}
        </span>
        <h2 className="h-section page-cta-title" data-reveal="up" style={{ "--rd": "60ms" } as CSSProperties}>
          {title}
        </h2>
        <p className="lead page-cta-lead" data-reveal="up" style={{ "--rd": "120ms" } as CSSProperties}>
          {lead}
        </p>
        <div className="cta-actions" data-reveal="up" style={{ "--rd": "160ms" } as CSSProperties}>
          <GitHubButton variant="ivory" label="View GitHub" />
          {secondary ? (
            secondary.href.startsWith("/") ? (
              <Link className="btn-outline" href={secondary.href}>
                <span>{secondary.label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            ) : (
              <a
                className="btn-outline"
                href={secondary.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{secondary.label}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )
          ) : (
            <a
              className="btn-outline"
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Connect on LinkedIn</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
