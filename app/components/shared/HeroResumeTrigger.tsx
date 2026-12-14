"use client";

import { useState } from "react";
import { BiFile } from "react-icons/bi";
import ResumeModal from "./ResumeModal";

interface HeroResumeTriggerProps {
  variant?: "button" | "link";
  label?: string;
}

export default function HeroResumeTrigger({
  variant = "button",
  label = "Preview Resume",
}: HeroResumeTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {variant === "link" ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="text-sm font-semibold text-accent hover:underline cursor-pointer"
        >
          {label}
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="inline-flex items-center gap-2 h-12 px-4 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-subtle hover:border-line-strong text-sm font-bold shadow-[2px_2px_0_0_var(--shadow-hard)] pressable cursor-pointer"
        >
          <BiFile className="text-base text-accent" aria-hidden="true" />
          <span>{label}</span>
        </button>
      )}

      <ResumeModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
