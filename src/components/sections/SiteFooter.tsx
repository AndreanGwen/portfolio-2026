"use client";

/**
 * Global footer driven by siteConfig.footer. Anchor links are path-aware
 * (#section on the home route, /#section elsewhere).
 * Styling: assets/styles/footer.css.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site-config";

function normalize(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function SiteFooter() {
  const pathname = usePathname();
  const { footer, homePath, homeHref } = siteConfig;
  const isHome = normalize(pathname) === normalize(homePath);
  const basePath = homePath === "/" ? "/" : normalize(homePath);

  const renderLink = (link: { label: string; href: string; external?: boolean }) => {
    const external = link.external || /^https?:\/\//.test(link.href);
    if (external) {
      return (
        <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label} <ArrowUpRight aria-hidden="true" />
        </a>
      );
    }
    if (link.href.startsWith("#")) {
      return isHome ? (
        <a key={link.label} href={link.href}>
          {link.label}
        </a>
      ) : (
        <Link key={link.label} href={`${basePath}${link.href}`}>
          {link.label}
        </Link>
      );
    }
    return (
      <Link key={link.label} href={link.href}>
        {link.label}
      </Link>
    );
  };

  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo href={isHome ? homeHref : basePath} />
            <p>{footer.tagline}</p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <span className="label-mono no-rule">{column.title}</span>
                {column.links.map(renderLink)}
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span>{footer.bottomLeft}</span>
          <span className="footer-note">{footer.note}</span>
          <a
            href={isHome ? footer.backToTop.homeHref : footer.backToTop.otherHref}
            className="footer-top-link"
          >
            {footer.backToTop.label} <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
