import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { singleProjectQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import { PortableText } from "@portabletext/react";
import { CustomPortableText } from "@/app/components/shared/CustomPortableText";
import { Slide } from "../../animation/Slide";
import { urlFor } from "@/lib/sanity.image";
import { sanityFetch } from "@/lib/sanity.client";
import { BiArrowBack, BiLinkExternal, BiLogoGithub } from "react-icons/bi";

type Props = {
  params: Promise<{
    project: string;
  }>;
};

const fallbackImage: string =
  "https://res.cloudinary.com/jubairamin/image/upload/v1763563263/projects_h5a9hf.png";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params;
  const project: ProjectType = await sanityFetch({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });

  if (!project) {
    return { title: "Project Not Found | Jubair Amin" };
  }

  return {
    title: `${project.name} | Project`,
    metadataBase: new URL(`https://jubairamin.me/projects/${project.slug}`),
    description: project.tagline,
    openGraph: {
      images: project.coverImage
        ? urlFor(project.coverImage.image).width(1200).height(630).url()
        : fallbackImage,
      url: `https://jubairamin.me/projects/${project.slug}`,
      title: project.name,
      description: project.tagline,
    },
  };
}

export default async function Project({ params }: Props) {
  const { project: slug } = await params;
  const project: ProjectType = await sanityFetch({
    query: singleProjectQuery,
    tags: ["project"],
    qParams: { slug },
  });

  if (!project) {
    notFound();
  }

  return (
    <main className="flex-1 bg-surface py-12 sm:py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-40"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Slide>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-display font-black text-xs uppercase tracking-widest px-4 py-2 bg-surface border-4 border-ink shadow-brutal-xs hover:bg-ink hover:text-surface transition-colors duration-150 mb-8"
          >
            <BiArrowBack className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b-4 border-ink">
            <div className="flex-1 min-w-0">
              <div className="inline-block bg-brand text-white font-display font-black text-xs uppercase tracking-widest px-3 py-1 border-2 border-ink shadow-brutal-xs mb-4">
                Project Case Study
              </div>
              <h1 className="font-display font-black uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl leading-[0.92] text-ink">
                {project.name}
              </h1>
              {project.tagline && (
                <p className="mt-4 text-base sm:text-lg text-muted font-medium">
                  {project.tagline}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.projectUrl ? (
                <a
                  href={project.projectUrl}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="btn-brutal-primary px-5 py-3 text-xs sm:text-sm"
                >
                  <BiLinkExternal aria-hidden="true" />
                  <span>Live URL</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-5 py-3 bg-surface-warm text-muted border-4 border-ink font-display font-black text-xs sm:text-sm uppercase tracking-widest opacity-70">
                  <BiLinkExternal aria-hidden="true" />
                  <span>Coming Soon</span>
                </span>
              )}

              {project.repository ? (
                <a
                  href={project.repository}
                  rel="noreferrer noopener"
                  target="_blank"
                  className="btn-brutal-surface px-5 py-3 text-xs sm:text-sm"
                >
                  <BiLogoGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-5 py-3 bg-surface-warm text-muted border-4 border-ink font-display font-black text-xs sm:text-sm uppercase tracking-widest opacity-70">
                  <BiLogoGithub aria-hidden="true" />
                  <span>Private Repo</span>
                </span>
              )}
            </div>
          </header>

          <div className="relative w-full aspect-[16/9] border-4 border-ink shadow-brutal-lg overflow-hidden bg-surface-warm mb-10">
            <Image
              className="object-cover"
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              src={project.coverImage?.image ?? fallbackImage}
              alt={project.coverImage?.alt ?? project.name}
              quality={95}
              priority
              placeholder={project.coverImage?.lqip ? "blur" : "empty"}
              blurDataURL={project.coverImage?.lqip || ""}
            />
          </div>

          <div className="card-brutal p-6 sm:p-10">
            <PortableText
              value={project.description}
              components={CustomPortableText}
            />
          </div>
        </Slide>
      </div>
    </main>
  );
}
