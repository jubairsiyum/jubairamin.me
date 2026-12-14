import Link from "next/link";

export default function Buymeacoffee() {
  return (
    <div className="flex items-center lg:flex-row flex-col justify-between gap-4 bg-surface-cream border-4 border-ink shadow-brutal p-6">
      <div>
        <h4 className="font-display font-black uppercase text-xl text-ink">
          Enjoyed this article?
        </h4>
        <p className="text-sm text-muted font-medium mt-1">
          Share it with a teammate or reach out to collaborate on your next
          project.
        </p>
      </div>
      <Link href="/contact" className="btn-brutal-primary px-6 py-3 text-xs shrink-0">
        Get in Touch
      </Link>
    </div>
  );
}
