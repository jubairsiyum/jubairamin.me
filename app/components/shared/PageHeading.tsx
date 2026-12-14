import { Reveal } from "@/app/animation/MotionPrimitives";

interface PageHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export default function PageHeading({
  eyebrow,
  title,
  description,
  children,
}: PageHeadingProps) {
  return (
    <header className="mb-8 sm:mb-12 rounded-lg border-2 border-outline band-header p-5 sm:p-9 shadow-[5px_5px_0_0_var(--shadow-hard)] relative overflow-hidden w-full min-w-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-editorial-grid opacity-50"
      />
      <div className="relative">
        {eyebrow && (
          <Reveal immediate direction="up" distance={10} duration={0.3}>
            <span className="inline-block px-2.5 py-1 rounded-sm border-2 border-outline bg-surface font-mono text-xs font-bold uppercase tracking-widest text-accent mb-4 shadow-[2px_2px_0_0_var(--shadow-hard)]">
              {eyebrow}
            </span>
          </Reveal>
        )}
        <Reveal immediate direction="up" distance={14} delay={0.05} duration={0.38}>
          <h1 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-ink leading-[1.1] max-w-3xl break-words">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal immediate direction="up" distance={14} delay={0.11} duration={0.38}>
            <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
              {description}
            </p>
          </Reveal>
        )}
        {children}
      </div>
    </header>
  );
}
