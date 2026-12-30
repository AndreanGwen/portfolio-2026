import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Brand lockup: rounded icon chip + display wordmark.
 * Hash links stay plain anchors so the smooth-scroll handler can take over;
 * route links use Next's Link for client-side navigation.
 */
export function Logo({
  href,
  className,
  onClick,
}: {
  href?: string;
  className?: string;
  onClick?: () => void;
}) {
  const target = href ?? siteConfig.homeHref;
  const isHash = target.startsWith("#");
  const content = (
    <>
      <span className="brand-chip">
        <img
          src={siteConfig.logoIcon}
          alt=""
          width={32}
          height={32}
          decoding="async"
        />
      </span>
      <span className="brand-word">{siteConfig.name}</span>
    </>
  );

  return isHash ? (
    <a
      href={target}
      className={cn("brand", className)}
      aria-label={`${siteConfig.name} — home`}
      onClick={onClick}
    >
      {content}
    </a>
  ) : (
    <Link
      href={target}
      className={cn("brand", className)}
      aria-label={`${siteConfig.name} — home`}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}
