export default function ProjectLoading() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse motion-reduce:animate-none">
      <div className="h-6 w-40 rounded-sm border-2 border-outline bg-subtle" />
      <div className="space-y-3">
        <div className="h-11 w-2/3 rounded-md border-2 border-outline bg-subtle" />
        <div className="h-5 w-1/2 rounded-sm bg-subtle" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-20 rounded-md card-surface" />
        ))}
      </div>
      <div className="aspect-[16/9] w-full rounded-lg card-surface" />
    </main>
  );
}
