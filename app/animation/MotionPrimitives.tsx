"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type Variants,
} from "framer-motion";

const ARCHITECTURAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="absolute -bottom-[2px] left-0 right-0 z-50 h-[3px] origin-left bg-accent pointer-events-none"
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  immediate?: boolean;
}

export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.45,
  direction = "up",
  distance = 20,
  immediate = false,
}: RevealProps) {
  const offsets: Record<NonNullable<RevealProps["direction"]>, { x: number; y: number }> = {
    up: { x: 0, y: distance },
    down: { x: 0, y: -distance },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
    none: { x: 0, y: 0 },
  };

  const initialOffset = offsets[direction];

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0, ...initialOffset }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayChildren?: number;
  immediate?: boolean;
}

export function StaggerGroup({
  children,
  className,
  staggerDelay = 0.07,
  delayChildren = 0.04,
  immediate = false,
}: StaggerGroupProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };

  if (immediate) {
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "none";
}

export function StaggerItem({
  children,
  className,
  direction = "up",
}: StaggerItemProps) {
  const offset =
    direction === "up"
      ? { y: 18, x: 0 }
      : direction === "left"
      ? { x: 18, y: 0 }
      : direction === "right"
      ? { x: -18, y: 0 }
      : { x: 0, y: 0 };

  const itemVariants: Variants = {
    hidden: { opacity: 0, ...offset },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.42, ease: ARCHITECTURAL_EASE },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}

interface CountUpMetricProps {
  value: string;
  className?: string;
}

export function CountUpMetric({ value, className }: CountUpMetricProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const targetNum = match ? Number.parseFloat(match[1]) : null;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";

  const [displayValue, setDisplayValue] = useState<string>(value);

  useEffect(() => {
    if (!inView || targetNum === null || prefersReducedMotion) return;

    const controls = animate(0, targetNum, {
      duration: 0.95,
      ease: ARCHITECTURAL_EASE,
      onUpdate: (latest) => {
        const formatted =
          decimals > 0 ? latest.toFixed(decimals) : String(Math.round(latest));
        setDisplayValue(`${formatted}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [inView, targetNum, decimals, suffix, prefersReducedMotion]);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
