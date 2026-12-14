"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { RxHamburgerMenu } from "react-icons/rx";
import { HiOutlineX } from "react-icons/hi";
import { BiEnvelope, BiRightArrowAlt } from "react-icons/bi";
import { NAV_LINKS } from "@/app/data/navigation";
import { socialLinks } from "@/app/data/social";

const emptySubscribe = () => () => {};

const SIDEBAR_LINKS = [
  { title: "Home", href: "/" },
  ...NAV_LINKS,
] as const;

export default function MobileMenu() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const navShow = openForPath === pathname;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!navShow) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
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

  const closeMenu = () => setOpenForPath(null);
  const quickSocials = socialLinks.filter((s) =>
    ["GitHub", "LinkedIn", "X"].includes(s.name)
  );

  return (
    <>
      <button
        type="button"
        aria-label={navShow ? "Close navigation sidebar" : "Open navigation sidebar"}
        aria-expanded={navShow}
        aria-controls="mobile-sidebar-nav"
        onClick={() => setOpenForPath(navShow ? null : pathname)}
        className="md:hidden h-10 w-10 rounded-md btn-secondary flex items-center justify-center cursor-pointer"
      >
        {navShow ? (
          <HiOutlineX className="text-lg" aria-hidden="true" />
        ) : (
          <RxHamburgerMenu className="text-lg" aria-hidden="true" />
        )}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {navShow && (
              <div className="md:hidden fixed inset-0 z-[120]">
                {/* Backdrop */}
                <motion.div
                  key="mobile-sidebar-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  onClick={closeMenu}
                  aria-hidden="true"
                  className="fixed inset-0 bg-black/65 backdrop-blur-xs"
                />

                {/* Slide-over Sidebar Drawer */}
                <motion.aside
                  key="mobile-sidebar-panel"
                  id="mobile-sidebar-nav"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Mobile navigation sidebar"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed top-0 right-0 bottom-0 w-[84vw] max-w-[320px] h-dvh bg-canvas border-l-2 border-outline shadow-[-8px_0_0_0_var(--shadow-hard)] flex flex-col overscroll-contain"
                >
                  {/* Sidebar Header */}
                  <div className="px-5 py-4 border-b-2 border-outline bg-surface flex items-center justify-between gap-3 shrink-0">
                    <Link
                      href="/"
                      onClick={closeMenu}
                      className="inline-flex items-center gap-2.5 min-w-0"
                    >
                      <div className="h-10 w-10 rounded-md border-2 border-outline overflow-hidden bg-[#18191d] shrink-0 shadow-[2px_2px_0_0_var(--shadow-hard)]">
                        <Image
                          src="/images/profile/jubair-amin.jpg"
                          width={40}
                          height={40}
                          alt="Jubair Amin Siyum"
                          className="h-full w-full object-cover object-[50%_18%]"
                        />
                      </div>
                      <div className="min-w-0 leading-tight">
                        <p className="font-display font-extrabold text-sm text-ink truncate">
                          Jubair Amin
                        </p>
                        <p className="font-mono text-xs text-ink-muted truncate mt-0.5">
                          Laravel • Next.js • AI
                        </p>
                      </div>
                    </Link>

                    <button
                      type="button"
                      aria-label="Close navigation sidebar"
                      onClick={closeMenu}
                      className="h-10 w-10 rounded-md btn-secondary flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <HiOutlineX className="text-lg" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Scrollable Sidebar Links */}
                  <nav
                    aria-label="Mobile menu"
                    className="flex-1 overflow-y-auto px-4 py-5 space-y-2.5"
                  >
                    <p className="px-1 font-mono text-xs font-bold uppercase tracking-widest text-ink-muted mb-2">
                      Navigation
                    </p>
                    {SIDEBAR_LINKS.map((link, idx) => {
                      const isActive =
                        link.href === "/"
                          ? pathname === "/"
                          : pathname === link.href ||
                            Boolean(pathname?.startsWith(`${link.href}/`));

                      return (
                        <motion.div
                          key={link.href}
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: 0.04 + idx * 0.035,
                            duration: 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <Link
                            href={link.href}
                            onClick={closeMenu}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex items-center justify-between gap-3 px-3.5 py-3 rounded-md border-2 transition-[transform,box-shadow,background-color] duration-150 ${
                              isActive
                                ? "bg-ink text-canvas border-outline shadow-[3px_3px_0_0_var(--shadow-accent)]"
                                : "bg-surface text-ink border-outline shadow-[3px_3px_0_0_var(--shadow-hard)] hover:bg-subtle active:translate-x-0.5 active:translate-y-0.5"
                            }`}
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span
                                className={`font-mono text-xs font-bold tabular-nums ${
                                  isActive ? "text-accent" : "text-ink-muted"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="font-display text-base font-bold truncate">
                                {link.title}
                              </span>
                            </span>
                            <BiRightArrowAlt
                              className={`text-lg shrink-0 ${
                                isActive ? "text-canvas" : "text-ink-muted"
                              }`}
                              aria-hidden="true"
                            />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>

                  {/* Pinned Sidebar Footer */}
                  <div className="px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t-2 border-outline bg-surface space-y-3 shrink-0">
                    <Link
                      href="/contact"
                      onClick={closeMenu}
                      className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-md btn-primary font-bold text-sm"
                    >
                      <BiEnvelope className="text-base" aria-hidden="true" />
                      <span>Hire Me</span>
                    </Link>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <a
                        href="mailto:hi@jubairamin.pro"
                        className="font-mono text-xs font-semibold text-ink-secondary hover:text-accent truncate transition-colors"
                      >
                        hi@jubairamin.pro
                      </a>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {quickSocials.map((item) => (
                          <a
                            key={item.id}
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.name}
                            className="h-9 w-9 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas flex items-center justify-center transition-colors"
                          >
                            <item.icon className="text-base" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
