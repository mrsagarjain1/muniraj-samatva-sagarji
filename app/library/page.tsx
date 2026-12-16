import type { Metadata } from "next";
import { JsonLd } from "../components/JsonLd";
import { SubpageHeader } from "../components/SubpageHeader";
import { library } from "../lib/archive-data";
import { jsonLdGraph, pageMetadata, pageNode } from "../lib/seo";
import { LibraryExplorer } from "./LibraryExplorer";

const page = {
  path: "/library",
  title: "Jain Granth Library: PDFs, Scriptures & Sahitya",
  description: `Jain granth library: ${library.pramukhGranths.length} pramukh granths, ${library.jainGranthPdfs.length} granth PDFs, ${library.acharyaVishuddha.granths.length} books of Acharya Vishuddha Sagar Ji, Sahitya essays and symposium talks.`,
};

export const metadata: Metadata = pageMetadata(page);

const jsonLd = jsonLdGraph(pageNode({ ...page, type: "CollectionPage" }));

export default function LibraryPage() {
  return (
    <main className="min-h-screen bg-paper text-text">
      <JsonLd data={jsonLd} />
      <SubpageHeader
        eyebrow="ग्रंथालय · साहित्य · आचार्य श्री · आहार चर्या"
        title="Sacred Library."
        hindi="प्रमुख जैन ग्रंथ, आचार्य श्री विशुद्ध सागर जी साहित्य, निबंध, संगोष्ठियाँ एवं आहार चर्या"
        lead="Every scripture PDF, original Hindi & English essay, institutional symposium, historical chapter, and Acharya Shri Vishuddha Sagar Ji Maharaj literary work preserved in one peaceful reading vault."
        stats={[
          { value: String(library.jainGranthPdfs.length), label: "Granth PDFs" },
          { value: String(library.acharyaVishuddha.granths.length), label: "Acharya Granths" },
          { value: String(library.sahityaEssays.length), label: "Sahitya Essays" },
          { value: String(library.symposiums.length), label: "Symposiums" },
        ]}
      />
      <LibraryExplorer />
    </main>
  );
}
