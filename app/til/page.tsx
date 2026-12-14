import type { Metadata } from "next";
import { getTilNotes } from "@/lib/content";
import PageHeading from "../components/shared/PageHeading";
import TilExplorer from "../components/pages/TilExplorer";

export const metadata: Metadata = {
  title: "Today I Learned (T.I.L.)",
  description:
    "Concise engineering notes, snippets, and discoveries across PHP/Laravel, MySQL indexing, AI automation, and cloud infrastructure.",
};

export default function TilPage() {
  const notes = getTilNotes();

  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20">
      <PageHeading
        eyebrow="Engineering Notebook"
        title="Today I Learned"
        description="Short, practical lessons and production code patterns captured while building Full-Stack, LAMPP, MySQL, and AI automation systems."
      />
      <TilExplorer notes={notes} />
    </main>
  );
}
