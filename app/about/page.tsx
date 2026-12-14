import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BiEnvelope, BiMap, BiBriefcase, BiAward, BiBookOpen } from "react-icons/bi";
import { getProfile } from "@/lib/content";
import { Reveal, StaggerGroup, StaggerItem } from "@/app/animation/MotionPrimitives";
import PageHeading from "../components/shared/PageHeading";
import ResumeButton from "../components/shared/ResumeButton";
import Social from "../components/shared/Social";
import TechStack from "../components/pages/TechStack";
import Job from "../components/pages/Job";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Jubair Amin Siyum, Tech Lead at Endow Corporation (Tech, Education & Travel), specializing in Laravel, Full-Stack Engineering, MySQL, Cloud DevOps, and AI Automation.",
};

export default function AboutPage() {
  const profile = getProfile();

  return (
    <main className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 space-y-16 sm:space-y-20">
      <div>
        <PageHeading
          eyebrow="About"
          title={`Hi, I'm ${profile.fullName}.`}
          description={profile.headline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Narrative Bio */}
          <StaggerGroup
            immediate
            delayChildren={0.1}
            staggerDelay={0.07}
            className="lg:col-span-7 min-w-0 space-y-5 text-base text-ink-secondary leading-[1.8]"
          >
            {profile.fullBio.map((paragraph, idx) => (
              <StaggerItem key={idx}>
                <p>{paragraph}</p>
              </StaggerItem>
            ))}

            <StaggerItem className="pt-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-muted mb-3">
                Connect across the web
              </p>
              <Social type="social" />
            </StaggerItem>
          </StaggerGroup>

          {/* Native 3:4 Studio Portrait & Quick Info Sidebar */}
          <aside className="lg:col-span-5 min-w-0">
            <Reveal immediate direction="left" distance={20} delay={0.12}>
              <div className="card-surface rounded-lg overflow-hidden group">
                <div className="relative aspect-[3/4] w-full bg-[#18191d] border-b-2 border-outline overflow-hidden">
                  <Image
                    src={profile.profileImage.src}
                    alt={profile.profileImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover object-[50%_15%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    priority
                  />
                </div>

                <div className="p-5 space-y-5">
                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-start gap-2.5 text-ink-secondary">
                      <BiBriefcase className="text-base text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-ink">{profile.role}</strong> at{" "}
                        <a
                          href={profile.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink font-semibold underline decoration-accent/50 hover:text-accent transition-colors"
                        >
                          {profile.company}
                        </a>
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-ink-secondary">
                      <BiMap className="text-base text-accent shrink-0" aria-hidden="true" />
                      <span>
                        {profile.location} ({profile.timezone})
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5 text-ink-secondary">
                      <BiEnvelope className="text-base text-accent shrink-0" aria-hidden="true" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-ink font-mono font-semibold hover:text-accent transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <div className="pt-4 border-t-2 border-line space-y-3">
                    <ResumeButton />
                    <Link
                      href="/contact"
                      className="w-full inline-flex items-center justify-center h-11 px-4 rounded-md btn-secondary text-sm font-semibold"
                    >
                      Schedule a Conversation
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>

      {/* Technical Stack Matrix */}
      <TechStack />

      {/* Complete Work & Community Leadership Timeline */}
      <Job includeLeadership={true} />

      {/* Education & Certifications */}
      <StaggerGroup
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        staggerDelay={0.1}
      >
        <StaggerItem>
          <div className="card-surface rounded-lg p-6 space-y-5 h-full">
            <div className="flex items-center gap-2.5 pb-3 border-b-2 border-outline">
              <BiBookOpen className="text-xl text-accent" aria-hidden="true" />
              <h2 className="font-display text-xl font-extrabold text-ink">
                Education
              </h2>
            </div>

            <div className="space-y-5">
              {profile.education.map((edu) => (
                <div
                  key={edu.degree}
                  className="pb-5 last:pb-0 border-b last:border-b-0 border-line space-y-1"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {edu.degree}
                    </h3>
                    <span className="font-mono text-xs font-semibold text-ink-muted shrink-0 tabular-nums">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-ink-secondary">
                    {edu.institution} • {edu.location}
                  </p>
                  <p className="text-sm text-ink-muted leading-relaxed pt-1">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </StaggerItem>

        <StaggerItem>
          <div className="card-surface rounded-lg p-6 space-y-5 h-full">
            <div className="flex items-center gap-2.5 pb-3 border-b-2 border-outline">
              <BiAward className="text-xl text-accent" aria-hidden="true" />
              <h2 className="font-display text-xl font-extrabold text-ink">
                Certifications
              </h2>
            </div>

            <div className="space-y-5">
              {profile.certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="pb-5 last:pb-0 border-b last:border-b-0 border-line space-y-1"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      {cert.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-sm bg-subtle border border-outline font-mono text-xs font-semibold text-ink shrink-0">
                      {cert.issuer}
                    </span>
                  </div>
                  <p className="text-sm text-ink-muted leading-relaxed pt-1">
                    {cert.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </StaggerItem>
      </StaggerGroup>
    </main>
  );
}
