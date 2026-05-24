"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const tileVariants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 260,
      damping: 22,
    },
  },
};

interface BentoGridProps {
  children: ReactNode[];
}

export default function BentoGrid({ children }: BentoGridProps) {
  return (
    <motion.div
      className="bento-grid"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {children.map((child, i) => (
        <motion.div key={i} variants={tileVariants} style={{ display: "contents" }}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
