import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { SubHero } from "@/components/sections/SubHero";
import { Ticker } from "@/components/sections/Ticker";
import { CredentialGallery } from "@/components/sections/education/CredentialGallery";
import { PageCta } from "@/components/sections/PageCta";
import { credentialTypes, education } from "@/lib/portfolio-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Certificates, courses, competitions, and activities — AndreanGwen's academic journey, professional certifications, and learning achievements.",
  alternates: { canonical: "/education/" },
  openGraph: {
    title: "Education · AndreanGwen",
    description:
      "Certificates, courses, competitions, and activities behind AndreanGwen's continuous learning.",
    url: "/education/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Education and certificates" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/education/#webpage`,
      url: `${siteUrl}/education/`,
      name: "Education · AndreanGwen",
      description:
        "Certificates, courses, competitions, and activities — AndreanGwen's academic journey and achievements.",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Education",
          item: `${siteUrl}/education/`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Education and credentials",
      itemListElement: education.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: `${item.name} (${item.year}, ${item.type})`,
      })),
    },
  ],
};

const counts = credentialTypes.map((type) => ({
  type,
  count: education.filter((item) => item.type === type).length,
}));

export default function EducationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" data-anchor="flush">
        <main id="konten">
          <SubHero
            eyebrow="Education · Continuous learning"
            title={
              <>
                Always
                <br />
                <em className="serif-it tone-violet">learning.</em>
              </>
            }
            lead="A collection of my academic journey, professional certifications, and learning achievements — reflecting continuous growth, technical expertise, and commitment to lifelong learning."
            meta={["8 credentials", "2024 — 2026", "Binus University"]}
          >
            <div className="edu-console">
              <div className="edu-console-head">
                <span className="label-mono no-rule">
                  <span className="live-dot" /> Credential index
                </span>
                <span className="stage-chip">
                  {String(education.length).padStart(2, "0")} entries
                </span>
              </div>
              <div className="edu-console-total">
                <strong>{String(education.length).padStart(2, "0")}</strong>
                <span>certificates, courses, competitions &amp; activities</span>
              </div>
              <ul className="edu-console-bars">
                {counts.map(({ type, count }) => (
                  <li key={type}>
                    <span>{type}</span>
                    <span className="edu-bar" aria-hidden="true">
                      <i
                        style={{
                          transform: `scaleX(${count / education.length})`,
                        }}
                      />
                    </span>
                    <em>{String(count).padStart(2, "0")}</em>
                  </li>
                ))}
              </ul>
              <p className="edu-console-note">
                Counts computed from the credential list below.
              </p>
            </div>
          </SubHero>

          <Ticker compact />

          <section id="credentials" className="section credentials-section">
            <div className="container-x">
              <div className="section-head">
                <div className="section-head-copy" data-reveal="up">
                  <span className="label-mono">01 — Credentials</span>
                  <h2 className="h-section">
                    Certificates &amp;
                    <br />
                    <em className="serif-it tone-violet">activities.</em>
                  </h2>
                </div>
                <div className="section-head-side" data-reveal="up" style={{ "--rd": "90ms" } as CSSProperties}>
                  <p className="lead">
                    From a BNSP competency certificate to UI/UX competitions and
                    volunteer work — filter by type to browse the collection.
                  </p>
                  <span className="section-hint">
                    Interactive · filter by type
                  </span>
                </div>
              </div>

              <CredentialGallery />
            </div>
          </section>

          <PageCta
            eyebrow="Next step"
            title={
              <>
                Curious how I applied it?
                <br />
                <em className="serif-it tone-mint">See the work.</em>
              </>
            }
            lead="The projects show where the learning lands — full-stack apps, IoT prototypes, and AI-assisted tools."
            secondary={{ label: "Browse projects", href: "/project" }}
          />
        </main>
      </div>
    </>
  );
}
