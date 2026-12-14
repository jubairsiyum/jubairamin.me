"use client";

import Image from "next/image";
import { useState } from "react";
import funImage from "@/public/yeah-right.png";
import { BiCheckbox, BiSolidCheckboxChecked } from "react-icons/bi";

export default function EasterEgg({ isMet }: { isMet: boolean }) {
  const [visible, setVisible] = useState(false);

  const toggleImage = () => {
    setVisible(true);
    setTimeout(() => {
      setVisible(false);
    }, 3000);
  };

  return (
    <>
      <button
        type="button"
        onClick={toggleImage}
        aria-label={isMet ? "Met hero indicator" : "Not met hero indicator"}
        className="cursor-pointer"
      >
        {!isMet ? (
          <BiCheckbox className="text-3xl text-muted" aria-hidden="true" />
        ) : (
          <BiSolidCheckboxChecked
            className="text-3xl text-brand"
            aria-hidden="true"
          />
        )}
      </button>

      <Image
        className={`fixed z-30 bottom-1/2 transition-transform duration-700 ${
          visible ? "translate-x-0 left-0" : "-translate-x-full left-0"
        }`}
        src={funImage}
        width={250}
        height={250}
        alt="Easter egg reaction"
      />
    </>
  );
}
