"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

interface ProgressBarProps {
  progress: number;
  color: string;
  delay?: number;
}

export default function ProgressBar({ progress, color, delay = 0 }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="progress-bar-track">
      <motion.div
        className="progress-bar-fill"
        style={{ background: color }}
        initial={{ width: "0%" }}
        animate={isInView ? { width: `${progress}%` } : { width: "0%" }}
        transition={{
          duration: 1.2,
          delay,
          ease: [0.34, 1.56, 0.64, 1],
        }}
      />
    </div>
  );
}
