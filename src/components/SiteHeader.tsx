"use client";

/**
 * Fixed header with a two-cluster navigation:
 *   SECTION  → in-page anchors on the home route (/#id from other pages)
 *   HALAMAN  → standalone pages (e.g. /budget) rendered as an accent pill
 * A floating dock and a mobile Sheet mirror the same structure.
 *
 * Copy to components/SiteHeader.tsx; dependencies: assets/ui/navigation-menu,
 * assets/ui/sheet, assets/chrome/Logo, assets/chrome/GitHubButton,
 * assets/core/smooth.ts, assets/core/useActiveSection.ts, assets/styles/header.css.
 */
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { GitHubButton } from "@/components/GitHubButton";
import { siteConfig } from "@/lib/site-config";
import { scrollToHash } from "@/lib/smooth";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const { nav, homePath, homeHref } = siteConfig;
const SECTION_LINKS = nav.sections;
const PAGE_LINKS: readonly { href: string; label: string; badge?: string }[] =
  nav.pages;
const WATCH_IDS = SECTION_LINKS.map((item) => item.id);
const NO_IDS: string[] = [];

function normalize(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = normalize(pathname) === normalize(homePath);
  const basePath = homePath === "/" ? "/" : normalize(homePath);
  const ctaHref = isHome ? `#${nav.cta.anchor}` : `${basePath}#${nav.cta.anchor}`;
  const logoHref = isHome ? homeHref : basePath;

  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection(isHome ? WATCH_IDS : NO_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    window.setTimeout(() => scrollToHash(`#${id}`), 380);
  };

  return (
    <>
      <motion.span
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <header className={cn("site-header", (scrolled || !isHome) && "is-stuck")}>
        <div className="site-header-inner container-x">
          <Logo href={logoHref} />

          <div className="site-nav">
            <NavigationMenu className="nav-group" aria-label={nav.groupLabels.sections}>
              <span className="nav-group-label" aria-hidden="true">
                {nav.groupLabels.sections}
              </span>
              <NavigationMenuList className="site-nav-list">
                {SECTION_LINKS.map((item) => (
                  <NavigationMenuItem key={item.id}>
                    <NavigationMenuLink asChild>
                      {isHome ? (
                        <a
                          href={`#${item.id}`}
                          className={cn("nav-link", active === item.id && "is-active")}
                          aria-current={active === item.id ? "location" : undefined}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link href={`${basePath}#${item.id}`} className="nav-link">
                          {item.label}
                        </Link>
                      )}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            <span className="nav-divider" aria-hidden="true" />

            <NavigationMenu className="nav-group" aria-label={nav.groupLabels.pages}>
              <span className="nav-group-label" aria-hidden="true">
                {nav.groupLabels.pages}
              </span>
              <NavigationMenuList className="site-nav-list">
                {PAGE_LINKS.map((page) => {
                  const activePage = normalize(pathname) === normalize(page.href);
                  return (
                    <NavigationMenuItem key={page.href}>
                      <NavigationMenuLink asChild>
                        <Link
                          href={page.href}
                          className={cn("nav-link nav-link--page", activePage && "is-active")}
                          aria-current={activePage ? "page" : undefined}
                        >
                          {page.label}
                          {page.badge && <span className="nav-new">{page.badge}</span>}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  );
                })}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="site-header-cta">
            <GitHubButton variant="ghost" label={nav.githubLabel} className="site-gh" />
            {isHome ? (
              <a className="hdr-demo" href={ctaHref}>
                <span>{nav.cta.label}</span>
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </a>
            ) : (
              <Link className="hdr-demo" href={ctaHref}>
                <span>{nav.cta.label}</span>
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </Link>
            )}
            <button
              type="button"
              className="hdr-menu"
              aria-label="Open navigation menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" aria-describedby={undefined}>
          <SheetTitle className="sr-only">Navigation menu</SheetTitle>
          <div className="sheet-top">
            <Logo href={logoHref} onClick={() => setOpen(false)} />
            <span className="label-mono no-rule">Menu</span>
          </div>

          <nav className="sheet-nav" aria-label="Mobile navigation">
            <span className="sheet-group-label">{nav.groupLabels.sections}</span>
            {SECTION_LINKS.map((item, i) => {
              const className = cn("sheet-link", isHome && active === item.id && "is-active");
              const style = { "--i": i } as React.CSSProperties;
              return isHome ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={className}
                  style={style}
                  onClick={(event) => go(event, item.id)}
                >
                  <span className="sheet-link-index">0{i + 1}</span>
                  <span className="sheet-link-label">{item.label}</span>
                  <ArrowUpRight className="size-5" strokeWidth={1.6} />
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={`${basePath}#${item.id}`}
                  className={className}
                  style={style}
                  onClick={() => setOpen(false)}
                >
                  <span className="sheet-link-index">0{i + 1}</span>
                  <span className="sheet-link-label">{item.label}</span>
                  <ArrowUpRight className="size-5" strokeWidth={1.6} />
                </Link>
              );
            })}

            <span className="sheet-group-label sheet-group-label--next">
              {nav.groupLabels.pages}
            </span>
            {PAGE_LINKS.map((page, i) => {
              const activePage = normalize(pathname) === normalize(page.href);
              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className={cn("sheet-link sheet-link--page", activePage && "is-active")}
                  style={{ "--i": SECTION_LINKS.length + i } as React.CSSProperties}
                  aria-current={activePage ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span className="sheet-link-index">0{i + 1}</span>
                  <span className="sheet-link-label">{page.label}</span>
                  {page.badge && <span className="sheet-new">{page.badge}</span>}
                  <ArrowUpRight className="size-5" strokeWidth={1.6} />
                </Link>
              );
            })}
          </nav>

          <div className="sheet-foot">
            <p>{siteConfig.footer.tagline}</p>
            <div className="sheet-actions">
              {isHome ? (
                <a
                  href={`#${nav.cta.anchor}`}
                  className="sheet-cta"
                  onClick={(event) => go(event, nav.cta.anchor)}
                >
                  {nav.cta.label} <ArrowUpRight className="size-4" />
                </a>
              ) : (
                <Link
                  href={`${basePath}#${nav.cta.anchor}`}
                  className="sheet-cta"
                  onClick={() => setOpen(false)}
                >
                  {nav.cta.label} <ArrowUpRight className="size-4" />
                </Link>
              )}
              <GitHubButton variant="outline" label="View GitHub" />
            </div>
            <span className="label-mono no-rule sheet-meta">{siteConfig.name}</span>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
