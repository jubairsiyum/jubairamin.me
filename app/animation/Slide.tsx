"use client";
import { motion, useInView, useAnimation, useReducedMotion } from "framer-motion";
import { useRef, useEffect, RefObject } from "react";

interface SlideProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const Slide = ({ children, className, delay = 0 }: SlideProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInview = useInView(ref as RefObject<Element>, { once: true });
  const controls = useAnimation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isInview || prefersReducedMotion) {
      controls.start("stop");
    }
  }, [controls, isInview, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      variants={{
        start: { opacity: 0, y: 14 },
        stop: { opacity: 1, y: 0 },
      }}
      transition={{
        ease: [0.22, 1, 0.36, 1],
        duration: 0.35,
        delay,
      }}
      animate={controls}
      initial="start"
    >
      <div className={className}>{children}</div>
    </motion.div>
  );
};
