import Image from "next/image";
import { Metadata } from "next";
import { profileQuery } from "@/lib/sanity.query";
import type { ProfileType } from "@/types";
import { PortableText } from "@portabletext/react";
import { BiEnvelope, BiSolidDownload } from "react-icons/bi";
import { CustomPortableText } from "../components/shared/CustomPortableText";
import TechStack from "../components/pages/TechStack";
import { FadeIn } from "../animation/FadeIn";
import { ScaleIn } from "../animation/ScaleIn";
import { sanityFetch } from "@/lib/sanity.client";
import ResumeButton from "@/app/components/shared/ResumeButton";

export const metadata: Metadata = {
  title: "About | Jubair Amin",
  metadataBase: new URL("https://jubairamin.me/about"),
  description:
    "Learn more about my skills, experience and technical background",
  openGraph: {
    title: "About | Jubair Amin",
    url: "https://jubairamin.me/about",
    description:
      "Learn more about my skills, experience and technical background",
    images:
      "https://res.cloudinary.com/jubairamin/image/upload/v1763562854/Jubair_amin_xggdyo.png",
  },
};

const FOCUS_PILLS = [
  { label: "API Development", bg: "bg-surface-cream" },
  { label: "Database Design", bg: "bg-surface-sky" },
  { label: "System Architecture", bg: "bg-surface-mint" },
  { label: "Microservices", bg: "bg-surface-lavender" },
];

export default async function About() {
  const profile: ProfileType = await sanityFetch({
    query: profileQuery,
    tags: ["profile"],
  });

  return (
    <main className="flex-1 bg-surface">
      {/* Top Bio Band */}
      <section className="py-16 sm:py-24 border-b-8 border-ink bg-surface relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-60"
        />

        <div
          key={profile?._id}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <div className="grid lg:grid-cols-12 grid-cols-1 gap-10 lg:gap-12 items-start">
            {/* Bio Content */}
            <div className="order-2 lg:order-1 lg:col-span-7 space-y-8">
              <FadeIn>
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white px-4 py-1.5 text-xs font-display font-black uppercase tracking-widest border-b-4 border-brand -rotate-1">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-green-400 animate-pulse"
                    />
                    Available for Work
                  </span>
                  <span className="inline-flex items-center px-3.5 py-1.5 bg-surface-cream text-ink border-2 border-ink shadow-brutal-xs font-mono text-xs font-bold uppercase">
                    Backend Developer
                  </span>
                </div>

                <h1 className="font-display font-black uppercase tracking-tighter text-4xl sm:text-6xl lg:text-7xl leading-[0.9] text-ink">
                  {profile?.fullName ?? "Jubair Amin"}
                  <span className="text-brand">.</span>
                </h1>

                <div className="flex items-center gap-3 mt-5 mb-8" aria-hidden="true">
                  <div className="h-2 bg-ink w-20" />
                  <div className="h-2 bg-brand w-8" />
                </div>

                {/* Developer spec card */}
                <div className="p-6 bg-surface-cream border-4 border-ink shadow-brutal font-mono text-sm sm:text-base">
                  <p className="text-ink leading-relaxed">
                    <span className="text-muted">const</span>{" "}
                    <span className="text-brand font-bold">developer</span> ={" "}
                    {"{"}
                    <br />
                    <span className="ml-5 text-muted">name:</span>{" "}
                    <span className="font-bold">
                      &ldquo;{profile?.fullName ?? "Jubair Amin"}&rdquo;
                    </span>
                    ,
                    <br />
                    <span className="ml-5 text-muted">location:</span>{" "}
                    <span className="font-bold">
                      &ldquo;{profile?.location ?? "Bangladesh"}&rdquo;
                    </span>
                    ,
                    <br />
                    <span className="ml-5 text-muted">focus:</span>{" "}
                    <span className="font-bold">
                      &ldquo;APIs, Databases &amp; CMS Platforms&rdquo;
                    </span>
                    <br />
                    {"}"};
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <div className="max-w-none">
                  {profile?.fullBio ? (
                    <PortableText
                      value={profile.fullBio}
                      components={CustomPortableText}
                    />
                  ) : (
                    <p className="text-muted font-medium text-lg">
                      Bio details coming soon.
                    </p>
                  )}
                </div>
              </FadeIn>

              <FadeIn delay={0.15}>
                <div className="flex flex-wrap gap-3 pt-2">
                  {FOCUS_PILLS.map((pill) => (
                    <span
                      key={pill.label}
                      className={`${pill.bg} text-ink border-4 border-ink px-4 py-2 font-display font-black text-xs sm:text-sm uppercase tracking-wider shadow-brutal-xs`}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Profile Card & CTAs */}
            <aside className="order-1 lg:order-2 lg:col-span-5 lg:sticky lg:top-28">
              <ScaleIn delay={0.1}>
                <div className="card-brutal overflow-hidden">
                  <div className="bg-ink text-surface px-4 py-3 flex items-center justify-between border-b-4 border-ink">
                    <span className="font-mono text-xs font-bold uppercase tracking-widest">
                      ~/profile.jpg
                    </span>
                    <span className="bg-brand text-white font-display font-black text-[10px] uppercase tracking-widest px-2 py-0.5">
                      Online
                    </span>
                  </div>

                  <div className="p-4 bg-surface-cream">
                    {profile?.profileImage?.image ? (
                      <Image
                        className="object-cover w-full aspect-square border-4 border-ink"
                        src={profile.profileImage.image}
                        width={600}
                        height={600}
                        quality={95}
                        alt={profile.profileImage.alt || profile.fullName}
                        placeholder={profile.profileImage.lqip ? "blur" : "empty"}
                        blurDataURL={profile.profileImage.lqip}
                        priority
                      />
                    ) : (
                      <div className="aspect-square w-full bg-surface-warm border-4 border-ink" />
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 space-y-4">
                  <ResumeButton resumeURL={profile?.resumeURL} />

                  <div className="grid grid-cols-2 gap-4">
                    <a
                      href={
                        profile?.resumeURL
                          ? `${profile.resumeURL}?dl=${encodeURIComponent(
                              `${profile.fullName || "Jubair-Amin"}-resume.pdf`
                            )}`
                          : "/resume.pdf"
                      }
                      className="btn-brutal-surface flex-col gap-1.5 px-4 py-4 text-xs"
                    >
                      <BiSolidDownload className="text-2xl" aria-hidden="true" />
                      <span>Download CV</span>
                    </a>

                    <a
                      href={`mailto:${profile?.email ?? "contact@jubairamin.me"}`}
                      className="btn-brutal-surface flex-col gap-1.5 px-4 py-4 text-xs"
                    >
                      <BiEnvelope className="text-2xl" aria-hidden="true" />
                      <span>Email Me</span>
                    </a>
                  </div>

                  <div className="p-4 bg-surface-warm border-4 border-ink shadow-brutal-xs text-center">
                    <p className="font-display font-black text-[10px] uppercase tracking-widest text-brand mb-1">
                      Direct Email
                    </p>
                    <p className="text-sm font-mono font-bold text-ink break-all">
                      {profile?.email ?? "contact@jubairamin.me"}
                    </p>
                  </div>
                </div>
              </ScaleIn>
            </aside>
          </div>
        </div>
      </section>

      {/* Tech Stack Band */}
      <TechStack />
    </main>
  );
}
