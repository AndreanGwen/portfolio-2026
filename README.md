# AndreanGwen — Portfolio 2026

Personal portfolio of **Andrean Satriya Gwen (AndreanGwen)** — Junior Full Stack Web Developer, Computer Science student at Binus University, focused on the MERN stack and IoT.

Redesigned with the **Panda Studio — Dark Editorial Web** system: ink-black canvas, ivory editorial typography, functional accent colours, purposeful motion, real interactions, and accessible markup.

![Home preview](preview/home-desktop.jpg)

## Highlights

- **Dark editorial design system** — `#06070a` canvas, Bricolage Grotesque display, Instrument Sans UI, Instrument Serif italic accents, JetBrains Mono meta, 4 functional accents (blue, mint, coral, violet, gold).
- **5 routes**: `/` (home), `/project/`, `/about/`, `/education/`, `/resume/` — shared header, footer, floating dock, smooth scroll, reveal engine, and chat assistant.
- **Signature motion**: cinematic intro title card (home only, once per tab, skippable), masked hero lines, velocity ticker, scroll-scrubbed manifesto, spotlight bento, pinned horizontal “Selected work” story (desktop; vertical stack on mobile/reduced-motion), tabbed toolkit stage, FAQ accordion.
- **Real interactions**:
  - **Portfolio assistant** — live chat powered by Gemini via `/api/chat`, grounded in portfolio facts from `src/lib/chat/profile.ts`; rate-limited (20 messages / 10 minutes), replies in the visitor's language.
  - **Stack matcher** (`/project/`) — pick a tool to see which projects actually used it (derived from project data).
  - **Project & credential filters** — filter by focus area / credential type with live counts.
  - **Learning-path guide** (`/about/`) — sticky aside with progress dial that follows the active step.
  - **Copy-to-clipboard terminal**, toolkit tabs, FAQ accordion, dock navigation, mobile sheet, back-to-top.
- **Accessible**: skip link, semantic landmarks, keyboard-operable controls, `aria-live` readouts, reduced-motion and no-JS support, axe-core 0 violations on all 5 routes.
- **SEO**: per-page metadata, canonical URLs (`trailingSlash: true`), Open Graph image (`public/og.png`), `sitemap.xml`, `robots.txt`, JSON-LD (Person, WebSite, ProfilePage, FAQPage, ItemList, BreadcrumbList, WebPage).
- **Optimised assets**: local WebP project/credential images (`public/images/**`), brand icon, no remote image dependency at runtime.

## Tech stack

- Next.js 16 (App Router, Turbopack) · React 19 · TypeScript strict
- Tailwind CSS v4 (CSS-first tokens) + custom design-system CSS in `src/app/styles/`
- Motion (React Bits–style primitives), GSAP + ScrollTrigger, Lenis
- Radix primitives (accordion, dialog/sheet, navigation-menu, tabs, tooltip)
- Self-hosted Fontsource fonts (no runtime Google Fonts requests)
- Lucide icons + `react-icons` for technology marks

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Environment variables (`.env.local`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes (for chat) | Server-side key used by `POST /api/chat`. Without it, the assistant UI shows a clear “chat not configured” message. |
| `GEMINI_MODEL` | No | Overrides the default model (`gemini-3.5-flash-lite`). |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical base URL for metadata, Open Graph, JSON-LD, sitemap, robots. Defaults to `http://localhost:3000`. |

> The chat route uses a Node server runtime, so this project runs in **server mode** (`next build` + `next start`), not `output: "export"`. All other routes are statically prerendered.

### Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | `tsc --noEmit` |

## Project structure

```
src/
  app/
    layout.tsx            Fonts, metadata, boot script, global chrome
    page.tsx              Home (intro + 9 bands + closing)
    about/ project/ education/ resume/
    api/chat/route.ts     Gemini assistant endpoint (unchanged contract)
    styles/               tokens, rb, header, dock, footer, intro, sections CSS
    data/                 project.json, education.json
    sitemap.ts robots.ts not-found.tsx icon.png apple-icon.png
  components/
    SiteHeader, Dock, Logo, GitHubButton, Intro, SmoothScroll, RevealEngine, ChatWidget
    sections/             Home bands + sub-page sections
    reactbits/            CountUp, InteractiveDotGrid, ScrollReveal, ScrollVelocity,
                          SpotlightCard, Threads, TiltedCard
    ui/                   Radix-based accordion, navigation-menu, sheet, tabs, tooltip
  hooks/useActiveSection.ts
  lib/
    site-config.ts        Single source for brand, nav, dock, footer, intro copy
    portfolio-data.ts     Typed project/education data, services, stack, FAQ, facts
    chat/profile.ts       Grounding facts for the portfolio assistant
    gsap.ts smooth.ts utils.ts
public/
  brand/icon.png, og.png, images/**, _cv.pdf, profile.png (source)
preview/                  README composites (desktop + mobile)
```

### Editing content

- **Brand, navigation, dock, footer, intro copy** → `src/lib/site-config.ts`
- **Projects, credentials, services, stack groups, FAQ, facts** → `src/lib/portfolio-data.ts` + `src/app/data/*.json`
- **Design tokens / section styling** → `src/app/styles/tokens.css` and `src/app/styles/sections.css`
- Keep assistant facts in sync with site facts in `src/lib/chat/profile.ts` (it reads the same JSON files).

## QA snapshot

Verified against the production build (`npm run build && npm run start`):

- **axe-core**: 0 violations on `/`, `/project/`, `/about/`, `/education/`, `/resume/`.
- **Responsive**: no horizontal overflow or console errors at 320, 390, 820, 1024, 1280, 1440, 1920 px (`scrollWidth === innerWidth`).
- **Interactions**: intro play/skip/repeat behaviour, header + dock + mobile sheet navigation, cross-page `/#section` anchors, deep links, browser back, pinned work story, toolkit tabs, stack matcher, project/credential filters, FAQ accordion, copy button, assistant prompt → live reply, Escape-to-close chat.
- **Reduced motion**: intro skipped, pinned story stacks vertically, reveals visible, no overflow.
- **No-JS**: hero, sections, and all 8 credentials are server-rendered and readable; intro overlay stays hidden.
- **Checks**: `npm run lint`, `npm run typecheck`, `npm run build` clean.

## Previews

| Desktop home | Pages |
| --- | --- |
| ![Home](preview/home-desktop.jpg) | ![Pages](preview/pages-desktop.jpg) |

![Mobile](preview/mobile.jpg)
