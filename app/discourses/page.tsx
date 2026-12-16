import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { discourses } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { DiscoursesExplorer } from "./DiscoursesExplorer";

const page = {
  path: "/discourses",
  title: "Samatva Sagar Ji Pravachan: Jain Discourse Archive",
  description: `Pravachan of Samatva Sagar Ji Maharaj: ${discourses.pravachanSeries.length} series, ${discourses.brihadDravyaEpisodes.length} Brihad Dravya Sangrah episodes, ${discourses.vishapaharTalks.length} Vishapahar talks, youth seasons and Digital Pathshala.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage", aboutMuni: true }));

export default function DiscoursesPage() {
  const seasonTotal = discourses.seasons.reduce(
    (sum, s) => sum + s.episodes.length,
    0
  );

  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="प्रवचन एवं स्वाध्याय · Complete Discourse Vault"
        title="Pravachan & Sessions."
        hindi="जिनवाणी की अमृतमय वाणी: संपूर्ण प्रवचन, सीज़न एवं डिजिटल पाठशाला"
        lead="Every scripture exposition, Brihad Dravya Sangrah lecture, Vishapahar & practical-life discourse, Youth Season episode, and Digital Pathshala deck from Wonderful Jainism."
        stats={[
          { value: String(discourses.pravachanSeries.length), label: "Granth Series" },
          { value: String(discourses.brihadDravyaEpisodes.length), label: "Dravya Episodes" },
          { value: String(seasonTotal), label: "Season Talks" },
          { value: String(discourses.digitalPathshala.length), label: "Pathshala Decks" },
        ]}
      />
      <DiscoursesExplorer />
    </main>
  );
}
