"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BiCopy } from "react-icons/bi";
import { RiCheckboxCircleFill } from "react-icons/ri";

export default function Clipoboard({ content }: { content: string }) {
  const [status, setStatus] = useState(false);

  function handleClipboard() {
    navigator.clipboard.writeText(content);
    setStatus(true);
    setTimeout(() => setStatus(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={handleClipboard}
      aria-label={status ? "Copied code to clipboard" : "Copy code to clipboard"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-white/15 bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white font-mono text-xs transition-colors cursor-pointer"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!status ? (
          <motion.span
            key="copy"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center gap-1.5"
          >
            <BiCopy aria-hidden="true" />
            <span>Copy</span>
          </motion.span>
        ) : (
          <motion.span
            key="copied"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center gap-1.5 text-emerald-400"
          >
            <RiCheckboxCircleFill aria-hidden="true" />
            <span>Copied</span>
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
