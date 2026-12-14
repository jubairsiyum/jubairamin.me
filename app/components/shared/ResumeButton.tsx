"use client";

import { useState } from "react";
import { BiSolidDownload, BiFile } from "react-icons/bi";
import ResumeModal from "./ResumeModal";

interface ResumeButtonProps {
  resumeURL?: string;
}

export default function ResumeButton({ resumeURL = "/resume.pdf" }: ResumeButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md btn-primary text-sm font-semibold cursor-pointer"
        >
          <BiFile className="text-base" aria-hidden="true" />
          <span>Preview Resume</span>
        </button>
        <a
          href={resumeURL}
          download="Jubair-Amin-Siyum-Resume.pdf"
          className="h-11 w-11 rounded-md btn-secondary inline-flex items-center justify-center"
          title="Download Resume PDF"
          aria-label="Download Resume PDF"
        >
          <BiSolidDownload className="text-lg" aria-hidden="true" />
        </a>
      </div>

      <ResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resumeURL={resumeURL}
      />
    </>
  );
}
