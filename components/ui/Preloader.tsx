"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      setVisible(false);
      return;
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 5;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setVisible(false), 260);
      } else {
        setProgress(current);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", opacity: 0.9 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-background flex flex-col justify-between p-6 sm:p-12 lg:p-16"
          aria-hidden="true"
        >
          {/* Top Brand */}
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-bold tracking-tight text-content">
              Kavi<span className="text-accent">.</span>
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              Portfolio
            </span>
          </div>

          {/* Center Progress Bar */}
          <div className="w-full max-w-md mx-auto space-y-3">
            <div className="h-[2px] w-full bg-rule overflow-hidden">
              <div
                className="h-full bg-accent transition-[width] duration-75 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted text-center">
              Loading experience...
            </p>
          </div>

          {/* Bottom Oversized Percentage Counter */}
          <div className="flex items-end justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              Software Developer
            </span>
            <span
              className="font-display font-bold tracking-tight text-content leading-none tabular-nums"
              style={{ fontSize: "clamp(48px, 10vw, 120px)" }}
            >
              {progress}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
