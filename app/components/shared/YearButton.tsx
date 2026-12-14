import type { MouseEventHandler } from "react";

export default function YearButton({
  year,
  currentYear,
  onClick,
}: {
  year: number;
  currentYear: number | undefined;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const active = year === currentYear;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-[38px] px-3 py-1.5 rounded-sm text-xs font-mono font-bold tabular-nums pressable cursor-pointer border-2 ${
        active
          ? "bg-ink text-canvas border-outline shadow-[2px_2px_0_0_var(--shadow-accent)]"
          : "bg-surface text-ink border-outline hover:bg-subtle"
      }`}
      title={`View contributions for ${year}`}
    >
      {year}
    </button>
  );
}
