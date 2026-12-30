import type { CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import { ScrollVelocity } from "@/components/reactbits/ScrollVelocity";
import { GitHubButton } from "@/components/GitHubButton";

const marqueeItems = ["Open to work", "Web", "IoT", "UI/UX", "CMS"];

export function ClosingBand() {
  const row = (
    <>
      {marqueeItems.map((item) => (
        <span key={item} className="closing-marquee-item">
          {item}
          <i aria-hidden="true">✦</i>
        </span>
      ))}
    </>
  );

  return (
    <section className="closing" aria-label="AndreanGwen closing">
      <div className="closing-marquee" aria-hidden="true">
        <ScrollVelocity
          rows={[
            {
              content: row,
              baseVelocity: 24,
              className: "closing-marquee-row",
              copies: 4,
            },
          ]}
        />
      </div>

      <div className="container-x closing-inner">
        <div className="closing-wordmark" data-reveal="up">
          <img
            className="closing-mark"
            src="/brand/icon.png"
            alt=""
            width={128}
            height={128}
            loading="lazy"
            decoding="async"
          />
          <span>AndreanGwen</span>
        </div>
        <p className="closing-tag" data-reveal="up" style={{ "--rd": "80ms" } as CSSProperties}>
          Web apps. Smart devices.{" "}
          <em className="serif-it tone-mint">One craft.</em>
        </p>
        <div className="closing-actions" data-reveal="up" style={{ "--rd": "140ms" } as CSSProperties}>
          <GitHubButton variant="outline" label="View GitHub" />
          <a className="btn-text" href="#beranda">
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
