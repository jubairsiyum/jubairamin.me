export default function BlogPostLoading() {
  return (
    <main className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
      <div className="h-5 w-32 rounded-md bg-subtle" />
      <div className="space-y-3 max-w-2xl">
        <div className="h-10 w-5/6 rounded-xl bg-subtle" />
        <div className="h-5 w-2/3 rounded-lg bg-subtle" />
      </div>
      <div className="space-y-4 max-w-2xl pt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-full rounded bg-subtle" />
        ))}
      </div>
    </main>
  );
}
