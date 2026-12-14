import Image from "next/image";
import Link from "next/link";
import duckImage from "@/public/searching-duck.gif";
import FeaturedPosts from "../pages/FeaturedPosts";

type props = {
  title: string;
  description: string;
};

export default function NotFoundComponent({ title, description }: props) {
  return (
    <main className="min-h-[70vh] bg-surface-cream bg-brutal-grid border-b-8 border-ink py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl bg-surface border-4 border-ink shadow-brutal-lg p-8 sm:p-12">
          <div className="w-20 h-20 border-4 border-ink bg-surface-lime flex items-center justify-center shadow-brutal-xs mb-6">
            <Image
              width={64}
              height={64}
              src={duckImage}
              alt="Searching illustration"
            />
          </div>
          <div className="inline-block bg-brand text-white font-display font-black text-xs uppercase tracking-widest px-3 py-1 border-2 border-ink mb-4">
            Error 404
          </div>
          <h1 className="font-display font-black uppercase tracking-tighter text-3xl sm:text-5xl lg:text-6xl leading-[0.95] text-ink mb-4">
            {title}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-muted font-medium leading-relaxed mb-8">
            {description}
          </p>
          <Link href="/" className="btn-brutal-primary px-7 py-3.5 text-sm">
            Back to Home
          </Link>
        </header>

        <div className="mt-14">
          <h2 className="font-display font-black uppercase tracking-tight text-2xl sm:text-3xl text-ink mb-6">
            Featured Articles
          </h2>
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">
            <FeaturedPosts />
          </div>
        </div>
      </div>
    </main>
  );
}
