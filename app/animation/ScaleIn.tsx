"use client";
import { motion, useInView, useAnimation, useReducedMotion } from "framer-motion";
import { useRef, useEffect, RefObject } from "react";

interface ScaleInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const ScaleIn = ({ children, className, delay = 0 }: ScaleInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInview = useInView(ref as RefObject<Element>, { once: true });
  const controls = useAnimation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isInview || prefersReducedMotion) {
      controls.start("visible");
    }
  }, [controls, isInview, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: {
          opacity: 0,
          scale: 0.94,
        },
        visible: {
          opacity: 1,
          scale: 1,
        },
      }}
      transition={{
        duration: 0.4,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      animate={controls}
      initial="hidden"
    >
      <div className={className}>{children}</div>
    </motion.div>
  );
};
