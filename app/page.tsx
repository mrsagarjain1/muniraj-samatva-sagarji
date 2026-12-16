import type { Metadata } from "next";
import { DynamicTitle } from "./components/DynamicTitle";
import { JsonLd } from "./components/JsonLd";
import { SectionDots } from "./components/SectionDots";
import { TopicFocusProvider } from "./components/TopicFocus";
import ConnectSection from "./components/sections/ConnectSection";
import DevotionSection from "./components/sections/DevotionSection";
import DiscoursesSection from "./components/sections/DiscoursesSection";
import GallerySection from "./components/sections/GallerySection";
import HeroSection from "./components/sections/HeroSection";
import JourneySection from "./components/sections/JourneySection";
import LibrarySection from "./components/sections/LibrarySection";
import VisionSection from "./components/sections/VisionSection";
import { seo } from "./lib/content";
import { jsonLdGraph, pageMetadata, pageNode, personNode, webSiteNode } from "./lib/seo";

const page = { path: "/", title: seo.title, description: seo.description };

export const metadata: Metadata = pageMetadata(page);

/** Google reads the site name from the WebSite block, and only the home page needs it. */
const jsonLd = jsonLdGraph(webSiteNode(), personNode(), pageNode({ ...page, aboutMuni: true }));

export default function HomePage() {
  return (
    <main className="min-h-screen bg-transparent" aria-label="Wonderful Jainism Sanctuary">
      <JsonLd data={jsonLd} />
      <TopicFocusProvider>
        <DynamicTitle />
        <SectionDots />
        <HeroSection />
        <VisionSection />
        <DiscoursesSection />
        <JourneySection />
        <DevotionSection />
        <LibrarySection />
        <GallerySection />
        <ConnectSection />
      </TopicFocusProvider>
    </main>
  );
}
