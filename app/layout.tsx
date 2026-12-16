import type { Metadata } from "next";
import {
  DM_Mono,
  Montserrat,
  Noto_Sans_Devanagari,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";
import { AmbientCanvas } from "./components/AmbientCanvas";
import { GlobalSearchProvider } from "./components/GlobalSearch";
import { InitialHashScroll } from "./components/InitialHashScroll";
import { ImmersiveProvider } from "./components/immersive/ImmersiveProvider";
import { MotionPolicy } from "./components/MotionPolicy";
import { MotionToggle } from "./components/MotionToggle";
import Navbar from "./components/Navbar";
import { ScrollProgress } from "./components/ScrollProgress";
import { SiteFooter } from "./components/SiteFooter";
import { seo, site } from "./lib/content";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-mono",
  display: "swap",
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-devanagari",
  display: "swap",
});

const notoSerifDevanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-serif-devanagari",
  display: "swap",
});

/**
 * Defaults for every page. Each page sets its own title, description, canonical address and
 * link preview with pageMetadata() (app/lib/seo.ts), because Next.js merges metadata only one
 * level deep. The values below are the fallback for a page that sets none, such as the 404 page.
 * Google and the AI answer engines are told they may show full snippets and large images.
 */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: seo.title,
    template: "%s | Wonderful Jainism",
  },
  description: seo.description,
  applicationName: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: seo.siteName,
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        suppressHydrationWarning
        className={`${montserrat.variable} ${dmMono.variable} ${notoSansDevanagari.variable} ${notoSerifDevanagari.variable} relative overflow-x-clip bg-paper text-text`}
      >
        <ImmersiveProvider>
          <MotionPolicy>
            <GlobalSearchProvider>
              <AmbientCanvas />
              <InitialHashScroll />
              <ScrollProgress />
              <Navbar />
              <MotionToggle />
              <div className="relative z-10">{children}</div>
              <SiteFooter />
            </GlobalSearchProvider>
          </MotionPolicy>
        </ImmersiveProvider>
      </body>
    </html>
  );
}
