import Image from "next/image";
import { FadeIn } from "@/app/animation/FadeIn";
import stackData from "@/app/about/stack.json";

const CATEGORY_TINTS = [
  "bg-surface-cream",
  "bg-surface-sky",
  "bg-surface-mint",
  "bg-surface-lavender",
  "bg-surface-lime",
  "bg-surface-warm",
];

export default function TechStack() {
  return (
    <section className="py-20 sm:py-28 bg-surface-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <div className="mb-14 border-b-4 border-ink pb-8">
            <div className="inline-block bg-ink text-surface px-4 py-1.5 font-display font-black uppercase tracking-widest text-xs border-4 border-ink shadow-brutal-brand-sm -rotate-1 mb-5">
              Tech Stack
            </div>
            <h2 className="font-display font-black uppercase tracking-tighter text-4xl sm:text-6xl leading-[0.9] text-ink mb-4">
              Development <span className="text-brand">Arsenal</span>
            </h2>
            <p className="text-muted font-bold text-sm sm:text-base uppercase tracking-wider max-w-2xl">
              Technologies, frameworks, and tools powering my daily workflow.
            </p>
          </div>
        </FadeIn>

        <div className="space-y-12">
          {stackData.map((category, idx) => (
            <FadeIn key={category.category} delay={0.05 * idx}>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-4 h-4 bg-brand border-2 border-ink shrink-0" aria-hidden="true" />
                  <h3 className="font-display font-black uppercase tracking-tight text-2xl sm:text-3xl text-ink">
                    {category.category}
                  </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group bg-surface-elevated border-4 border-ink p-4 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal transition-[transform,box-shadow] duration-150 flex flex-col items-center gap-3"
                    >
                      <div
                        className={`w-14 h-14 ${CATEGORY_TINTS[idx % CATEGORY_TINTS.length]} border-2 border-ink flex items-center justify-center p-2.5`}
                      >
                        <Image
                          src={skill.logo}
                          alt={`${skill.name} logo`}
                          width={36}
                          height={36}
                          className="w-9 h-9 object-contain group-hover:scale-110 transition-transform duration-150"
                        />
                      </div>
                      <span
                        className="font-display font-black text-xs sm:text-sm uppercase tracking-wider text-center text-ink"
                        translate="no"
                      >
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
