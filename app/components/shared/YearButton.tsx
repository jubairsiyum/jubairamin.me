import { MouseEventHandler } from "react";

export default function YearButton({
  year,
  currentYear,
  onClick,
}: {
  year: number;
  currentYear: number | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const isSelected = year === currentYear;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isSelected}
      className={`text-center px-3 py-1.5 border-2 border-ink text-xs font-display font-black uppercase tracking-wider tabular-nums transition-[transform,background-color,color] duration-150 cursor-pointer ${
        isSelected
          ? "bg-brand text-white shadow-brutal-xs -translate-y-0.5"
          : "bg-surface text-ink hover:bg-ink hover:text-surface"
      }`}
      title={`View graph for ${year}`}
    >
      {year}
    </button>
  );
}
