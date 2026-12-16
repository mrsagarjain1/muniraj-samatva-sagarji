import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { directory } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { DirectoryExplorer } from "./DirectoryExplorer";

const totalItems = directory.categories.reduce(
  (sum, c) => sum + c.items.length,
  0
);

const page = {
  path: "/directory",
  title: "Digambar Jain Directory: Acharyas, Munis & Temples",
  description: `Digambar Jain directory of Acharyas, Munirajs, Aryikas, scholars, doctors, temples, panchang and apps, with ${totalItems} links and contacts in one searchable list.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage" }));

export default function DirectoryPage() {
  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="संपूर्ण जैन धर्म · Complete Jain Links Directory"
        title="Sampoorna Jain Dharma."
        hindi="आचार्य, मुनि, आर्यिका, विद्वान, वैयावृत्ति, चिकित्सक, तीर्थ, पंचांग एवं विकिपीडिया संग्रह"
        lead="Every single link, phone contact, channel, and community service from Wonderful Jainism's All Jain Links hub and its linked Taplink sister hubs, searchable and cleanly organized."
        stats={[
          { value: String(directory.categories.length), label: "Categories" },
          { value: String(totalItems), label: "Verified Entries" },
        ]}
      />
      <DirectoryExplorer />
    </main>
  );
}
