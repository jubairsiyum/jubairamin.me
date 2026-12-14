export default function BlogPostLoading() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse motion-reduce:animate-none">
      <div className="h-6 w-36 rounded-sm border-2 border-outline bg-subtle" />
      <div className="card-surface rounded-lg p-8 space-y-4 max-w-3xl">
        <div className="h-10 w-5/6 rounded-md bg-subtle" />
        <div className="h-5 w-2/3 rounded-sm bg-subtle" />
      </div>
      <div className="space-y-4 max-w-3xl pt-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-full rounded-sm bg-subtle" />
        ))}
      </div>
    </main>
  );
}
