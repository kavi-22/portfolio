"use client";

import React, { useState, useEffect } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useMotionTemplate, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { getDynamicExperienceLabel, getDynamicExperienceShort } from "@/lib/experience";
import ProtectedProfileImage from "@/components/portfolio/ProtectedProfileImage";

const DYNAMIC_FOCUS_AREAS = [
  "Software Development",
  "E-Commerce & Headless Commerce",
  "Web Development & UI Systems",
  "Full Stack Engineering",
];

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [focusIndex, setFocusIndex] = useState(0);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const dynamicExperienceShort = getDynamicExperienceShort(EXPERIENCES);
  const dynamicExperienceFull = getDynamicExperienceLabel(EXPERIENCES);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % DYNAMIC_FOCUS_AREAS.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(124, 92, 255, 0.14), rgba(0, 229, 255, 0.05) 40%, transparent 75%)`;

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-28 pb-14 sm:pt-36 sm:pb-20 overflow-hidden border-b border-rule"
      aria-labelledby="hero-title"
    >
      {/* Subtle Aurora Mesh & Cursor Spotlight */}
      <div
        className="absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-accent/15 blur-[130px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-20 right-1/5 w-[400px] h-[400px] rounded-full bg-accent-secondary/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: spotlightBg }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Role & Rotating Technical Focus Pill */}
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface/90 border border-rule shadow-soft-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-secondary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-secondary" />
              </span>
              <div className="h-4 overflow-hidden flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={DYNAMIC_FOCUS_AREAS[focusIndex]}
                    initial={prefersReducedMotion ? false : { y: 12, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={prefersReducedMotion ? undefined : { y: -12, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
                    className="text-xs font-medium text-content-primary"
                  >
                    {DYNAMIC_FOCUS_AREAS[focusIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="text-rule">·</span>
              <span className="text-xs font-semibold text-accent">{dynamicExperienceFull}</span>
            </div>

            {/* Display Headline */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
              className="space-y-3"
            >
              <p className="text-sm sm:text-base font-medium text-accent">
                {PROFILE.headline}
              </p>
              <h1
                id="hero-title"
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[62px] font-bold tracking-tight leading-[1.06] text-content-primary"
              >
                Hi, I&apos;m {PROFILE.name}. <br />
                <span className="bg-gradient-to-r from-accent via-[#A18BFF] to-accent-secondary bg-clip-text text-transparent">
                  Software Developer building scalable web &amp; commerce solutions.
                </span>
              </h1>
            </motion.div>

            <p className="text-base sm:text-lg text-content-secondary leading-relaxed max-w-[58ch]">
              {PROFILE.bio}
            </p>

            {/* Core Stack Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {PROFILE.currentlyWorkingWith.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl bg-surface/80 border border-rule text-xs font-medium text-content-primary hover:border-accent/50 hover:text-accent transition-colors duration-150 shadow-soft-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => handleScrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-accent to-[#5E42E8] hover:brightness-110 text-white font-semibold text-sm transition-[filter,transform] duration-150 active:scale-[0.97] shadow-soft-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Explore projects</span>
                <ArrowRight size={16} />
              </button>

              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-muted border border-rule text-content-primary font-medium text-sm transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] shadow-soft-sm"
                >
                  <Download size={16} className="text-accent" />
                  <span>Download CV</span>
                </a>
              )}
            </div>

            {/* Social Row */}
            <div className="flex items-center gap-3 pt-2">
              {PROFILE.social.github && (
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-surface border border-rule text-content-secondary hover:text-accent hover:border-accent/40 transition-colors duration-150"
                >
                  <Github size={17} />
                </a>
              )}
              {PROFILE.social.linkedin && (
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-surface border border-rule text-content-secondary hover:text-accent hover:border-accent/40 transition-colors duration-150"
                >
                  <Linkedin size={17} />
                </a>
              )}
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-surface border border-rule text-content-secondary hover:text-accent hover:border-accent/40 transition-colors duration-150"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Right Column: Protected Profile Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-5 max-w-sm sm:max-w-md mx-auto lg:max-w-none w-full"
          >
            <div className="relative p-2 rounded-3xl bg-gradient-to-br from-accent/30 via-rule to-accent-secondary/30 shadow-soft-md">
              <div className="rounded-[20px] bg-surface p-3 space-y-3">
                <ProtectedProfileImage
                  src={PROFILE.avatarUrl || "/profile.jpg"}
                  alt={`${PROFILE.name} — ${PROFILE.role}`}
                />

                <div className="px-2 pb-1 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-semibold text-content-primary">{PROFILE.name}</div>
                    <div className="text-content-secondary">Arizon Digital · Chennai</div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-accent-soft text-accent font-semibold border border-accent/25">
                    {dynamicExperienceShort} exp
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => handleScrollTo("about")}
            aria-label="Scroll to About section"
            className="inline-flex flex-col items-center gap-1 text-xs text-content-muted hover:text-accent transition-colors duration-150"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
