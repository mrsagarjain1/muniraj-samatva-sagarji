import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { devotion } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { DevotionReader } from "./DevotionReader";

const page = {
  path: "/devotion",
  title: "Jain Bhajans, Stotras & Aarti | Samatva Sagar Ji",
  description: `Read Jain bhajans, Sanskrit stotras (Adhyatma Vinshati, Jinalingashtakam), ${devotion.aartis.length} aartis and the full poojan with Hindi and Sanskrit lyrics.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage" }));

export default function DevotionPage() {
  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="भक्ति · स्तोत्र · आरती · पूजन"
        title="Sacred Devotion."
        hindi="मुनि श्री द्वारा रचित मधुर भजन, संस्कृत स्तोत्र, आरती संग्रह एवं संपूर्ण पूजन"
        lead="A serene manuscript reading room with adjustable Devanagari typography, complete Sanskrit and Hindi lyrics, and direct audio/video recordings."
        stats={[
          { value: String(devotion.bhajans.length), label: "Munishri Bhajans" },
          { value: String(devotion.stotras.length), label: "Full Stotras" },
          { value: String(devotion.aartis.length), label: "Aartis" },
          { value: String(devotion.abhayKumarBhajans.length), label: "Dr. Abhay Ji Bhajans" },
        ]}
      />
      <DevotionReader />
    </main>
  );
}
