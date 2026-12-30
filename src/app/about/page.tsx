import type { Metadata } from "next";
import { SubHero } from "@/components/sections/SubHero";
import { Ticker } from "@/components/sections/Ticker";
import { ToolkitStage } from "@/components/sections/ToolkitStage";
import { LearningPath } from "@/components/sections/about/LearningPath";
import { PageCta } from "@/components/sections/PageCta";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { profile } from "@/lib/portfolio-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Andrean Satriya Gwen (AndreanGwen) — Junior Full Stack Web Developer, Computer Science student at Binus University, focused on the MERN stack and IoT.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About · AndreanGwen",
    description:
      "Junior Full Stack Web Developer and Computer Science student at Binus University — MERN stack and IoT.",
    url: "/about/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "About AndreanGwen" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/about/#webpage`,
      url: `${siteUrl}/about/`,
      name: "About · AndreanGwen",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: {
        "@type": "Person",
        name: profile.fullName,
        alternateName: profile.name,
        jobTitle: profile.role,
        alumniOf: { "@type": "CollegeOrUniversity", name: "Binus University" },
        knowsAbout: [
          "Web Development",
          "MERN Stack",
          "Internet of Things",
          "UI/UX Design",
          "CMS Development",
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "About",
          item: `${siteUrl}/about/`,
        },
      ],
    },
  ],
};

const facts = [
  { label: "Role", value: "Junior Full Stack Web Developer" },
  { label: "Study", value: "Computer Science · Binus University (2025–present)" },
  { label: "Focus", value: "MERN stack · IoT · hardware-software integration" },
  { label: "Goal", value: "Technology that is functional, scalable, and useful." },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" data-anchor="flush">
        <main id="konten">
          <SubHero
            eyebrow="About · Andrean Satriya Gwen"
            title={
              <>
                Building for the web
                <br />
                and <em className="serif-it tone-blue">beyond the screen.</em>
              </>
            }
            lead="I'm AndreanGwen, a Computer Science student at Binus University specializing in web development and IoT. I enjoy building modern web applications, developing smart connected systems, and turning complex ideas into efficient, user-centered solutions."
            meta={["Computer Science", "MERN + IoT", "Open to projects"]}
          >
            <div className="about-visual">
              <TiltedCard
                className="hero-tilt"
                innerClassName="hero-tilt-inner"
                max={4}
              >
                <figure className="hero-card">
                  <div className="hero-card-top">
                    <span className="label-mono no-rule">Profile · 2026</span>
                    <span className="hero-card-badge">Binus University</span>
                  </div>
                  <div className="hero-photo">
                    <img
                      src="/images/profile.webp"
                      alt="Portrait of Andrean Satriya Gwen"
                      width={760}
                      height={760}
                      decoding="async"
                    />
                  </div>
                  <figcaption className="hero-card-foot">
                    <strong>Andrean Satriya Gwen</strong>
                    <span>Junior Full Stack Web Developer</span>
                  </figcaption>
                </figure>
              </TiltedCard>

              <div className="about-facts">
                {facts.map((fact) => (
                  <div key={fact.label} className="about-fact">
                    <span>{fact.label}</span>
                    <strong>{fact.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </SubHero>

          <Ticker compact />

          <ToolkitStage
            id="stack"
            eyebrow="02 — Toolkit"
            title={
              <>
                Tools I reach for,
                <br />
                <em className="serif-it tone-violet">in context.</em>
              </>
            }
            lead="The technologies behind my projects — grouped by where they show up. Switch categories to see each tool in context."
          />

          <LearningPath />

          <PageCta
            eyebrow="Next step"
            title={
              <>
                Want the full story?
                <br />
                <em className="serif-it tone-mint">Start a conversation.</em>
              </>
            }
            lead="The fastest way to reach me is LinkedIn or GitHub. You can also see every project and certificate on this site."
            secondary={{ label: "See projects", href: "/project" }}
          />
        </main>
      </div>
    </>
  );
}
