"use client";

import { useState } from "react";
import { BiFile } from "react-icons/bi";
import ResumeModal from "./ResumeModal";

interface ResumeButtonProps {
  resumeURL?: string;
}

export default function ResumeButton({ resumeURL }: ResumeButtonProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="btn-brutal-primary w-full px-6 py-4 text-sm cursor-pointer"
      >
        <BiFile className="w-5 h-5" aria-hidden="true" />
        <span>View Resume</span>
      </button>

      <ResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        resumeURL={resumeURL}
      />
    </>
  );
}
