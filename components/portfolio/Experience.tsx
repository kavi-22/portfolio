"use client";

import React, { useState } from "react";
import { Briefcase, Calendar, CheckCircle2, Award } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EXPERIENCES } from "@/data/experience";
import { formatDuration, getRoleDuration, getTotalExperienceMonths } from "@/lib/experience";

export default function Experience() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  if (EXPERIENCES.length === 0) return null;

  const activeExp = EXPERIENCES[selectedIdx] || EXPERIENCES[0];
  const totalDuration = formatDuration(getTotalExperienceMonths(EXPERIENCES));
  const activeRoleDuration = getRoleDuration(activeExp);

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-rule"
      aria-labelledby="experience-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2
              id="experience-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
            >
              Experience
            </h2>
            <p className="text-sm sm:text-base text-content-secondary">
              Interactive career timeline with live-calculated durations.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-accent-soft border border-accent/25 text-xs sm:text-sm font-semibold text-accent self-start sm:self-auto">
            <Briefcase size={15} />
            <span>Total Experience: {totalDuration}</span>
          </div>
        </div>

        {/* Interactive Split Role Selector */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Left Role Tabs */}
          <div className="lg:col-span-4 space-y-2.5" role="tablist" aria-label="Career roles">
            {EXPERIENCES.map((exp, idx) => {
              const isSelected = selectedIdx === idx;
              const roleDuration = getRoleDuration(exp);
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedIdx(idx)}
                  className={`relative w-full text-left p-4 rounded-2xl border transition-[background-color,border-color,transform] duration-150 active:scale-[0.99] ${
                    isSelected
                      ? "bg-surface border-accent shadow-soft-md"
                      : "bg-surface/50 border-rule hover:border-accent/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-semibold ${isSelected ? "text-accent" : "text-content-primary"}`}>
                      {exp.role}
                    </span>
                    {exp.current && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-accent-secondary/15 text-accent-secondary">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-content-secondary mt-1">
                    {exp.company} · {exp.period}
                    {roleDuration ? ` (${roleDuration})` : ""}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Animated Role Detail Panel */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeExp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="p-6 sm:p-8 rounded-2xl bg-surface border border-rule shadow-soft-sm space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-rule">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-content-primary">
                      {activeExp.role}
                    </h3>
                    <p className="text-sm text-content-secondary mt-1">
                      <span className="text-accent font-medium">{activeExp.company}</span>
                      {activeExp.employmentType ? ` · ${activeExp.employmentType}` : ""}
                      {activeExp.location ? ` · ${activeExp.location}` : ""}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-muted border border-rule text-xs font-medium text-content-primary shrink-0">
                    <Calendar size={13} className="text-accent" />
                    <span>
                      {activeExp.period}
                      {activeRoleDuration ? ` · ${activeRoleDuration}` : ""}
                    </span>
                  </div>
                </div>

                {activeExp.description && (
                  <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                    {activeExp.description}
                  </p>
                )}

                {activeExp.responsibilities.length > 0 && (
                  <ul className="space-y-2">
                    {activeExp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-content-secondary">
                        <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeExp.achievements && activeExp.achievements.length > 0 && (
                  <div className="p-4 rounded-xl bg-accent-soft border border-accent/25 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-accent">
                      <Award size={14} />
                      <span>Impact &amp; Recognition</span>
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-content-primary">
                      {activeExp.achievements.map((ach, idx) => (
                        <li key={idx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activeExp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-content-secondary bg-surface-muted px-3 py-1 rounded-lg border border-rule-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
