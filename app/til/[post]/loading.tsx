export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="h-10 w-44 bg-surface-warm border-4 border-ink mb-8 animate-pulse" />
      <div className="h-52 w-full bg-surface-cream border-4 border-ink shadow-brutal mb-8 animate-pulse" />
      <div className="space-y-4">
        <div className="h-5 w-full bg-surface-warm border-2 border-ink animate-pulse" />
        <div className="h-5 w-5/6 bg-surface-warm border-2 border-ink animate-pulse" />
        <div className="h-5 w-3/4 bg-surface-warm border-2 border-ink animate-pulse" />
      </div>
    </div>
  );
}
