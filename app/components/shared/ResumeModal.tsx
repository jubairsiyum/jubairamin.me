"use client";

import { useEffect } from "react";
import { BiX } from "react-icons/bi";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeURL?: string;
}

export default function ResumeModal({
  isOpen,
  onClose,
  resumeURL,
}: ResumeModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl h-[92vh] bg-surface border-8 border-ink shadow-brutal-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 bg-surface-cream border-b-4 border-ink shrink-0">
          <div className="flex items-center gap-3">
            <span className="inline-block bg-brand text-white font-display font-black text-xs uppercase tracking-widest px-2.5 py-1 border-2 border-ink">
              PDF
            </span>
            <h2
              id="resume-modal-title"
              className="text-sm sm:text-base font-display font-black uppercase tracking-wider text-ink"
            >
              Jubair Amin — Resume
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center border-4 border-ink bg-surface text-ink hover:bg-brand hover:text-white shadow-brutal-xs transition-colors duration-150 cursor-pointer"
            aria-label="Close resume viewer"
            title="Close (Esc)"
          >
            <BiX className="text-2xl" aria-hidden="true" />
          </button>
        </div>

        {/* PDF Content */}
        <div className="flex-1 overflow-auto bg-surface-warm p-3 sm:p-4 overscroll-contain">
          <div className="w-full h-full min-h-[540px] bg-white border-4 border-ink">
            {resumeURL ? (
              <iframe
                src={`${resumeURL}#view=FitH&toolbar=0&navpanes=0`}
                className="w-full h-full border-0"
                title="Resume PDF Viewer"
                style={{ minHeight: "540px" }}
              />
            ) : (
              <div className="flex items-center justify-center h-full p-8">
                <p className="text-muted font-mono text-sm">
                  No resume URL available right now.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
