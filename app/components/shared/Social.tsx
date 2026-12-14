import { socialLinks } from "../../data/social";
import RefLink from "./RefLink";

export default function Social({ type }: { type: "social" | "publication" }) {
  const items = socialLinks.filter((item) => item.status === type);
  if (items.length === 0) return null;

  return (
    <ul className="flex items-center flex-wrap gap-3 my-6">
      {items.map((value) => (
        <li key={value.id}>
          <RefLink
            href={value.url}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-surface-elevated text-ink border-2 border-ink shadow-brutal-xs font-display font-black text-xs uppercase tracking-wider hover:bg-brand hover:text-white hover:-translate-y-0.5 transition-[transform,background-color,color] duration-150"
          >
            <value.icon className="shrink-0 h-4 w-4" aria-hidden="true" />
            <span>{value.name}</span>
          </RefLink>
        </li>
      ))}
    </ul>
  );
}
