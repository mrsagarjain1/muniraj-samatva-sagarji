import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { samadhan } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { SamadhanExplorer } from "./SamadhanExplorer";

const page = {
  path: "/samadhan",
  title: "Jigyasa Samadhan: Q&A with Samatva Sagar Ji Maharaj",
  description: `Read and search ${samadhan.items.length} Jigyasa Samadhan questions answered by Muni Shri 108 Samatva Sagar Ji Maharaj on Jain philosophy, karma, family and daily practice.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage", aboutMuni: true }));

export default function SamadhanPage() {
  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="आपकी हर जिज्ञासा का समाधान · Q&A Vault"
        title="Jigyasa Samadhan."
        hindi="जीवन, धर्म, कर्म और मन से जुड़े हर प्रश्न का तार्किक एवं आध्यात्मिक उत्तर"
        lead="Search across all 223 real questions answered by Muniraj Shri 108 Samatva Sagar Ji Maharaj (in Hindi, Hinglish, or English), with direct links to every video answer."
        stats={[
          { value: String(samadhan.items.length), label: "Questions" },
          { value: "6:30 PM", label: "Daily Live IST" },
        ]}
      />
      <SamadhanExplorer />
    </main>
  );
}
