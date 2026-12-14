"use client";
import { useState } from "react";
import { BiMinus, BiPlus } from "react-icons/bi";

export default function Accordion({
  id,
  question,
  answer,
}: {
  id: string;
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-4 border-ink bg-surface-elevated shadow-brutal-sm my-4">
      <button
        type="button"
        id={`accordion-trigger-${id}`}
        aria-expanded={open}
        aria-controls={`accordion-panel-${id}`}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between gap-x-4 p-5 text-left font-display font-black text-lg text-ink hover:text-brand transition-colors duration-150 cursor-pointer"
      >
        <span>{question}</span>
        <span
          aria-hidden="true"
          className="w-8 h-8 shrink-0 flex items-center justify-center border-2 border-ink bg-surface-cream text-ink"
        >
          {open ? <BiMinus /> : <BiPlus />}
        </span>
      </button>
      {open && (
        <div
          id={`accordion-panel-${id}`}
          role="region"
          aria-labelledby={`accordion-trigger-${id}`}
          className="px-5 pb-5 pt-3 border-t-4 border-ink text-muted font-medium leading-relaxed"
        >
          {answer}
        </div>
      )}
    </div>
  );
}
