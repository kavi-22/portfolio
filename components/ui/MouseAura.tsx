"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";

interface FluidNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hueIndex: number;
}

interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export default function MouseAura() {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const nodes: FluidNode[] = [];
    const ripples: WaterRipple[] = [];
    let lastX: number | null = null;
    let lastY: number | null = null;
    let hueCounter = 0;
    let rafId: number | null = null;
    let time = 0;

    const getPalette = () => {
      if (themeRef.current === "light") {
        return [
          [59, 91, 255],   // Electric Blue
          [56, 189, 248],  // Aqua Water
          [236, 72, 153],  // Soft Pink
        ];
      }
      return [
        [240, 163, 92],   // Warm Amber
        [124, 140, 255],  // Soft Indigo
        [255, 255, 255],  // Pearl Highlight
      ];
    };

    const render = () => {
      time += 0.025;
      ctx.clearRect(0, 0, width, height);
      const palette = getPalette();
      const isLight = themeRef.current === "light";

      // Update & draw fluid water ribbon wake
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        // Subtle water-current curl drift
        const curlX = Math.sin(n.y * 0.012 + time) * 0.35;
        const curlY = Math.cos(n.x * 0.012 + time) * 0.35;

        n.x += n.vx * 0.28 + curlX;
        n.y += n.vy * 0.28 + curlY;
        n.vx *= 0.94;
        n.vy *= 0.94;
        n.life -= 1;

        if (n.life <= 0) {
          nodes.splice(i, 1);
          continue;
        }

        const progress = n.life / n.maxLife;
        const radius = n.size * (1.7 - progress * 0.45);
        const [r, g, b] = palette[n.hueIndex % palette.length];
        const alpha = progress * (isLight ? 0.075 : 0.065);

        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
        grad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, ${alpha * 0.42})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw smooth connecting liquid stream between consecutive nodes
      if (nodes.length > 2) {
        for (let i = 1; i < nodes.length; i++) {
          const prev = nodes[i - 1];
          const curr = nodes[i];
          const dist = Math.hypot(curr.x - prev.x, curr.y - prev.y);
          if (dist > 140) continue;

          const progress = curr.life / curr.maxLife;
          const [r, g, b] = palette[curr.hueIndex % palette.length];
          const alpha = progress * (isLight ? 0.055 : 0.045);

          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
          ctx.lineWidth = Math.max(4, curr.size * 0.48 * progress);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }

      // Update & draw subtle expanding water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 2.1;
        rp.alpha *= 0.945;

        if (rp.radius >= rp.maxRadius || rp.alpha < 0.005) {
          ripples.splice(i, 1);
          continue;
        }

        const [r, g, b] = palette[isLight ? 1 : 0];
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${rp.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (nodes.length > 0 || ripples.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const handleMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      const vx = lastX !== null ? x - lastX : 0;
      const vy = lastY !== null ? y - lastY : 0;
      const speed = Math.hypot(vx, vy);

      // Interpolate points on fast mouse sweeps so the water stream stays continuous
      const steps = Math.min(4, Math.max(1, Math.floor(speed / 16)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        const ix = lastX !== null ? lastX + vx * t : x;
        const iy = lastY !== null ? lastY + vy * t : y;

        nodes.push({
          x: ix,
          y: iy,
          vx: Math.max(-14, Math.min(14, vx * 0.45)),
          vy: Math.max(-14, Math.min(14, vy * 0.45)),
          life: 56,
          maxLife: 56,
          size: Math.min(130, 72 + speed * 0.85),
          hueIndex: Math.floor(hueCounter / 6),
        });
        hueCounter++;
      }

      // Cap trail length for consistent 60fps
      if (nodes.length > 75) {
        nodes.splice(0, nodes.length - 75);
      }

      // Spawn a gentle water ripple on brisk movement
      if (speed > 14 && ripples.length < 8) {
        ripples.push({
          x,
          y,
          radius: 16,
          maxRadius: Math.min(150, 75 + speed * 1.1),
          alpha: themeRef.current === "light" ? 0.09 : 0.075,
        });
      }

      lastX = x;
      lastY = y;
      startLoop();
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("resize", resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[20] pointer-events-none"
    />
  );
}
