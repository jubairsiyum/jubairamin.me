import Image from "next/image";
import { getSkillGroups } from "@/lib/content";
import { Reveal, StaggerGroup, StaggerItem } from "@/app/animation/MotionPrimitives";

const GROUP_ACCENTS = [
  "bg-violet-600",
  "bg-indigo-600",
  "bg-amber-600",
  "bg-emerald-600",
  "bg-teal-600",
  "bg-rose-600",
];

export default function TechStack() {
  const groups = getSkillGroups();

  return (
    <section aria-labelledby="tech-stack-heading" className="space-y-8">
      <Reveal>
        <div className="pb-4 border-b-2 border-outline">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700 dark:text-indigo-300 mb-2">
            Technical Matrix
          </p>
          <h2
            id="tech-stack-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
          >
            Tools, Frameworks &amp; Infrastructure
          </h2>
          <p className="mt-2 text-base text-ink-secondary max-w-2xl">
            The production stack I rely on across Full-Stack web engineering, LAMPP/MySQL backends,
            cloud infrastructure, and AI automation pipelines.
          </p>
        </div>
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.07}>
        {groups.map((group, idx) => (
          <StaggerItem key={group.id}>
            <div className="card-surface rounded-lg overflow-hidden h-full transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--shadow-hard)]">
              <div
                className={`h-1.5 w-full ${GROUP_ACCENTS[idx % GROUP_ACCENTS.length]}`}
                aria-hidden="true"
              />
              <div className="p-6 space-y-4">
                <div className="pb-3 border-b border-line">
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {group.category}
                  </h3>
                  <p className="text-xs text-ink-muted mt-1 leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border-[1.5px] border-outline bg-canvas text-xs font-semibold text-ink hover:border-accent hover:-translate-y-0.5 transition-[transform,border-color] duration-150"
                    >
                      {skill.logo && (
                        <span className="h-4 w-4 rounded-xs bg-white p-0.5 flex items-center justify-center shrink-0">
                          <Image
                            src={skill.logo}
                            alt=""
                            width={14}
                            height={14}
                            className="h-3.5 w-3.5 object-contain"
                            unoptimized
                          />
                        </span>
                      )}
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
