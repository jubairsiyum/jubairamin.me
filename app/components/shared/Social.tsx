import { socialLinks } from "../../data/social";

const PROFESSIONAL_NAMES = new Set(["GitHub", "Linkedin", "X", "Stackoverflow", "Gitlab"]);

export default function Social({
  type = "social",
  limit,
  professionalOnly = false,
}: {
  type?: string;
  limit?: number;
  professionalOnly?: boolean;
}) {
  const filtered = socialLinks.filter(
    (item) =>
      item.status === type &&
      (!professionalOnly || PROFESSIONAL_NAMES.has(item.name))
  );
  const visible = limit ? filtered.slice(0, limit) : filtered;

  return (
    <ul className="flex flex-wrap items-center gap-2">
      {visible.map((item) => (
        <li key={item.id}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] sm:min-h-[38px] px-3.5 rounded-md border-2 border-outline bg-surface text-xs font-bold text-ink hover:bg-ink hover:text-canvas hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--shadow-accent)] shadow-[2px_2px_0_0_var(--shadow-hard)] pressable"
          >
            <item.icon className="text-base" aria-hidden="true" />
            <span>{item.name}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
