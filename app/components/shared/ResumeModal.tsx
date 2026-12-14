"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BiX, BiZoomIn, BiZoomOut } from "react-icons/bi";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_PAGES = [
  {
    src: "/images/resume/page-1.png",
    alt: "Jubair Amin Siyum Resume — Page 1 (Summary, Technical Skills, Experience)",
    label: "Page 1 of 2",
  },
  {
    src: "/images/resume/page-2.png",
    alt: "Jubair Amin Siyum Resume — Page 2 (Selected Projects, Education, Certifications, Leadership)",
    label: "Page 2 of 2",
  },
];

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [zoom, setZoom] = useState(100);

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

  function zoomOut() {
    setZoom((z) => Math.max(70, z - 15));
  }

  function zoomIn() {
    setZoom((z) => Math.min(145, z + 15));
  }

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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-xs p-3 sm:p-5 overscroll-contain"
          onClick={onClose}
        >
          <motion.div
            key="resume-dialog"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="relative w-full max-w-4xl h-[92vh] rounded-lg bg-surface border-2 border-outline shadow-[8px_8px_0_0_var(--shadow-hard)] flex flex-col overflow-hidden select-none"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* Header — View-Only Controls (No Download Button) */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b-2 border-outline bg-subtle shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2 py-0.5 rounded-sm border border-outline bg-accent text-white font-mono text-xs font-bold shrink-0">
                  VIEW ONLY
                </span>
                <h2
                  id="resume-modal-title"
                  className="font-display text-sm sm:text-base font-extrabold text-ink truncate"
                >
                  Jubair Amin Siyum — Resume
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={zoomOut}
                  disabled={zoom <= 70}
                  aria-label="Zoom out resume"
                  title="Zoom out"
                  className="hidden sm:inline-flex h-9 w-9 rounded-sm border-2 border-outline bg-surface text-ink hover:bg-subtle disabled:opacity-40 items-center justify-center pressable cursor-pointer"
                >
                  <BiZoomOut className="text-lg" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(100)}
                  title="Reset zoom to 100%"
                  className="hidden sm:inline-flex h-9 px-2.5 rounded-sm border-2 border-outline bg-surface font-mono text-xs font-bold text-ink tabular-nums items-center justify-center hover:bg-subtle pressable cursor-pointer"
                >
                  {zoom}%
                </button>
                <button
                  type="button"
                  onClick={zoomIn}
                  disabled={zoom >= 145}
                  aria-label="Zoom in resume"
                  title="Zoom in"
                  className="hidden sm:inline-flex h-9 w-9 rounded-sm border-2 border-outline bg-surface text-ink hover:bg-subtle disabled:opacity-40 items-center justify-center pressable cursor-pointer"
                >
                  <BiZoomIn className="text-lg" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="h-11 w-11 sm:h-9 sm:w-9 rounded-sm border-2 border-outline bg-surface text-ink hover:bg-accent hover:text-white flex items-center justify-center pressable cursor-pointer ml-1"
                  aria-label="Close resume preview"
                  title="Close (Esc)"
                >
                  <BiX className="text-xl" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* In-App Rendered Resume Pages */}
            <div className="flex-1 overflow-auto bg-canvas p-4 sm:p-6 overscroll-contain">
              <div
                className="mx-auto space-y-6 transition-[width] duration-150"
                style={{ width: `${Math.min(100, zoom)}%`, maxWidth: `${Math.round(780 * (zoom / 100))}px` }}
              >
                {RESUME_PAGES.map((page, index) => (
                  <figure
                    key={page.src}
                    className="rounded-md border-2 border-outline bg-white shadow-[4px_4px_0_0_var(--shadow-hard)] overflow-hidden"
                  >
                    <Image
                      src={page.src}
                      alt={page.alt}
                      width={1429}
                      height={2021}
                      draggable={false}
                      priority={index === 0}
                      sizes="(max-width: 768px) 95vw, 780px"
                      className="w-full h-auto block pointer-events-none"
                    />
                    <figcaption className="px-3 py-1.5 border-t border-slate-200 bg-slate-50 text-right font-mono text-xs font-semibold text-slate-600">
                      {page.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
