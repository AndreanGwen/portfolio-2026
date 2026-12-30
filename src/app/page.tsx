import type { Metadata } from "next";
import { Intro } from "@/components/Intro";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { Manifesto } from "@/components/sections/Manifesto";
import { ServicesBento } from "@/components/sections/ServicesBento";
import { AssistantSection } from "@/components/sections/AssistantSection";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { ToolkitStage } from "@/components/sections/ToolkitStage";
import { NotesFaq } from "@/components/sections/NotesFaq";
import { ContactCta } from "@/components/sections/ContactCta";
import { ClosingBand } from "@/components/sections/ClosingBand";
import { siteConfig } from "@/lib/site-config";
import { faqs, featuredProjects, profile } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#person`,
      name: profile.fullName,
      alternateName: profile.name,
      jobTitle: profile.role,
      description: `${profile.role} — ${profile.focus}. ${profile.education}.`,
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      sameAs: [
        siteConfig.githubUrl,
        siteConfig.linkedinUrl,
        siteConfig.instagramUrl,
      ],
      knowsAbout: [
        "Web Development",
        "MERN Stack",
        "Internet of Things",
        "UI/UX Design",
        "Content Management Systems",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Binus University",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#website`,
      url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      name: "AndreanGwen",
      publisher: { "@id": `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/#person` },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: featuredProjects.map((project, index) => ({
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Intro />
      <main id="konten">
        <Hero />
        <Ticker />
        <Manifesto />
        <ServicesBento />
        <AssistantSection />
        <SelectedWork />
        <ToolkitStage
          eyebrow="05 — Toolkit"
          title={
            <>
              The toolkit
              <br />
              <em className="serif-it tone-violet">behind the work.</em>
            </>
          }
          lead="The technologies I reach for across projects — grouped by where they show up. Switch categories to see each tool in context."
        />
        <NotesFaq />
        <ContactCta />
        <ClosingBand />
      </main>
    </>
  );
}
