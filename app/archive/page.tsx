import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { pagesIndex } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { ArchiveExplorer } from "./ArchiveExplorer";

const page = {
  path: "/archive",
  title: "Wonderful Jainism Page Archive & Site Map",
  description: `Index of the ${pagesIndex.length} pages of the Wonderful Jainism portal, its sister link hubs and its companion site, with every link they hold.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage" }));

export default function ArchivePage() {
  const totalLinks = pagesIndex.reduce((sum, p) => sum + p.linkCount, 0);

  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="REA Deep-Dive Provenance · Complete Inventory"
        title="58-Page Site Archive."
        hindi="संपूर्ण वेबसाइट मानचित्र: हर पृष्ठ, हर दस्तावेज़ एवं हर लिंक का प्रमाणित संग्रह"
        lead="Every single page discovered across wonderfuljainism.com (100% internal /p/ graph closure), 8 linked Wonderful Jainism Taplink sister hubs, and 13 wonderfuljainism.in companion pages, indexed with REA Evidence provenance."
        stats={[
          { value: String(pagesIndex.length), label: "Captured Pages" },
          { value: String(totalLinks), label: "Extracted Links" },
          { value: "100%", label: "Graph Closure" },
        ]}
      />
      <ArchiveExplorer />
    </main>
  );
}
