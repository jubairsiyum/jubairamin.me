import Image from "next/image";
import duckImage from "@/public/searching-duck.gif";

type stateType = {
  value?: string;
  icon?: React.ReactNode;
  title?: string;
  message?: string;
};

export default function EmptyState({ value, title, icon, message }: stateType) {
  return (
    <div className="w-full flex flex-col items-center text-center bg-surface-cream border-4 border-ink shadow-brutal px-6 py-12">
      <div className="mb-6 w-20 h-20 border-4 border-ink bg-surface flex items-center justify-center text-4xl text-ink shadow-brutal-xs">
        {icon || (
          <Image
            width={64}
            height={64}
            src={duckImage}
            alt="Searching illustration"
          />
        )}
      </div>
      <h3 className="font-display font-black uppercase tracking-tight text-2xl text-ink mb-3">
        {title ?? `No ${value} Found`}
      </h3>
      <p className="text-sm sm:text-base text-muted font-medium max-w-md">
        {message ??
          `There are no ${
            value ? value.toLowerCase() : "items"
          } available at this time. Check back soon.`}
      </p>
    </div>
  );
}
