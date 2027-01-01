import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { SubHero } from "@/components/sections/SubHero";
import { Ticker } from "@/components/sections/Ticker";
import { StackMatcher } from "@/components/sections/projects/StackMatcher";
import { ProjectGallery } from "@/components/sections/projects/ProjectGallery";
import { PageCta } from "@/components/sections/PageCta";
import { projects } from "@/lib/portfolio-data";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Seven full-stack, mobile, IoT and AI projects by AndreanGwen — Panda, 4Clover, AkuTani, ESP32 Smart Car, Scrapping Website, REST Countries and OMDb.",
  alternates: { canonical: "/project/" },
  openGraph: {
    title: "Projects · AndreanGwen",
    description:
      "Seven full-stack, mobile, IoT and AI projects by AndreanGwen — from a local-first iPhone and Android finance app to CMS platforms, crop-forecasting AI and a web-controlled smart car.",
    url: "/project/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AndreanGwen projects" }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/project/#webpage`,
      url: `${siteUrl}/project/`,
      name: "Projects · AndreanGwen",
      description:
        "Seven full-stack, mobile, IoT and AI projects by AndreanGwen.",
      isPartOf: { "@id": `${siteUrl}/#website` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${siteUrl}/project/`,
        },
      ],
    },
    {
      "@type": "ItemList",
      name: "Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          url: project.url,
          dateCreated: project.year,
        },
      })),
    },
  ],
};

export default function ProjectPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" data-anchor="flush">
        <main id="konten">
          <SubHero
            eyebrow="Projects · 07 entries"
            title={
              <>
                Things I&apos;ve
                <br />
                <em className="serif-it tone-blue">shipped.</em>
              </>
            }
            lead="A showcase of my featured projects, highlighting experience in designing, developing, and deploying scalable applications using modern technologies and best practices."
            meta={["Web · Mobile · IoT · AI", "2025 — 2026", "7 case studies"]}
          >
            <StackMatcher />
          </SubHero>

          <Ticker compact />

          <section id="projects" className="section projects-section">
            <div className="container-x">
              <div className="section-head">
                <div className="section-head-copy" data-reveal="up">
                  <span className="label-mono">01 — Project index</span>
                  <h2 className="h-section">
                    Every project,
                    <br />
                    <em className="serif-it tone-blue">in the open.</em>
                  </h2>
                </div>
                <div className="section-head-side" data-reveal="up" style={{ "--rd": "90ms" } as CSSProperties}>
                  <p className="lead">
                    Filter by focus area to see what each project set out to
                    do, the stack behind it, and the tasks it covered.
                  </p>
                  <span className="section-hint">
                    Interactive · filter by category
                  </span>
                </div>
              </div>

              <ProjectGallery />
            </div>
          </section>

          <PageCta
            eyebrow="Next step"
            title={
              <>
                Like what you see?
                <br />
                <em className="serif-it tone-mint">Let&apos;s build yours.</em>
              </>
            }
            lead="More code lives on GitHub — or start a conversation about your web, mobile-web, or IoT project."
            secondary={{ label: "Read my resume", href: "/resume" }}
          />
        </main>
      </div>
    </>
  );
}
