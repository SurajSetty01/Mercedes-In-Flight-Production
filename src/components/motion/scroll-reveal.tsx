"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  amount?: number;
};

type MotionSectionProps = HTMLMotionProps<"section"> & {
  delay?: number;
  amount?: number;
};

const revealTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
} as const;

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  amount = 0.18,
  ...props
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ ...revealTransition, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionSection({
  children,
  className = "",
  delay = 0,
  amount = 0.16,
  ...props
}: MotionSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ ...revealTransition, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
