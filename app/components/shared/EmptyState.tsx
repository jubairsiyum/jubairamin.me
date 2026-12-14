interface EmptyStateProps {
  value?: string;
  title?: string;
  message?: string;
}

export default function EmptyState({ value, title, message }: EmptyStateProps) {
  return (
    <div className="w-full rounded-lg border-2 border-dashed border-outline bg-surface px-6 py-14 text-center">
      <h3 className="font-display text-lg font-extrabold text-ink mb-2">
        {title ?? `No ${value ?? "items"} found`}
      </h3>
      <p className="text-sm text-ink-secondary max-w-md mx-auto leading-relaxed">
        {message ??
          "There are no matching entries right now. Try adjusting your filter or check back soon."}
      </p>
    </div>
  );
}
