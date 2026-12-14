export default function TilLoading() {
  return (
    <main className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse motion-reduce:animate-none">
      <div className="h-6 w-36 rounded-sm border-2 border-outline bg-subtle" />
      <div className="card-surface rounded-lg p-7 space-y-3">
        <div className="h-10 w-3/4 rounded-md bg-subtle" />
        <div className="h-5 w-1/2 rounded-sm bg-subtle" />
      </div>
      <div className="h-64 w-full rounded-lg card-surface" />
    </main>
  );
}
