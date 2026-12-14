"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiX, BiSolidDownload } from "react-icons/bi";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeURL?: string;
}

export default function ResumeModal({
  isOpen,
  onClose,
  resumeURL = "/resume.pdf",
}: ResumeModalProps) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="resume-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="resume-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="relative w-full max-w-5xl h-[90vh] rounded-lg bg-surface border-2 border-outline shadow-[8px_8px_0_0_var(--shadow-hard)] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b-2 border-outline bg-subtle shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-sm border border-outline bg-accent text-white font-mono text-xs font-bold">
                  PDF
                </span>
                <h2
                  id="resume-modal-title"
                  className="font-display text-sm sm:text-base font-extrabold text-ink"
                >
                  Jubair Amin Siyum — Resume
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={resumeURL}
                  download="Jubair-Amin-Siyum-Resume.pdf"
                  className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] px-3 rounded-sm border-2 border-outline bg-surface text-xs font-bold text-ink hover:bg-ink hover:text-canvas pressable"
                >
                  <BiSolidDownload className="text-sm" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 w-11 sm:h-9 sm:w-9 rounded-sm border-2 border-outline bg-surface text-ink hover:bg-accent hover:text-white flex items-center justify-center pressable cursor-pointer"
                  aria-label="Close resume viewer"
                  title="Close (Esc)"
                >
                  <BiX className="text-xl" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-canvas p-3 sm:p-4 overflow-auto overscroll-contain">
              <div className="w-full h-full min-h-[520px] rounded-sm overflow-hidden border-2 border-outline bg-white">
                <iframe
                  src={`${resumeURL}#view=FitH&toolbar=0&navpanes=0`}
                  className="w-full h-full border-0"
                  title="Resume PDF Viewer"
                  style={{ minHeight: "520px" }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
