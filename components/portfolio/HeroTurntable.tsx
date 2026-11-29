"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";

interface HeroTurntableProps {
  src?: string;
  alt: string;
}

export default function HeroTurntable({
  src = "/profile.jpg",
  alt,
}: HeroTurntableProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const smoothX = useSpring(normX, { damping: 28, stiffness: 160, mass: 0.5 });
  const smoothY = useSpring(normY, { damping: 28, stiffness: 160, mass: 0.5 });

  const haloX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const haloY = useTransform(smoothY, [-1, 1], [-18, 18]);
  const portraitX = useTransform(smoothX, [-1, 1], [10, -10]);
  const portraitY = useTransform(smoothY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      normX.set(nx);
      normY.set(ny);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, [prefersReducedMotion, normX, normY]);

  const fallbackSrc = imageError ? "/avatar-placeholder.svg" : src;

  return (
    <div
      data-cursor="EXPLORE"
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
      className="relative w-full h-full flex items-end justify-center select-none pointer-events-none"
    >
      {/* Animated Bright White Studio Highlight & Vintage Halation Around Portrait */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.06, 1],
                opacity: [0.88, 1, 0.88],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={prefersReducedMotion ? undefined : { x: haloX, y: haloY }}
        className="absolute bottom-[6%] w-[260px] sm:w-[460px] lg:w-[740px] h-[260px] sm:h-[460px] lg:h-[740px] rounded-full pointer-events-none"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.5) 34%, rgba(232, 155, 79, 0.14) 58%, transparent 78%)",
            filter: "blur(42px)",
          }}
        />
      </motion.div>

      {/* Subtle Rotating Vintage Registration Rings */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[10%] w-[220px] sm:w-[380px] lg:w-[580px] h-[220px] sm:h-[380px] lg:h-[580px] rounded-full border border-rule opacity-25 pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[7%] w-[250px] sm:w-[420px] lg:w-[640px] h-[250px] sm:h-[420px] lg:h-[640px] rounded-full border border-dashed border-rule opacity-20 pointer-events-none"
      />

      {/* Lightweight Inline Vintage Film Grain Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-20 opacity-[0.045] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Clean Half-Body Cutout Portrait (no 3D/360 rotation) */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        style={{
          x: prefersReducedMotion ? 0 : portraitX,
          y: prefersReducedMotion ? 0 : portraitY,
          WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
          maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
        }}
        className="relative z-10 h-full lg:h-[92vh] w-[86vw] lg:w-[92vw] max-w-[760px]"
      >
        <Image
          src={fallbackSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 92vw, 760px"
          priority
          onError={() => setImageError(true)}
          draggable={false}
          className="object-contain object-bottom pointer-events-none sepia-[0.14] contrast-[1.05] saturate-[0.9] drop-shadow-[0_0_28px_rgba(255,255,255,0.52)]"
          style={{
            WebkitTouchCallout: "none",
            WebkitUserSelect: "none",
            userSelect: "none",
          }}
        />
      </motion.div>
    </div>
  );
}
