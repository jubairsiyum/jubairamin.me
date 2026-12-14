export default function TilLoading() {
  return (
    <main className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-16 space-y-8 animate-pulse">
      <div className="h-5 w-36 rounded-md bg-subtle" />
      <div className="space-y-3">
        <div className="h-10 w-3/4 rounded-xl bg-subtle" />
        <div className="h-5 w-1/2 rounded-lg bg-subtle" />
      </div>
      <div className="h-64 w-full rounded-2xl bg-surface border border-line" />
    </main>
  );
}
