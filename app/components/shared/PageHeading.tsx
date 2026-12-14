import { FadeIn } from "@/app/animation/FadeIn";

type HeadingType = {
  title: string;
  eyebrow?: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHeading({
  title,
  eyebrow,
  description,
  children,
}: HeadingType) {
  return (
    <header className="mb-12 sm:mb-16">
      <FadeIn>
        {eyebrow && (
          <div className="inline-flex items-center gap-2 bg-ink text-surface px-4 py-1.5 font-display font-black uppercase tracking-widest text-xs border-4 border-ink shadow-brutal-brand-sm -rotate-1 mb-6">
            {eyebrow}
          </div>
        )}
        <h1 className="font-display font-black uppercase tracking-tighter text-4xl sm:text-6xl lg:text-7xl leading-[0.9] text-ink max-w-4xl">
          {title}
          <span className="text-brand">.</span>
        </h1>
        <div className="flex items-center gap-3 mt-5 mb-6" aria-hidden="true">
          <div className="h-2 bg-ink w-20" />
          <div className="h-2 bg-brand w-8" />
        </div>
        {description && (
          <p className="max-w-3xl text-base sm:text-lg text-muted font-medium leading-relaxed border-l-4 border-ink pl-5">
            {description}
          </p>
        )}
        {children}
      </FadeIn>
    </header>
  );
}
