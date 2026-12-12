import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader } from "@/components/layout/Preloader";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { site } from "@/content/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: "700", variable: "--font-space-grotesk", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-inter", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — Photography and video production`, template: `%s — ${site.shortName}` },
  description: site.description,
  // Image comes from app/opengraph-image.tsx; favicon from app/icon.png.
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
};

// Marks returning visitors before first paint so the preloader never flashes for them.
const SEEN_SCRIPT = "try{if(sessionStorage.getItem('clarity-seen'))document.documentElement.setAttribute('data-seen','')}catch(e){}";

export const viewport: Viewport = { themeColor: "#031411", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below may add html[data-seen] before React hydrates.
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SEEN_SCRIPT }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <Preloader />
        <a
          href="#main"
          className="fixed left-4 top-4 z-(--z-transition) -translate-y-24 rounded-full bg-accent px-5 py-3 text-small font-medium text-on-accent focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <PageTransition>
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
