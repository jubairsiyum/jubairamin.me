"use client";
import { motion, useInView, useAnimation, useReducedMotion } from "framer-motion";
import { useRef, useEffect, RefObject } from "react";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
}

export const FadeIn = ({
  children,
  className,
  delay = 0,
  direction = "up",
}: FadeInProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInview = useInView(ref as RefObject<Element>, {
    once: true,
    margin: "-60px",
  });
  const controls = useAnimation();
  const prefersReducedMotion = useReducedMotion();

  const directionOffset = {
    up: { y: 24, x: 0 },
    down: { y: -24, x: 0 },
    left: { y: 0, x: 24 },
    right: { y: 0, x: -24 },
  };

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
          ...directionOffset[direction],
        },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
        },
      }}
      transition={{
        duration: 0.45,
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
