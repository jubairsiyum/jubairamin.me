"use client";

import { useState } from "react";
import { BiFile } from "react-icons/bi";
import ResumeModal from "./ResumeModal";

export default function HeroResumeTrigger({
  resumeURL = "/resume.pdf",
}: {
  resumeURL?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 h-12 px-4 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-subtle hover:border-line-strong text-sm font-bold shadow-[2px_2px_0_0_var(--shadow-hard)] pressable cursor-pointer"
      >
        <BiFile className="text-base text-accent" aria-hidden="true" />
        <span>Resume (PDF)</span>
      </button>

      <ResumeModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        resumeURL={resumeURL}
      />
    </>
  );
}
