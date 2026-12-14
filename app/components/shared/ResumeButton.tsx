"use client";

import { useState } from "react";
import { BiFile } from "react-icons/bi";
import ResumeModal from "./ResumeModal";

export default function ResumeButton() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsModalOpen(true)}
        className="w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-md btn-primary text-sm font-bold cursor-pointer"
      >
        <BiFile className="text-base" aria-hidden="true" />
        <span>Preview Resume</span>
      </button>

      <ResumeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
