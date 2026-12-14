import { socialLinks } from "../../data/social";

export default function Social({
  type = "social",
  limit,
}: {
  type?: string;
  limit?: number;
}) {
  const filtered = socialLinks.filter((item) => item.status === type);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {visible.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-md border-2 border-outline bg-surface text-xs font-semibold text-ink hover:bg-ink hover:text-canvas shadow-[2px_2px_0_0_var(--shadow-hard)] transition-colors"
          >
            <item.icon className="text-base" aria-hidden="true" />
            <span>{item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
