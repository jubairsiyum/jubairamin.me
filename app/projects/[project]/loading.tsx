export default function ProjectLoading() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
      <div className="h-5 w-36 rounded-md bg-subtle" />
      <div className="space-y-3">
        <div className="h-10 w-2/3 rounded-xl bg-subtle" />
        <div className="h-5 w-1/2 rounded-lg bg-subtle" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 rounded-xl bg-surface border border-line" />
        ))}
      </div>
      <div className="aspect-[16/9] w-full rounded-2xl bg-surface border border-line" />
    </main>
  );
}
