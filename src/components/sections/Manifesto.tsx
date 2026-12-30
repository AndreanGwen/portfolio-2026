import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { CountUp } from "@/components/reactbits/CountUp";

const stats = [
  {
    value: 1.5,
    decimals: 1,
    suffix: "+",
    label: "Years of experience",
    note: "MERN stack & IoT projects",
  },
  {
    value: 8,
    decimals: 0,
    suffix: "+",
    label: "Projects completed",
    note: "Web apps, CMS, IoT and AI",
  },
  {
    value: 20,
    decimals: 0,
    suffix: "+",
    label: "GitHub repositories",
    note: "Public code on github.com/AndreanGwen",
  },
];

const principles = [
  "Fast & responsive",
  "Hardware–software integration",
  "User-centered",
];

export function Manifesto() {
  return (
    <section id="about" className="section manifesto">
      <div className="container-x">
        <div className="manifesto-top" data-reveal="up">
          <span className="label-mono">01 — About</span>
          <span className="manifesto-top-meta">
            Andrean Satriya Gwen · Binus University
          </span>
        </div>

        <ScrollReveal
          className="manifesto-statement"
          baseOpacity={0.55}
          end="bottom 62%"
          stagger={0.3}
          segments={[
            {
              text: "I turn complex ideas into efficient, user-centered software — modern web applications and smart connected systems that are ",
            },
            {
              text: "functional, scalable, and useful",
              className: "about-hl tone-mint",
            },
            { text: " to the people who use them." },
          ]}
        />

        <div className="manifesto-grid">
          <div className="manifesto-stats">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-row"
                data-reveal="up"
              >
                <span className="stat-num">
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                    duration={1700}
                  />
                </span>
                <span className="stat-copy">
                  <strong>{stat.label}</strong>
                  <span>{stat.note}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="manifesto-side" data-reveal="right">
            <div className="seal" aria-hidden="true">
              <svg className="seal-svg" viewBox="0 0 200 200">
                <defs>
                  <path
                    id="seal-ring"
                    d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0"
                  />
                </defs>
                <text>
                  <textPath href="#seal-ring" startOffset="0%">
                    FULL STACK · IOT · UI/UX · CMS · BINUS · FULL STACK · IOT ·
                  </textPath>
                </text>
              </svg>
              <span className="seal-core">
                <img
                  src="/brand/icon.png"
                  alt=""
                  width={52}
                  height={52}
                  loading="lazy"
                  decoding="async"
                />
              </span>
            </div>

            <div className="manifesto-side-copy">
              <p>
                Computer Science student at Binus University, focused on the
                MERN stack and hardware-software integration.
              </p>
              <Link className="btn-text" href="/about">
                More about me <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <ul className="manifesto-pills" data-reveal="up">
          {principles.map((principle) => (
            <li key={principle}>
              <Check size={14} aria-hidden="true" /> {principle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
