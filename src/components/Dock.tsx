"use client";

/**
 * Floating section dock (macOS-style magnification + Radix tooltips).
 * Path-aware: on the home page it lists home sections + route shortcuts;
 * on a sub-page it lists that page's sections + routes back home.
 *
 * Copy to components/Dock.tsx; dependencies: assets/ui/tooltip, lucide-react,
 * motion, assets/chrome/site-config.ts, assets/core/smooth.ts,
 * assets/core/useActiveSection.ts, assets/styles/dock.css.
 */
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Cpu,
  FileText,
  FolderOpen,
  GraduationCap,
  House,
  Info,
  Layers,
  LayoutGrid,
  ListChecks,
  Sparkles,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToHash } from "@/lib/smooth";
import { siteConfig, type DockIconName } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Icon registry — extend when adding new dock items to site-config. */
const ICONS: Record<
  DockIconName,
  React.ComponentType<{ "aria-hidden"?: boolean }>
> = {
  info: Info,
  grid: LayoutGrid,
  layers: Layers,
  list: ListChecks,
  sparkles: Sparkles,
  cpu: Cpu,
  folder: FolderOpen,
  graduation: GraduationCap,
  file: FileText,
  home: House,
};

function normalize(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

type DockItemProps = {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  label: string;
  active?: boolean;
  href: string;
  children: React.ReactNode;
};

function DockItem({ mouseX, label, active, href, children }: DockItemProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isHash = href.startsWith("#");
  const isExternal = /^https?:\/\//.test(href);

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 9999;
    return value - bounds.x - bounds.width / 2;
  });
  const sizeTarget = useTransform(distance, [-120, 0, 120], [38, 54, 38]);
  const size = useSpring(sizeTarget, { mass: 0.1, stiffness: 190, damping: 15 });

  const linkClass = cn("dock-link", active && "is-active");

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div ref={ref} className="dock-cell">
          <motion.div
            className="dock-tile"
            style={reduce ? undefined : { width: size, height: size }}
          >
            {isExternal ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={linkClass}
              >
                {children}
              </a>
            ) : isHash ? (
              <a
                href={href}
                onClick={(event) => {
                  event.preventDefault();
                  scrollToHash(href);
                }}
                aria-label={label}
                aria-current={active ? "location" : undefined}
                className={linkClass}
              >
                {children}
              </a>
            ) : (
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={linkClass}
              >
                {children}
              </Link>
            )}
          </motion.div>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={12}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const pathname = usePathname();
  const { dock, homePath } = siteConfig;
  const [shown, setShown] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);

  const normalized = normalize(pathname);
  const basePath = homePath === "/" ? "/" : normalize(homePath);
  const isHome = normalized === normalize(homePath);
  const pageSections = !isHome ? dock.pageSections[normalized] : undefined;

  const homeSections = dock.homeSections;
  const sections = React.useMemo(
    () => (isHome ? homeSections : pageSections ?? homeSections),
    [isHome, pageSections, homeSections]
  );
  const watchIds = React.useMemo(() => sections.map((s) => s.id), [sections]);
  const active = useActiveSection(watchIds);
  const routeLinks = isHome
    ? dock.homeLinks
    : dock.pageLinks.filter(
        (link) => normalize(link.href) !== normalized
      );

  const sectionHref = (id: string) =>
    isHome || pageSections ? `#${id}` : `${basePath}#${id}`;

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const footer = document.querySelector<HTMLElement>(".site-footer");
      const nearFooter = footer
        ? footer.getBoundingClientRect().top < vh - 12
        : false;
      const intro = document.documentElement.classList.contains("intro-on");
      setShown(!intro && y > vh * (isHome ? 0.72 : 0.35));
      setHidden(nearFooter);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome, pathname]);

  return (
    <div
      className={cn("dock", shown && "is-shown", hidden && "is-hidden")}
      inert={!shown || hidden}
    >
      <TooltipProvider delayDuration={80}>
        <nav
          className="dock-panel"
          aria-label="Quick navigation"
          onMouseMove={(event) => mouseX.set(event.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
        >
          {sections.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <DockItem
                key={item.id}
                mouseX={mouseX}
                label={item.label}
                href={sectionHref(item.id)}
                active={active === item.id}
              >
                <Icon aria-hidden />
              </DockItem>
            );
          })}

          <span className="dock-sep" aria-hidden="true" />

          {routeLinks.map((link) => {
            const Icon = ICONS[link.icon];
            return (
              <DockItem
                key={link.href}
                mouseX={mouseX}
                label={link.label}
                href={link.href}
                active={!link.href.startsWith("#") && normalized === normalize(link.href)}
              >
                <Icon aria-hidden />
              </DockItem>
            );
          })}

          <DockItem mouseX={mouseX} label={dock.githubLabel} href={siteConfig.repoUrl}>
            <GithubIcon className="dock-github" />
          </DockItem>
        </nav>
      </TooltipProvider>
    </div>
  );
}
