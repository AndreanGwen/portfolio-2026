/**
 * Single source of truth for brand, navigation, intro, dock and footer.
 * Nav section ids are anchors on the home page; pages are standalone routes.
 */

export type DockIconName =
  | "info"
  | "grid"
  | "layers"
  | "list"
  | "sparkles"
  | "cpu"
  | "folder"
  | "graduation"
  | "file"
  | "home";

export type NavSection = { id: string; label: string };
export type NavPage = { href: string; label: string; badge?: string };

/** In-page section entry for the dock (home or a sub-page). */
export type DockSection = {
  id: string;
  label: string;
  icon: DockIconName;
};

/** Route link entry for the dock. */
export type DockLink = {
  href: string;
  label: string;
  icon: DockIconName;
};

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const siteConfig = {
  name: "AndreanGwen",
  logoIcon: "/brand/icon.png",
  githubUrl: "https://github.com/AndreanGwen",
  portfolioRepoUrl: "https://github.com/AndreanGwen/portfolio-2026",
  linkedinUrl:
    "https://www.linkedin.com/in/andrean-satriya-gwen-222358331",
  instagramUrl: "https://www.instagram.com/andreangwen/",
  /** Kept for kit components that expect a repo link. */
  repoUrl: "https://github.com/AndreanGwen",
  /** Anchor/href used by the logo on the home page. */
  homeHref: "#beranda",
  homePath: "/",

  intro: {
    tagline: "Full-stack web · IoT · Binus University",
    words: ["Web", "IoT", "UI/UX", "CMS"],
    metaLeft: "Andrean Satriya Gwen",
    metaRight: "Junior Full Stack Web Developer",
    skipLabel: "Click anywhere to skip",
  },

  nav: {
    groupLabels: { sections: "Section", pages: "Pages" },
    /** Anchor ids on the home page, in display order. */
    sections: [
      { id: "about", label: "About" },
      { id: "services", label: "Services" },
      { id: "assistant", label: "Assistant" },
      { id: "work", label: "Work" },
      { id: "toolkit", label: "Toolkit" },
      { id: "notes", label: "Notes" },
    ] satisfies NavSection[],
    /** Standalone pages shown in the second navbar cluster. */
    pages: [
      { href: "/project", label: "Projects" },
      { href: "/education", label: "Education" },
      { href: "/resume", label: "Resume" },
    ] satisfies NavPage[],
    cta: { label: "Let's talk", anchor: "contact" },
    githubLabel: "GitHub",
  },

  dock: {
    homeSections: [
      { id: "about", label: "About", icon: "info" },
      { id: "services", label: "Services", icon: "grid" },
      { id: "assistant", label: "Assistant", icon: "sparkles" },
      { id: "work", label: "Selected work", icon: "layers" },
      { id: "toolkit", label: "Toolkit", icon: "cpu" },
      { id: "notes", label: "Notes", icon: "list" },
    ] satisfies DockSection[],
    /** Route links shown on the home page (after the divider). */
    homeLinks: [
      { href: "/project", label: "All projects", icon: "folder" },
      { href: "/education", label: "Education", icon: "graduation" },
      { href: "/resume", label: "Resume", icon: "file" },
    ] satisfies DockLink[],
    /** Sections of sub-pages, keyed by pathname without trailing slash. */
    pageSections: {
      "/project": [
        { id: "projects", label: "All projects", icon: "folder" },
      ],
      "/about": [
        { id: "stack", label: "Toolkit", icon: "cpu" },
        { id: "journey", label: "Learning path", icon: "graduation" },
      ],
      "/education": [
        { id: "credentials", label: "Credentials", icon: "graduation" },
      ],
      "/resume": [{ id: "cv", label: "CV viewer", icon: "file" }],
    } as Record<string, DockSection[]>,
    /** Route links shown on sub-pages (current page is filtered out). */
    pageLinks: [
      { href: "/", label: "Home", icon: "home" },
      { href: "/about", label: "About", icon: "info" },
      { href: "/project", label: "Projects", icon: "folder" },
      { href: "/education", label: "Education", icon: "graduation" },
      { href: "/resume", label: "Resume", icon: "file" },
    ] satisfies DockLink[],
    githubLabel: "GitHub",
  },

  footer: {
    tagline:
      "Junior Full Stack Web Developer focused on the MERN stack and IoT — building functional, scalable, and user-centered software.",
    columns: [
      {
        title: "Sections",
        links: [
          { label: "About", href: "#about" },
          { label: "Services", href: "#services" },
          { label: "Selected work", href: "#work" },
          { label: "Toolkit", href: "#toolkit" },
          { label: "Notes", href: "#notes" },
        ] satisfies FooterLink[],
      },
      {
        title: "Pages",
        links: [
          { label: "Projects", href: "/project" },
          { label: "Education", href: "/education" },
          { label: "Resume", href: "/resume" },
          {
            label: "GitHub",
            href: "https://github.com/AndreanGwen",
            external: true,
          },
          {
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/andrean-satriya-gwen-222358331",
            external: true,
          },
          {
            label: "Instagram",
            href: "https://www.instagram.com/andreangwen/",
            external: true,
          },
        ] satisfies FooterLink[],
      },
    ],
    bottomLeft: "© 2026 Andrean Satriya Gwen · AndreanGwen",
    note: "Built with Next.js · Tailwind CSS · GSAP",
    backToTop: { label: "Back to top", homeHref: "#beranda", otherHref: "#atas" },
  },
} as const;

export type SiteConfig = typeof siteConfig;
