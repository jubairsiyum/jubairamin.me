export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_340px] gap-10">
        <div>
          <div className="h-14 w-3/4 bg-surface-cream border-4 border-ink mb-6 animate-pulse" />
          <div className="w-full aspect-[16/9] bg-surface-warm border-4 border-ink shadow-brutal mb-8 animate-pulse" />
          <div className="space-y-4">
            <div className="h-5 w-full bg-surface-warm border-2 border-ink animate-pulse" />
            <div className="h-5 w-5/6 bg-surface-warm border-2 border-ink animate-pulse" />
            <div className="h-5 w-4/6 bg-surface-warm border-2 border-ink animate-pulse" />
          </div>
        </div>
        <div className="space-y-6">
          <div className="h-36 bg-surface-warm border-4 border-ink shadow-brutal-sm animate-pulse" />
          <div className="h-44 bg-surface-cream border-4 border-ink shadow-brutal-sm animate-pulse" />
        </div>
      </div>
    </div>
  );
}
