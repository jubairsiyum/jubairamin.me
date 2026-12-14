"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/app/data/navigation";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden md:flex items-center">
      <ul className="flex items-center gap-1 p-1 rounded-md border-2 border-outline bg-surface shadow-[3px_3px_0_0_var(--shadow-hard)]">
        {NAV_LINKS.map((link) => {
          const isActive =
            pathname === link.href || Boolean(pathname?.startsWith(`${link.href}/`));

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex items-center px-3.5 py-1.5 rounded-[4px] text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-ink text-canvas"
                    : "text-ink-secondary hover:text-ink hover:bg-subtle"
                }`}
              >
                {link.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
