import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RevealEngine } from "@/components/RevealEngine";
import { SiteHeader } from "@/components/SiteHeader";
import { Dock } from "@/components/Dock";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { ChatWidget } from "@/components/ChatWidget";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AndreanGwen — Junior Full Stack Web Developer",
    template: "%s · AndreanGwen",
  },
  description:
    "Portfolio of Andrean Satriya Gwen (AndreanGwen) — Junior Full Stack Web Developer focused on the MERN stack and IoT, Computer Science student at Binus University.",
  applicationName: "AndreanGwen Portfolio",
  authors: [{ name: "Andrean Satriya Gwen", url: "https://github.com/AndreanGwen" }],
  creator: "Andrean Satriya Gwen",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AndreanGwen",
    title: "AndreanGwen — Junior Full Stack Web Developer",
    description:
      "MERN stack web development and IoT projects by Andrean Satriya Gwen — Computer Science student at Binus University.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "AndreanGwen — Junior Full Stack Web Developer. Web apps, smart devices, one craft.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AndreanGwen — Junior Full Stack Web Developer",
    description:
      "MERN stack web development and IoT projects by Andrean Satriya Gwen.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  verification: {
    google : "N9072zGu1Z4kslS6hHY6pkzOL1ZmT6t91BVUyURsev0"
  }
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(location.pathname!=='/'||location.hash||sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('intro-on');sessionStorage.setItem('introSeen','1');window.setTimeout(function(){if(!d.classList.contains('intro-on'))return;d.classList.remove('intro-on');var o=document.querySelector('.intro');if(o){o.classList.add('intro-exit','intro-fast');o.style.pointerEvents='none';}window.dispatchEvent(new CustomEvent('intro:exit'));},6500);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="image" href="/brand/icon.png" />
      </head>
      <body>
        <a className="skip-link" href="#konten">
          Skip to content
        </a>
        <SmoothScroll />
        <RevealEngine />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Dock />
        <ChatWidget />
      </body>
    </html>
  );
}
