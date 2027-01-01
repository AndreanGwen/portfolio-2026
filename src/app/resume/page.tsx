import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import { SubHero } from "@/components/sections/SubHero";
import { PageCta } from "@/components/sections/PageCta";
import { profile } from "@/lib/portfolio-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Andrean Satriya Gwen (AndreanGwen) — Junior Full Stack Web Developer and Computer Science student at Binus University.",
  alternates: { canonical: "/resume/" },
  openGraph: {
    title: "Resume · AndreanGwen",
    description:
      "Two-page resume of Andrean Satriya Gwen — experience, education, and certifications.",
    url: "/resume/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AndreanGwen resume" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/resume/#webpage`,
      url: `${siteUrl}/resume/`,
      name: "Resume · AndreanGwen",
      description: "Resume of Andrean Satriya Gwen.",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Resume",
          item: `${siteUrl}/resume/`,
        },
      ],
    },
  ],
};

const facts = [
  { label: "Role", value: profile.role },
  { label: "Study", value: "Computer Science · Binus University (2025–present)" },
  { label: "Focus", value: "MERN stack · IoT · UI/UX · CMS" },
  { label: "Experience", value: "1.5+ years · 8+ projects · 20+ GitHub repositories" },
  { label: "Open to", value: "Web apps · mobile-related web work · IoT projects" },
  { label: "Contact", value: "LinkedIn or GitHub (no public email listed)" },
];

export default function ResumePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" data-anchor="flush">
        <main id="konten">
          <SubHero
            eyebrow="Resume · PDF · 2 pages"
            title={
              <>
                The short
                <br />
                <em className="serif-it tone-blue">version.</em>
              </>
            }
            lead="A two-page snapshot of my experience, education, and certifications. Read it below, or download the PDF for later."
            meta={["Updated 2026", "2 pages", "PDF"]}
          >
            <div className="resume-card">
              <div className="resume-card-head">
                <span className="resume-card-icon" aria-hidden="true">
                  <FileText size={18} />
                </span>
                <div>
                  <strong>Andrean Satriya Gwen</strong>
                  <span>Junior Full Stack Web Developer</span>
                </div>
                <span className="stage-chip">CV</span>
              </div>
              <dl className="resume-card-facts">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="resume-card-actions">
                <a className="btn-ivory glare" href="/_cv.pdf" download="_cv.pdf">
                  <span className="glare-sheen" aria-hidden="true" />
                  <span className="btn-ivory-chip" aria-hidden="true">
                    <Download size={15} />
                  </span>
                  <span>Download CV</span>
                </a>
                <a
                  className="btn-outline"
                  href="/_cv.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Open in new tab</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </SubHero>

          <section id="cv" className="section cv-section">
            <div className="container-x">
              <div className="section-head">
                <div className="section-head-copy" data-reveal="up">
                  <span className="label-mono">01 — CV viewer</span>
                  <h2 className="h-section">
                    Read it
                    <br />
                    <em className="serif-it tone-blue">right here.</em>
                  </h2>
                </div>
                <div className="section-head-side" data-reveal="up" style={{ "--rd": "90ms" } as CSSProperties}>
                  <p className="lead">
                    The PDF below is the same file linked in the download
                    button — two pages covering experience, education, and
                    certifications.
                  </p>
                  <span className="section-hint">
                    If the viewer does not load,{" "}
                    <a
                      className="inline-link"
                      href="/_cv.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      open the PDF in a new tab
                    </a>
                    .
                  </span>
                </div>
              </div>

              <div className="cv-shell" data-reveal="up">
                <div className="terminal-bar">
                  <span className="terminal-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="terminal-title">_cv.pdf</span>
                  <Link className="terminal-copy" href="/project">
                    <span>See projects</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
                <div className="cv-frame-wrap">
                  <iframe
                    className="cv-frame"
                    src="/_cv.pdf#toolbar=0&navpanes=0&view=Fit"
                    title="Resume of Andrean Satriya Gwen (PDF)"
                  />
                </div>
              </div>
            </div>
          </section>

          <PageCta
            eyebrow="Next step"
            title={
              <>
                Prefer to see it in action?
                <br />
                <em className="serif-it tone-mint">Browse the projects.</em>
              </>
            }
            lead="Seven case studies across full-stack web, mobile, IoT, and AI — with the stack, tasks, and links for each one."
            secondary={{ label: "See projects", href: "/project" }}
          />
        </main>
      </div>
    </>
  );
}
