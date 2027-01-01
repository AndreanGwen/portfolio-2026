import projectJson from "@/app/data/project.json";
import educationJson from "@/app/data/education.json";

export type Project = {
  id: number;
  slug: string;
  name: string;
  image: string;
  category: string;
  description: string;
  specifications: string[];
  task: string[];
  year: string;
  type: string;
  url: string;
};

export type EducationItem = {
  id: number;
  slug: string;
  name: string;
  image: string;
  category: string;
  description: string;
  specifications: string[];
  task: string[];
  year: string;
  type: string;
};

/** Newest projects first (descending id), so new cards appear at the top. */
export const projects = [...(projectJson as Project[])].sort(
  (a, b) => b.id - a.id
);
export const education = educationJson as EducationItem[];

export const profile = {
  name: "AndreanGwen",
  fullName: "Andrean Satriya Gwen",
  role: "Junior Full Stack Web Developer",
  education: "Computer Science student at Binus University",
  focus: "MERN stack web development and IoT (hardware-software integration)",
  goal: "build technology that is functional, scalable, and useful to users",
  openTo: "web applications, mobile-related web work, and IoT projects",
  years: 1.5,
  projectCount: 8,
  repoCount: 20,
  stack: [
    "React",
    "Next.js",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Figma",
    "Framer",
    "Git",
    "Arduino",
  ],
} as const;

export const socials = {
  github: "https://github.com/AndreanGwen",
  linkedin: "https://www.linkedin.com/in/andrean-satriya-gwen-222358331",
  instagram: "https://www.instagram.com/andreangwen/",
} as const;

export const services = [
  {
    id: "web",
    title: "Web Development",
    accent: "#7f99ff",
    tone: "blue",
    copy: "Fast, responsive, scalable websites built with modern web technologies.",
    meta: "MERN · Next.js · TypeScript",
    link: { label: "See projects", href: "/project" },
  },
  {
    id: "uiux",
    title: "UI/UX Design",
    accent: "#b9a4ff",
    tone: "violet",
    copy: "Visually appealing, user-friendly interfaces for websites and applications.",
    meta: "Figma · wireframes · design tokens",
  },
  {
    id: "iot",
    title: "IoT Development",
    accent: "#ff987c",
    tone: "coral",
    copy: "Prototypes and applications for connected devices and hardware-software integration.",
    meta: "ESP32 · REST API · Arduino",
    link: {
      label: "Smart Car project",
      href: "https://github.com/AndreanGwen/IOT_Development.git",
    },
  },
  {
    id: "cms",
    title: "CMS Development",
    accent: "#69e8c7",
    tone: "mint",
    copy: "Content management systems for websites and applications — CRUD, APIs and authentication.",
    meta: "4Clover · CMS · CRUD · Auth",
    link: { label: "Visit 4clover.id", href: "https://www.4clover.id/" },
  },
] as const;

export const stackGroups = [
  {
    id: "frontend",
    label: "Frontend",
    accent: "#7f99ff",
    items: [
      { name: "React", icon: "react", note: "OMDB · Smart Car" },
      { name: "Next.js", icon: "nextjs", note: "4Clover · REST Countries · Scrapping" },
      { name: "JavaScript", icon: "javascript", note: "Core language" },
      { name: "TypeScript", icon: "typescript", note: "4Clover" },
      { name: "Tailwind CSS", icon: "tailwind", note: "OMDB · Scrapping" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    accent: "#69e8c7",
    items: [
      { name: "Node.js", icon: "nodejs", note: "4Clover · REST Countries" },
      { name: "Express.js", icon: "express", note: "4Clover · REST Countries" },
      { name: "MongoDB", icon: "mongodb", note: "4Clover · REST Countries" },
      { name: "NestJS", icon: "nestjs", note: "AkuTani" },
    ],
  },
  {
    id: "hardware",
    label: "Hardware & Design",
    accent: "#ff987c",
    items: [
      { name: "Arduino", icon: "arduino", note: "ESP32 · Smart Car" },
      { name: "Figma", icon: "figma", note: "UI/UX design" },
      { name: "Framer", icon: "framer", note: "Motion & interface" },
      { name: "Git", icon: "git", note: "Version control" },
    ],
  },
] as const;

/** Project slugs featured in the pinned horizontal home story. */
export const featuredSlugs = [
  "4clover",
  "akutani",
  "smart-car",
  "scrapping-website",
] as const;

export const featuredProjects = featuredSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is Project => Boolean(project));

export function projectGroup(project: Project): "web" | "iot" | "ai" {
  if (/iot/i.test(project.category)) return "iot";
  if (/yolo/i.test(project.category) || /ai/i.test(project.type)) return "ai";
  return "web";
}

export const projectGroups = {
  web: "Web",
  iot: "IoT",
  ai: "AI",
} as const;

export const learningPath = [
  {
    id: "binus",
    period: "2025 — Present",
    title: "Computer Science — BINUS University",
    short: "BINUS University",
    description:
      "Computer Science student at BINUS University (Bina Nusantara University), one of Indonesia's leading private universities known for its technology and entrepreneurship-based curriculum.",
    url: "https://binus.ac.id/",
    learn: [
      "C Programming Language",
      "Data Structures — AVL Tree, B-Tree, Hash Table, Heap, Linked List, and Queue",
      "Front End Design — HTML, CSS, and JavaScript",
      "UI/UX Design — Figma",
    ],
    achievements: [
      "Seminar Certificate",
      "TechxChange BNCC Certificate",
      "Peduly Volunteer Certificate",
    ],
  },
  {
    id: "prestasi-prima",
    period: "2022 — 2025",
    title: "Computer and Network Engineering — SMK Prestasi Prima",
    short: "SMK Prestasi Prima",
    description:
      "Private information-technology-focused vocational high school in East Jakarta with an A accreditation and four flagship specialization programs.",
    url: "https://smk.prestasiprima.sch.id/",
    learn: [
      "Computer Networking — Cisco, MikroTik",
      "Hardware Maintenance and Troubleshooting",
      "Basic Programming — PHP",
      "Web Development — HTML, CSS, JavaScript",
    ],
    achievements: [
      "GMEDIA — PT Media Sarana Data",
      "Indonesian Professional Certification Authority",
    ],
  },
] as const;

export const credentialTypes = [
  "Education",
  "Course",
  "Competition",
  "Webinar",
  "Achievement",
] as const;

export const ledgerFacts = [
  { label: "Role", value: "Junior Full Stack Web Developer" },
  { label: "Study", value: "Computer Science · Binus University (2025–present)" },
  { label: "Focus", value: "MERN stack · IoT · UI/UX · CMS" },
  {
    label: "Experience",
    value: "1.5+ years · 8+ projects · 20+ GitHub repositories",
  },
  { label: "Open to", value: "Web apps · mobile-related web work · IoT projects" },
  {
    label: "Public email",
    value: "None listed — reach out on LinkedIn or GitHub",
  },
] as const;

export const faqs = [
  {
    question: "Who is AndreanGwen?",
    answer:
      "Andrean Satriya Gwen is a Junior Full Stack Web Developer and Computer Science student at Binus University. He focuses on MERN stack web development and IoT, turning complex ideas into efficient, user-centered software.",
  },
  {
    question: "What stack does he work with?",
    answer:
      "React, Next.js, JavaScript, TypeScript, Node.js, Express.js, MongoDB, Tailwind CSS, Figma, Framer, Git, and Arduino — with NestJS and YOLO11s used in the AkuTani project.",
  },
  {
    question: "What kind of projects has he built?",
    answer:
      "Seven case studies are listed on this site: Panda (a local-first personal finance app for iPhone and Android), 4Clover (a CMS for a video editing agency), AkuTani (AI crop forecasting and pest detection), a web-controlled ESP32 smart car, an anime scraping site, a REST Countries app, and an OMDb movie search app.",
  },
  {
    question: "Is he open to work or collaboration?",
    answer:
      "Yes — he is open to web applications, mobile-related web work, and IoT projects. Reach out via LinkedIn or GitHub to start a conversation.",
  },
  {
    question: "How can I get in touch?",
    answer:
      "There is no public email listed. The fastest ways are LinkedIn, GitHub, or Instagram — all three are linked in the contact section and footer.",
  },
  {
    question: "What does the portfolio assistant do?",
    answer:
      "It answers questions about Andrean using only the facts on this site, replies in the visitor's language, and is rate-limited to 20 messages per 10 minutes. It is an assistant — not Andrean himself.",
  },
] as const;

export const terminalCommands = [
  `git clone https://github.com/AndreanGwen/portfolio-2026.git`,
  `cd portfolio-2026 && npm install`,
  `npm run dev   # → http://localhost:3000`,
] as const;

export const chatWelcome =
  "Hi, I'm the portfolio assistant for AndreanGwen. Ask about skills, projects, or how to get in touch — in English or Bahasa Indonesia.";

export const chatSuggestions = [
  "Who is AndreanGwen?",
  "What projects has he built?",
  "How can I get in touch?",
] as const;
