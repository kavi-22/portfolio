"use client";

import React, { useState } from "react";
import { Workflow, Award, Clock, Layers, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { PROJECTS } from "@/data/projects";
import { SKILL_CATEGORIES } from "@/data/skills";
import { formatDuration, getTotalExperienceMonths } from "@/lib/experience";

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const [activePrinciple, setActivePrinciple] = useState(0);

  const totalMonths = getTotalExperienceMonths(EXPERIENCES);
  const dynamicDuration = formatDuration(totalMonths);
  const totalSkillsCount = SKILL_CATEGORIES.reduce((acc, cat) => acc + cat.skills.length, 0);

  const principles = [
    {
      title: "Software & full-stack engineering",
      description:
        "Developing end-to-end software features across React.js, Next.js, Node.js, REST APIs, authentication, authorization, MySQL, and Redis.",
    },
    {
      title: "E-commerce & headless CMS platforms",
      description:
        "Building and integrating composable commerce solutions with BigCommerce, BigCommerce Catalyst, Makeswift, Shopify, and Shopware.",
    },
    {
      title: "Modern web development & AI workflows",
      description:
        "Crafting accessible, maintainable TypeScript interfaces while applying Cursor, OpenAI Codex, Claude Code, GitHub Copilot, and Google Antigravity in daily workflows.",
    },
  ];

  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-rule relative"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="mb-10 max-w-2xl space-y-2">
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
          >
            About &amp; Engineering Focus
          </h2>
          <p className="text-sm sm:text-base text-content-secondary">
            Working across software development, e-commerce solutions, and modern full-stack web applications.
          </p>
        </div>

        {/* Modern Interactive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Bento Tile 1: Story & Interactive Principles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-surface border border-rule shadow-soft-sm flex flex-col justify-between space-y-6"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
                <Sparkles size={14} />
                <span>About {PROFILE.name}</span>
              </div>
              <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                {PROFILE.summary}
              </p>
            </div>

            {/* Interactive Principle Selector */}
            <div className="space-y-2.5 pt-2 border-t border-rule">
              {principles.map((item, idx) => {
                const isSelected = activePrinciple === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActivePrinciple(idx)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors duration-150 ${
                      isSelected
                        ? "bg-accent-soft border-accent/40"
                        : "bg-surface-muted/40 border-rule-subtle hover:border-rule"
                    }`}
                  >
                    <div className="text-sm font-semibold text-content-primary">
                      {item.title}
                    </div>
                    {isSelected && (
                      <p className="text-xs sm:text-sm text-content-secondary mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Bento Tile 2: Dynamic Metrics & Workflow Tile */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-5">
            {/* Dynamic Experience Counter */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.18 }}
              className="p-5 sm:p-6 rounded-2xl bg-surface border border-rule shadow-soft-sm flex flex-col justify-between"
            >
              <div className="p-2.5 w-fit rounded-xl bg-accent-soft text-accent">
                <Clock size={18} />
              </div>
              <div className="pt-6">
                <div className="font-display text-xl sm:text-2xl font-bold text-content-primary">
                  {dynamicDuration}
                </div>
                <div className="text-xs text-content-secondary mt-1">
                  Dynamic employment duration
                </div>
              </div>
            </motion.div>

            {/* Shipped Apps */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.18 }}
              className="p-5 sm:p-6 rounded-2xl bg-surface border border-rule shadow-soft-sm flex flex-col justify-between"
            >
              <div className="p-2.5 w-fit rounded-xl bg-accent-secondary/10 text-accent-secondary">
                <Layers size={18} />
              </div>
              <div className="pt-6">
                <div className="font-display text-xl sm:text-2xl font-bold text-content-primary">
                  {PROJECTS.length} Projects
                </div>
                <div className="text-xs text-content-secondary mt-1">
                  {totalSkillsCount} verified skills
                </div>
              </div>
            </motion.div>

            {/* AI-Powered Development Workflow Highlight */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.18 }}
              className="col-span-2 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-surface via-surface to-accent-soft border border-accent/30 shadow-soft-sm flex flex-col justify-between space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-secondary">
                  <Workflow size={15} />
                  <span>AI-Powered Development Workflow</span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-accent/15 text-accent">
                  Tooling
                </span>
              </div>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                Applying Cursor, OpenAI Codex, Claude Code, GitHub Copilot, and Google Antigravity for architecture planning, code review, debugging, and refactoring.
              </p>
            </motion.div>

            {/* Rock Star Award */}
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.18 }}
              className="col-span-2 p-5 rounded-2xl bg-surface border border-rule shadow-soft-sm flex items-center gap-4"
            >
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-400 shrink-0">
                <Award size={20} />
              </div>
              <div>
                <div className="text-sm font-semibold text-content-primary">
                  Rock Star Award · Arizon Digital (2026)
                </div>
                <div className="text-xs text-content-secondary mt-0.5">
                  Recognized for ownership and dependable client delivery.
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
