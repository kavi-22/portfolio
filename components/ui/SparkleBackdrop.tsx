"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SparkleSpec {
  id: number;
  top: string;
  left: string;
  size: number;
  delay: number;
  duration: number;
  tone: "blue" | "pink" | "accent";
}

const SPARKLES: SparkleSpec[] = [
  { id: 1, top: "12%", left: "6%", size: 16, delay: 0, duration: 3.2, tone: "blue" },
  { id: 2, top: "22%", left: "91%", size: 18, delay: 0.5, duration: 3.6, tone: "pink" },
  { id: 3, top: "36%", left: "14%", size: 12, delay: 1.0, duration: 2.9, tone: "accent" },
  { id: 4, top: "48%", left: "86%", size: 14, delay: 0.3, duration: 3.4, tone: "blue" },
  { id: 5, top: "64%", left: "9%", size: 18, delay: 0.8, duration: 3.8, tone: "pink" },
  { id: 6, top: "76%", left: "92%", size: 15, delay: 1.4, duration: 3.1, tone: "accent" },
  { id: 7, top: "86%", left: "18%", size: 12, delay: 0.2, duration: 3.5, tone: "blue" },
  { id: 8, top: "18%", left: "79%", size: 11, delay: 1.7, duration: 3.0, tone: "accent" },
  { id: 9, top: "30%", left: "4%", size: 14, delay: 0.9, duration: 3.7, tone: "pink" },
  { id: 10, top: "55%", left: "95%", size: 13, delay: 1.2, duration: 3.3, tone: "blue" },
  { id: 11, top: "70%", left: "21%", size: 10, delay: 0.4, duration: 2.8, tone: "accent" },
  { id: 12, top: "84%", left: "81%", size: 16, delay: 1.5, duration: 3.9, tone: "pink" },
  { id: 13, top: "42%", left: "20%", size: 11, delay: 0.7, duration: 3.1, tone: "blue" },
  { id: 14, top: "60%", left: "78%", size: 12, delay: 1.9, duration: 3.4, tone: "accent" },
];

export default function SparkleBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[25] pointer-events-none overflow-hidden"
    >
      {SPARKLES.map((s) => {
        const colorClass =
          s.tone === "blue"
            ? "text-blue-500/75 dark:text-amber-300/65"
            : s.tone === "pink"
              ? "text-pink-500/75 dark:text-sky-300/55"
              : "text-accent/80";

        return (
          <motion.svg
            key={s.id}
            viewBox="0 0 24 24"
            width={s.size}
            height={s.size}
            style={{ top: s.top, left: s.left }}
            className={`absolute ${colorClass}`}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: [0.25, 0.95, 0.25],
                    scale: [0.8, 1.15, 0.8],
                    rotate: [0, 20, 0],
                  }
            }
            transition={{
              duration: s.duration,
              delay: s.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              fill="currentColor"
              d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
            />
          </motion.svg>
        );
      })}
    </div>
  );
}
