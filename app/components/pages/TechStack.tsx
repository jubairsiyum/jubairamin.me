import Image from "next/image";
import { getSkillGroups } from "@/lib/content";

export default function TechStack() {
  const groups = getSkillGroups();

  return (
    <section aria-labelledby="tech-stack-heading" className="space-y-8">
      <div className="pb-4 border-b-2 border-outline">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-2">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group) => (
          <div key={group.id} className="card-surface rounded-lg p-6 space-y-4">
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
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm border-[1.5px] border-outline bg-canvas text-xs font-semibold text-ink"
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
        ))}
      </div>
    </section>
  );
}
