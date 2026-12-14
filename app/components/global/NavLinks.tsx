"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/app/data/navigation";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
      {NAV_LINKS.map((link) => {
        const isActive =
          pathname === link.href || pathname.startsWith(`${link.href}/`);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative font-display font-black text-sm uppercase tracking-widest px-4 py-2 transition-colors duration-150 ${
              isActive
                ? "text-brand"
                : "text-ink hover:text-brand"
            }`}
          >
            {link.title}
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute left-4 right-4 bottom-0.5 h-1 bg-brand"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
