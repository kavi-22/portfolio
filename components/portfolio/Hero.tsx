"use client";

import React from "react";
import { ArrowDown, FileText } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { getDynamicExperienceLabel } from "@/lib/experience";
import Container from "@/components/ui/Container";
import HeroTurntable from "@/components/portfolio/HeroTurntable";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const dynamicExperience = getDynamicExperienceLabel(EXPERIENCES);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden border-b border-rule flex flex-col justify-between bg-background"
      aria-labelledby="hero-title"
    >
      {/* Studio Spotlight Backdrop: White-Blue-Pink Gradient in Light Mode, Silver-to-Obsidian in Dark Mode */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none dark:hidden"
        style={{
          background:
            "radial-gradient(circle at 52% 45%, #FFFFFF 0%, #E7F0FF 46%, #FBE4F6 82%, #EEF3FF 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none hidden dark:block"
        style={{
          background:
            "radial-gradient(circle at 52% 45%, #EFEFEF 0%, #B9B9BC 48%, #262629 88%, #111113 100%)",
        }}
      />

      {/* Animated Background Watermark Typography Behind Portrait (Matches Video) */}
      {prefersReducedMotion ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[15%] lg:top-[24%] pointer-events-none select-none whitespace-nowrap font-display font-bold uppercase text-[14vw] sm:text-[10vw] leading-none tracking-[-0.04em] text-black/[0.045] z-0"
        >
          {PROFILE.name} · SOFTWARE DEVELOPER · FULL STACK ·
        </div>
      ) : (
        <motion.div
          aria-hidden="true"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute top-[15%] lg:top-[24%] left-0 w-max pointer-events-none select-none whitespace-nowrap font-display font-bold uppercase text-[14vw] sm:text-[10vw] leading-none tracking-[-0.04em] text-black/[0.045] z-0"
        >
          {PROFILE.name} · SOFTWARE DEVELOPER · FULL STACK · E-COMMERCE · {PROFILE.name} · SOFTWARE DEVELOPER · FULL STACK · E-COMMERCE ·
        </motion.div>
      )}

      {/* Centerpiece Cutout Portrait (stacked cleanly above text on mobile, full-bleed center on desktop) */}
      <div className="relative w-full h-[38svh] min-h-[240px] max-h-[340px] mt-16 lg:mt-0 lg:h-full lg:min-h-0 lg:max-h-none lg:absolute lg:inset-0 flex items-end justify-center pointer-events-none z-10">
        <HeroTurntable
          src={PROFILE.avatarUrl || "/profile.jpg"}
          alt={`${PROFILE.name} — ${PROFILE.role}`}
        />
      </div>

      {/* Theme-Aware Editorial Overlays Around Subject */}
      <Container className="relative z-20 flex-1 flex flex-col justify-between pt-4 pb-8 lg:pt-24 lg:pb-10">
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
          {/* Left Title: Software Developer */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-2 lg:space-y-2.5 text-center lg:text-left"
          >
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#111113]/80 dark:text-white font-semibold dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              HI, I&apos;M <span className="underline underline-offset-4">{PROFILE.name.toUpperCase()}</span>
            </p>

            <h1
              id="hero-title"
              className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[#111113] dark:text-white dark:drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
              style={{ fontSize: "clamp(34px, 4.8vw, 72px)" }}
            >
              SOFTWARE
              <br />
              DEVELOPER
            </h1>

            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#3F3F46] dark:text-white/85 pt-1 dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              {dynamicExperience} · Arizon Digital
            </p>
          </motion.div>

          {/* Center Spacer */}
          <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

          {/* Right Supporting Mono Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 text-center lg:text-right"
          >
            <div className="space-y-1.5 lg:space-y-2 max-w-sm mx-auto lg:max-w-xs lg:ml-auto lg:mr-0 dark:drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent font-medium">
                {"// WHERE LOGIC MEETS DESIGN"}
              </p>
              <p className="text-xs sm:text-sm text-[#111113] dark:text-white/95 leading-[1.6]">
                Building fast, responsive web applications, e-commerce solutions, and full-stack software using modern tech stacks.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Scroll Indicator Left, CTAs Right */}
        <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-5 lg:pt-4">
          <button
            type="button"
            onClick={() => handleScrollTo("about")}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#3F3F46] dark:text-white/80 hover:text-[#111113] dark:hover:text-white transition-colors"
          >
            <ArrowDown size={13} strokeWidth={1.5} />
            <span>Scroll to explore</span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => handleScrollTo("projects")}
              className="px-5 py-2.5 rounded-full bg-white border border-black/15 text-[#141413] text-xs sm:text-sm font-medium hover:border-accent transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm"
            >
              View My Work
            </button>

            <button
              type="button"
              onClick={() => handleScrollTo("contact")}
              className="px-5 py-2.5 rounded-full bg-[#141413] border border-white/20 text-white text-xs sm:text-sm font-medium hover:bg-[#222226] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Contact Me
            </button>

            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#1B1B20] border border-black/15 dark:border-white/25 text-[#141413] dark:text-white text-xs sm:text-sm font-medium hover:border-accent transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent shadow-sm"
              >
                <FileText size={14} strokeWidth={1.75} />
                <span>Resume</span>
              </a>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
