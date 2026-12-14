import type { Metadata } from "next";
import PageHeading from "../components/shared/PageHeading";
import Posts from "../components/pages/Posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering articles on AI automation integrations, Full-Stack architecture, MySQL performance, and production LAMPP/Laravel systems.",
};

export default function BlogPage() {
  return (
    <main className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
      <PageHeading
        eyebrow="Engineering Writing"
        title="Blog & Architecture Notes"
        description="Practical deep dives on AI automation workflows, Full-Stack development, LAMPP & MySQL tuning, and shipping reliable software."
      />
      <Posts />
    </main>
  );
}
