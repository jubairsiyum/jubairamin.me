"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { HiOutlineX } from "react-icons/hi";
import { NAV_LINKS } from "@/app/data/navigation";

export default function MobileMenu() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const navShow = openForPath === pathname;

  useEffect(() => {
    document.body.style.overflow = navShow ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [navShow]);

  useEffect(() => {
    if (!navShow) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navShow]);

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={navShow}
        onClick={() => setOpenForPath(navShow ? null : pathname)}
        className="md:hidden h-10 w-10 rounded-md btn-secondary flex items-center justify-center cursor-pointer"
      >
        <RxHamburgerMenu className="text-lg" aria-hidden="true" />
      </button>

      {navShow && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="md:hidden fixed inset-0 z-50 bg-canvas flex flex-col overscroll-contain"
        >
          <div className="h-18 px-5 border-b-2 border-outline flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpenForPath(null)}
              className="inline-flex items-center gap-2.5"
            >
              <div className="h-9 w-9 rounded-md border-2 border-outline overflow-hidden bg-[#141418]">
                <Image
                  src="/images/profile/jubair-amin.jpg"
                  width={36}
                  height={36}
                  alt="Jubair Amin Siyum"
                  className="h-full w-full object-cover object-[50%_18%]"
                />
              </div>
              <span className="font-display font-extrabold text-base text-ink">
                Jubair Amin
              </span>
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setOpenForPath(null)}
              className="h-10 w-10 rounded-md btn-secondary flex items-center justify-center cursor-pointer"
            >
              <HiOutlineX className="text-lg" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 p-5 flex flex-col gap-3">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href || Boolean(pathname?.startsWith(`${link.href}/`));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpenForPath(null)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-4 py-3.5 rounded-md font-display text-lg font-bold border-2 transition-colors ${
                    isActive
                      ? "bg-ink text-canvas border-outline shadow-[3px_3px_0_0_var(--shadow-accent)]"
                      : "bg-surface text-ink border-outline shadow-[3px_3px_0_0_var(--shadow-hard)] hover:bg-subtle"
                  }`}
                >
                  {link.title}
                </Link>
              );
            })}

            <div className="mt-4 pt-5 border-t-2 border-outline">
              <Link
                href="/contact"
                onClick={() => setOpenForPath(null)}
                className="w-full inline-flex items-center justify-center h-12 rounded-md btn-primary font-semibold text-sm"
              >
                Start a Conversation
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
