"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState<"default" | "pointer" | "view" | "explore">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorAttrEl = target.closest("[data-cursor]") as HTMLElement | null;
      const attr = cursorAttrEl?.getAttribute("data-cursor");

      if (attr === "VIEW") {
        setCursorMode("view");
      } else if (attr === "EXPLORE") {
        setCursorMode("explore");
      } else if (target.closest("a, button, [role='button'], [role='tab']")) {
        setCursorMode("pointer");
      } else {
        setCursorMode("default");
      }
    };

    const handleLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled) return null;

  const isExpanded = cursorMode === "view" || cursorMode === "explore";
  const isPointer = cursorMode === "pointer";

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="fixed top-0 left-0 z-[90] pointer-events-none hidden lg:flex items-center justify-center"
    >
      <motion.div
        animate={{
          width: isExpanded ? 72 : isPointer ? 34 : 12,
          height: isExpanded ? 72 : isPointer ? 34 : 12,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-full flex items-center justify-center transition-colors duration-150 ${
          isExpanded
            ? "bg-accent text-white shadow-sm"
            : isPointer
              ? "border border-accent bg-accent/10"
              : "bg-accent"
        }`}
      >
        {isExpanded && (
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em]">
            {cursorMode === "view" ? "VIEW" : "EXPLORE"}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
