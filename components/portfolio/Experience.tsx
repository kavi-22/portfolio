"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { EXPERIENCES } from "@/data/experience";
import { formatDuration, getRoleDuration, getTotalExperienceMonths } from "@/lib/experience";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  const [openId, setOpenId] = useState<string>(EXPERIENCES[0]?.id || "");
  const prefersReducedMotion = useReducedMotion();

  if (EXPERIENCES.length === 0) return null;

  const totalDuration = formatDuration(getTotalExperienceMonths(EXPERIENCES));

  return (
    <section
      id="experience"
      className="py-24 md:py-32 border-b border-rule"
      aria-labelledby="experience-heading"
    >
      <Container>
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent font-medium">
                Experience
              </p>
              <h2
                id="experience-heading"
                className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.025em] text-content"
              >
                Where I&apos;ve built
              </h2>
            </div>

            <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
              Total Duration: {totalDuration}
            </p>
          </div>

          <div className="divide-y divide-rule border-t border-b border-rule">
            {EXPERIENCES.map((exp) => {
              const isOpen = openId === exp.id;
              const roleDuration = getRoleDuration(exp);

              return (
                <article key={exp.id} className="py-6 sm:py-8">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? "" : exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg p-1"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-content group-hover:text-accent transition-colors duration-150">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-muted">
                        <span className="font-medium text-content">{exp.company}</span>
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-left sm:text-right">
                        <div className="font-mono text-xs uppercase tracking-[0.1em] text-content">
                          {exp.period}
                        </div>
                        {roleDuration && (
                          <div className="font-mono text-[11px] text-muted mt-0.5">
                            {roleDuration}
                          </div>
                        )}
                      </div>

                      <span className="w-9 h-9 rounded-full border border-rule bg-surface flex items-center justify-center text-content group-hover:border-accent group-hover:text-accent transition-colors">
                        {isOpen ? (
                          <Minus size={15} strokeWidth={1.5} />
                        ) : (
                          <Plus size={15} strokeWidth={1.5} />
                        )}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 pl-1 space-y-5 max-w-4xl">
                          {exp.description && (
                            <p className="text-base text-muted leading-[1.65]">
                              {exp.description}
                            </p>
                          )}

                          {exp.responsibilities.length > 0 && (
                            <ul className="space-y-2 list-disc pl-5 text-sm sm:text-base text-muted">
                              {exp.responsibilities.map((item, idx) => (
                                <li key={idx} className="leading-[1.6]">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          )}

                          {exp.achievements && exp.achievements.length > 0 && (
                            <div className="p-4 rounded-xl border border-rule bg-surface space-y-1.5">
                              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent font-medium">
                                Recognition
                              </p>
                              <ul className="space-y-1 text-sm text-content">
                                {exp.achievements.map((ach, idx) => (
                                  <li key={idx}>{ach}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="flex flex-wrap gap-2 pt-1">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 rounded-full border border-rule bg-surface text-xs text-content"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
