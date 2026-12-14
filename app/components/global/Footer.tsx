import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.png";
import UnmountStudio from "./Unmount";
import { NAV_LINKS } from "@/app/data/navigation";

const CONNECT_LINKS = [
  { label: "GitHub", href: "https://github.com/jubairsiyum" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jubair-siyum/" },
  { label: "X / Twitter", href: "https://x.com/jubair_siyum" },
  { label: "GitLab", href: "https://gitlab.com/jubairsiyum" },
];

export default function Footer() {
  return (
    <UnmountStudio>
      <footer className="border-t-8 border-ink bg-surface-warm pt-16 sm:pt-20 pb-10 relative">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
            {/* Brand & Bio */}
            <div className="md:col-span-2">
              <Link
                href="/"
                className="inline-flex items-center gap-3 font-display font-black text-3xl tracking-tighter text-ink hover:text-brand transition-colors duration-150 mb-8"
                translate="no"
              >
                <span className="w-12 h-12 border-4 border-ink bg-surface-cream shadow-brutal-xs overflow-hidden inline-flex shrink-0">
                  <Image
                    src={Logo}
                    width={48}
                    height={48}
                    alt="Jubair Amin logo"
                    className="w-full h-full object-cover"
                  />
                </span>
                <span className="uppercase">
                  JUBAIR AMIN<span className="text-brand">.</span>
                </span>
              </Link>
              <p className="max-w-md text-base sm:text-lg text-ink font-bold border-l-8 border-brand pl-6 leading-relaxed">
                Backend-focused software developer crafting scalable APIs,
                high-performance databases, and reliable web platforms that hold
                up in production.
              </p>
            </div>

            {/* Explore */}
            <div>
              <h2 className="font-display font-black text-ink uppercase tracking-widest text-sm mb-6 border-b-4 border-ink inline-block pb-1">
                Explore
              </h2>
              <ul className="space-y-2.5">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-display font-bold text-ink hover:text-surface hover:bg-ink px-3 py-1.5 -ml-3 transition-colors duration-150 inline-block uppercase text-sm border-2 border-transparent hover:border-ink"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h2 className="font-display font-black text-ink uppercase tracking-widest text-sm mb-6 border-b-4 border-ink inline-block pb-1">
                Connect
              </h2>
              <ul className="space-y-2.5">
                {CONNECT_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display font-bold text-ink hover:text-surface hover:bg-ink px-3 py-1.5 -ml-3 transition-colors duration-150 inline-block uppercase text-sm border-2 border-transparent hover:border-ink"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t-4 border-ink pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="font-display font-black uppercase text-xs tracking-widest text-ink">
              &copy; {new Date().getFullYear()} JUBAIR AMIN. ALL RIGHTS RESERVED.
            </p>

            <div className="font-display font-black text-xs uppercase tracking-widest border-4 border-ink px-5 py-2.5 shadow-brutal-xs bg-brand text-white">
              Engineered for Production Scale
            </div>
          </div>
        </div>
      </footer>
    </UnmountStudio>
  );
}
