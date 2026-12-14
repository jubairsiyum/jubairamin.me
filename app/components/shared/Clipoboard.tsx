"use client";

import { useState } from "react";
import { BiCopy } from "react-icons/bi";
import { RiCheckboxCircleFill } from "react-icons/ri";

export default function Clipoboard({ content }: { content: string }) {
  const [status, setStatus] = useState(false);

  function handleClipboard() {
    navigator.clipboard.writeText(content);
    setStatus(true);

    setTimeout(() => {
      setStatus(false);
    }, 1500);
  }

  return (
    <button
      type="button"
      onClick={handleClipboard}
      aria-label={status ? "Copied code to clipboard" : "Copy code to clipboard"}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 border-2 border-ink bg-surface text-ink hover:bg-brand hover:text-white font-mono text-xs font-bold uppercase transition-colors duration-150 cursor-pointer"
    >
      {!status ? (
        <>
          <BiCopy aria-hidden="true" />
          <span>Copy</span>
        </>
      ) : (
        <>
          <RiCheckboxCircleFill className="text-green-600" aria-hidden="true" />
          <span>Copied</span>
        </>
      )}
    </button>
  );
}
