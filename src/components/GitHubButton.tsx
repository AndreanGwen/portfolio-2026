import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

type GitHubButtonProps = {
  label?: string;
  variant?: "ivory" | "outline" | "ghost";
  className?: string;
  iconOnly?: boolean;
  href?: string;
};

/**
 * Primary GitHub call to action with Glare sheen + arrow micro-interaction.
 * Styling lives in src/app/styles/rb.css (.gh-btn, .glare).
 */
export function GitHubButton({
  label = "View GitHub",
  variant = "outline",
  className,
  iconOnly = false,
  href,
}: GitHubButtonProps) {
  return (
    <a
      href={href ?? siteConfig.githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        iconOnly ? "Open GitHub profile (opens in a new tab)" : undefined
      }
      className={cn(
        "gh-btn glare",
        `gh-btn--${variant}`,
        iconOnly && "gh-btn--icon",
        className
      )}
    >
      <span className="glare-sheen" aria-hidden="true" />
      <GithubIcon className="gh-btn-mark" />
      {!iconOnly && <span className="gh-btn-label">{label}</span>}
      {!iconOnly && (
        <span className="gh-btn-arrow" aria-hidden="true">
          <ArrowUpRight className="size-4" strokeWidth={2} />
          <ArrowUpRight className="size-4" strokeWidth={2} />
        </span>
      )}
    </a>
  );
}
