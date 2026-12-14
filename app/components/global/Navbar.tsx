import Image from "next/image";
import Link from "next/link";
import Logo from "@/public/logo.png";
import Theme from "./Theme";
import UnmountStudio from "./Unmount";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <UnmountStudio>
      <header className="sticky top-0 z-50 border-b-4 border-ink bg-surface">
        <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20 mx-auto">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 font-display font-black text-xl sm:text-2xl tracking-tighter text-ink hover:text-brand transition-colors duration-150 shrink-0"
              translate="no"
            >
              <span className="relative flex items-center justify-center w-10 h-10 border-4 border-ink bg-surface-cream shadow-brutal-xs overflow-hidden shrink-0">
                <Image
                  src={Logo}
                  width={40}
                  height={40}
                  alt="Jubair Amin logo"
                  className="w-full h-full object-cover"
                  priority
                />
              </span>
              <span className="uppercase">
                JUBAIR<span className="text-brand">.</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <NavLinks />

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Theme />
              <Link
                href="/contact"
                className="btn-brutal-primary hidden sm:inline-flex px-5 py-2.5 text-xs"
              >
                Hire Me
              </Link>
              <MobileMenu />
            </div>
          </div>
        </div>
      </header>
    </UnmountStudio>
  );
}
