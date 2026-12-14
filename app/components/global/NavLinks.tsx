"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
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
            <li key={link.href} className="relative">
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 inline-flex items-center px-3.5 py-1.5 rounded-[4px] text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? "text-canvas"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-[4px] bg-ink"
                  />
                )}
                {link.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
