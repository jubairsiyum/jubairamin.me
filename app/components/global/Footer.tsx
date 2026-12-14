import Link from "next/link";
import { NAV_LINKS } from "@/app/data/navigation";
import { socialLinks } from "@/app/data/social";
import { getProfile } from "@/lib/content";

export default function Footer() {
  const profile = getProfile();
  const primarySocials = socialLinks.slice(0, 6);

  return (
    <footer className="mt-24 border-t-2 border-outline bg-surface">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b-2 border-outline">
          <div className="md:col-span-5 space-y-3">
            <Link
              href="/"
              className="font-display text-xl font-extrabold tracking-tight text-ink hover:text-accent transition-colors inline-block"
            >
              {profile.fullName}
            </Link>
            <p className="text-sm text-ink-secondary leading-relaxed max-w-sm">
              {profile.subheadline}
            </p>
            <div className="pt-1 inline-flex items-center gap-2 px-3 py-1 rounded-md border-2 border-outline bg-canvas text-xs font-mono text-ink">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>{profile.location} • {profile.timezone}</span>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-ink-muted">
              Navigation
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-ink-secondary hover:text-accent transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-ink-muted">
              Direct Connect
            </h3>
            <p className="text-sm">
              <a
                href={`mailto:${profile.email}`}
                className="font-mono font-semibold text-ink hover:text-accent transition-colors"
              >
                {profile.email}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {primarySocials.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  title={item.name}
                  className="h-9 w-9 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas shadow-[2px_2px_0_0_var(--shadow-hard)] flex items-center justify-center transition-colors"
                >
                  <item.icon className="text-lg" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p className="font-medium text-ink-secondary">
            © {new Date().getFullYear()} {profile.fullName}. Engineered with Next.js &amp; TypeScript.
          </p>
          <p className="font-mono uppercase tracking-wider">
            Full-Stack • LAMPP • MySQL • Cloud • AI
          </p>
        </div>
      </div>
    </footer>
  );
}
