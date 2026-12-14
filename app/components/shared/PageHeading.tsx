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
    <header className="mb-12 pb-8 border-b-2 border-outline">
      {eyebrow && (
        <span className="inline-block px-2.5 py-1 rounded-sm border-2 border-outline bg-accent-soft font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-4 shadow-[2px_2px_0_0_var(--shadow-hard)]">
          {eyebrow}
        </span>
      )}
      <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-ink leading-[1.08] max-w-3xl">
        {title}
      </h1>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
      {children}
    </header>
  );
}
