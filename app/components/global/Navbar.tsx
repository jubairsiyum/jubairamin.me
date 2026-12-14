import Image from "next/image";
import Link from "next/link";
import { ScrollProgressBar } from "@/app/animation/MotionPrimitives";
import Theme from "./Theme";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";

export default function Navbar() {
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b-2 border-outline bg-canvas/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Jubair Amin Siyum — Home"
            className="inline-flex items-center gap-3 group"
          >
            <div className="h-10 w-10 rounded-md border-2 border-outline bg-[#141418] overflow-hidden shrink-0 shadow-[2px_2px_0_0_var(--shadow-hard)] group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[3px_3px_0_0_var(--shadow-accent)] transition-[transform,box-shadow] duration-150">
              <Image
                src="/images/profile/jubair-amin.jpg"
                width={40}
                height={40}
                alt="Jubair Amin Siyum"
                className="h-full w-full object-cover object-[50%_18%] group-hover:scale-105 transition-transform duration-200"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-[16px] tracking-tight text-ink group-hover:text-accent transition-colors">
                Jubair Amin
              </span>
              <span className="text-[11px] font-mono text-ink-muted mt-1 hidden sm:inline">
                Full-Stack • LAMPP • AI
              </span>
            </div>
          </Link>

          <NavLinks />

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-md btn-primary text-sm font-semibold"
            >
              Let&apos;s Talk
            </Link>
            <Theme />
            <MobileMenu />
          </div>
        </div>
      </header>
      <ScrollProgressBar />
    </>
  );
}
