import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { Threads } from "@/components/reactbits/Threads";
import { GitHubButton } from "@/components/GitHubButton";
import { CommandCopy } from "@/components/CommandCopy";
import { socials, terminalCommands } from "@/lib/portfolio-data";

const tags = ["MERN", "IoT", "UI/UX", "CMS", "Next.js", "TypeScript"];

export function ContactCta() {
  return (
    <section id="contact" className="section cta">
      <div className="cta-bg" aria-hidden="true">
        <span className="cta-glow" />
        <Threads
          className="cta-threads"
          lines={46}
          speed={0.7}
          opacity={0.42}
          spread={0.6}
        />
        <div className="dotgrid cta-dots" />
      </div>

      <div className="container-x cta-inner">
        <span className="label-mono" data-reveal="up">
          07 — Contact
        </span>
        <h2 className="h-section cta-title" data-reveal="up" style={{ "--rd": "60ms" } as CSSProperties}>
          Have a project
          <br />
          in <em className="serif-it tone-blue">mind?</em>
        </h2>
        <p className="lead cta-lead" data-reveal="up" style={{ "--rd": "120ms" } as CSSProperties}>
          I&apos;m open to web applications, mobile-related web work, and IoT
          projects. Reach out on LinkedIn or GitHub — or ask the assistant
          first if you have a quick question.
        </p>

        <div className="cta-actions" data-reveal="up" style={{ "--rd": "160ms" } as CSSProperties}>
          <GitHubButton variant="ivory" label="View GitHub" />
          <a
            className="btn-outline"
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Connect on LinkedIn</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="terminal" data-reveal="up" style={{ "--rd": "200ms" } as CSSProperties}>
          <div className="terminal-bar">
            <span className="terminal-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal-title">~/portfolio-2026</span>
            <CommandCopy text={terminalCommands.join("\n")} />
          </div>
          <div className="terminal-body">
            <p>
              <span className="t-prompt">$</span> git clone
              https://github.com/AndreanGwen/portfolio-2026.git
            </p>
            <p>
              <span className="t-prompt">$</span> cd portfolio-2026 &amp;&amp; npm
              install
            </p>
            <p>
              <span className="t-prompt">$</span> npm run dev{" "}
              <span className="t-com"># → http://localhost:3000</span>
            </p>
          </div>
        </div>

        <ul className="cta-tags" data-reveal="up" style={{ "--rd": "240ms" } as CSSProperties}>
          {tags.map((tag) => (
            <li key={tag} className="pill">
              {tag}
            </li>
          ))}
        </ul>

        <div className="cta-socials">
          <a href={socials.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href={socials.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
