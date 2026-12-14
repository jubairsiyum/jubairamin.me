import type { Metadata } from "next";
import { getTilNotes } from "@/lib/content";
import PageHeading from "../components/shared/PageHeading";
import TilExplorer from "../components/pages/TilExplorer";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Concise engineering notes, snippets, and discoveries across Laravel/PHP, MySQL indexing, AI automation, and cloud infrastructure.",
};

export default function TilPage() {
  const notes = getTilNotes();

  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20">
      <PageHeading
        eyebrow="Engineering Notes"
        title="Quick Notes & Snippets"
        description="Practical lessons and production code patterns captured while building Laravel, MySQL, Full-Stack, and AI automation systems."
      />
      <TilExplorer notes={notes} />
    </main>
  );
}
