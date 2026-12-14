"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/app/data/navigation";

export default function MobileMenu() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const navShow = openForPath === pathname;

  const onToggleNav = () => {
    setOpenForPath((current) => (current === pathname ? null : pathname));
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && navShow) {
        setOpenForPath(null);
      }
    };

    if (navShow) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [navShow]);

  return (
    <>
      <button
        type="button"
        aria-label={navShow ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={navShow}
        aria-controls="mobile-nav-drawer"
        onClick={onToggleNav}
        className="md:hidden w-11 h-11 flex items-center justify-center border-4 border-ink bg-surface text-ink hover:bg-brand hover:text-white shadow-brutal-xs transition-colors duration-150 cursor-pointer"
      >
        {navShow ? (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="square"
              strokeLinejoin="miter"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        ) : (
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="square"
              strokeLinejoin="miter"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>

      {navShow && (
        <>
          <div
            className="md:hidden fixed inset-0 top-20 z-40 bg-black/50"
            onClick={() => setOpenForPath(null)}
            aria-hidden="true"
          />
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="md:hidden fixed inset-x-0 top-20 z-50 bg-surface border-b-8 border-ink px-4 sm:px-6 py-6 shadow-brutal-lg overscroll-contain max-h-[calc(100dvh-5rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`px-4 py-3 font-display font-black text-base uppercase tracking-widest border-4 transition-colors duration-150 ${
                      isActive
                        ? "bg-brand text-white border-ink shadow-brutal-xs"
                        : "bg-surface text-ink border-transparent hover:bg-brand hover:text-white hover:border-ink"
                    }`}
                  >
                    {link.title}
                  </Link>
                );
              })}

              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="btn-brutal-primary mt-4 px-6 py-4 text-sm w-full"
              >
                Hire Me
              </Link>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
