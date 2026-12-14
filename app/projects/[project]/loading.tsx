export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="h-10 w-36 bg-surface-warm border-4 border-ink mb-8 animate-pulse" />
      <div className="h-14 w-2/3 bg-surface-cream border-4 border-ink mb-6 animate-pulse" />
      <div className="w-full aspect-[16/9] bg-surface-warm border-4 border-ink shadow-brutal mb-10 animate-pulse" />
      <div className="space-y-4">
        <div className="h-5 w-full bg-surface-warm border-2 border-ink animate-pulse" />
        <div className="h-5 w-5/6 bg-surface-warm border-2 border-ink animate-pulse" />
        <div className="h-5 w-2/3 bg-surface-warm border-2 border-ink animate-pulse" />
      </div>
    </div>
  );
}
