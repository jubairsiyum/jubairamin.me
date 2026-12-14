import { Metadata } from "next";
import { BiDetail } from "react-icons/bi";
import Posts from "../components/pages/Posts";
import Social from "../components/shared/Social";
import { Slide } from "../animation/Slide";
import PageHeading from "@/app/components/shared/PageHeading";

export const metadata: Metadata = {
  title: "Blog | Jubair Amin",
  metadataBase: new URL("https://jubairamin.me/blog"),
  description: "Read latest stories from Jubair Amin's Blog",
  openGraph: {
    title: "Blog | Jubair Amin",
    url: "https://jubairamin.me/blog",
    description: "Read latest stories from Jubair Amin's Blog",
    images:
      "https://res.cloudinary.com/jubairamin/image/upload/v1763563395/blog_xkuntv.png",
  },
};

export default async function Blog() {
  return (
    <main className="flex-1 bg-surface py-16 sm:py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeading
          eyebrow="Technical Writing"
          title="Blog"
          description="Deep dives, backend architecture notes, and practical stories from projects I’m hacking on and lessons learned in production."
        >
          <Social type="publication" />
        </PageHeading>

        <Slide delay={0.08}>
          <div className="flex items-center gap-4 mb-10 border-b-4 border-ink pb-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface-cream border-4 border-ink shadow-brutal-xs font-display font-black text-xs uppercase tracking-widest text-ink">
              <BiDetail className="w-4 h-4" aria-hidden="true" />
              <span>All Articles</span>
            </span>
          </div>
          <Posts />
        </Slide>
      </div>
    </main>
  );
}
