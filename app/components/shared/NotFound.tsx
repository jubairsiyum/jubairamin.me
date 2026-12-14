import Link from "next/link";
import { BiLeftArrowAlt } from "react-icons/bi";

interface NotFoundProps {
  title: string;
  description: string;
  backHref?: string;
  backLabel?: string;
}

export default function NotFoundComponent({
  title,
  description,
  backHref = "/",
  backLabel = "Back to Home",
}: NotFoundProps) {
  return (
    <main className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-24">
      <div className="card-surface rounded-lg p-8 sm:p-12 text-center space-y-5">
        <span className="inline-block px-2.5 py-1 rounded-sm border-2 border-outline bg-accent-soft font-mono text-xs font-bold uppercase tracking-widest text-accent">
          404 — Page Not Found
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {title}
        </h1>
        <p className="text-base text-ink-secondary max-w-lg mx-auto leading-relaxed">
          {description}
        </p>
        <div className="pt-2">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md btn-primary text-sm font-bold"
          >
            <BiLeftArrowAlt className="text-lg" aria-hidden="true" />
            <span>{backLabel}</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
