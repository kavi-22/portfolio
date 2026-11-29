"use client";

import React, { useState } from "react";
import { Terminal, Cpu, Workflow, Sparkles, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  AI_CODING_ASSISTANTS,
  AI_DEVELOPMENT_PLATFORMS,
  AI_WORKFLOW_APPLICATIONS,
} from "@/data/aiWorkflow";

export default function AiWorkflow() {
  const [activeTab, setActiveTab] = useState<"assistants" | "platforms">("assistants");
  const [selectedAppId, setSelectedAppId] = useState<string>(AI_WORKFLOW_APPLICATIONS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const tools = activeTab === "assistants" ? AI_CODING_ASSISTANTS : AI_DEVELOPMENT_PLATFORMS;
  const activeApplication =
    AI_WORKFLOW_APPLICATIONS.find((item) => item.id === selectedAppId) ||
    AI_WORKFLOW_APPLICATIONS[0];

  return (
    <section
      id="ai-workflow"
      className="py-16 sm:py-24 border-b border-rule relative overflow-hidden"
      aria-labelledby="ai-workflow-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent-secondary">
              <Workflow size={14} />
              <span>Engineering Productivity</span>
            </div>
            <h2
              id="ai-workflow-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
            >
              AI-Powered Development Workflow
            </h2>
            <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
              Practical integration of AI coding assistants and development platforms across codebase analysis, architecture planning, debugging, and code review.
            </p>
          </div>

          {/* Tool Category Toggle */}
          <div
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-surface border border-rule shadow-soft-sm self-start lg:self-auto"
            role="tablist"
            aria-label="AI tool categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "assistants"}
              onClick={() => setActiveTab("assistants")}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                activeTab === "assistants"
                  ? "text-white"
                  : "text-content-secondary hover:text-content-primary"
              }`}
            >
              {activeTab === "assistants" && (
                <motion.span
                  layoutId="ai-workflow-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-accent -z-10"
                />
              )}
              <Terminal size={13} />
              <span>AI Coding Assistants</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "platforms"}
              onClick={() => setActiveTab("platforms")}
              className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                activeTab === "platforms"
                  ? "text-white"
                  : "text-content-secondary hover:text-content-primary"
              }`}
            >
              {activeTab === "platforms" && (
                <motion.span
                  layoutId="ai-workflow-tab"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-accent -z-10"
                />
              )}
              <Cpu size={13} />
              <span>AI Development Platforms</span>
            </button>
          </div>
        </div>

        {/* Tools Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.25,
                  delay: index * 0.04,
                  ease: [0.23, 1, 0.32, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="p-5 rounded-2xl bg-surface border border-rule hover:border-accent/45 shadow-soft-sm hover:shadow-soft-hover transition-[border-color,box-shadow] duration-200 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-base font-semibold text-content-primary">
                      {tool.name}
                    </h3>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-accent-soft text-accent">
                      {tool.role}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                    {tool.usage}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Practical Engineering Applications Panel */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-rule shadow-soft-sm">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-accent">
                <Sparkles size={14} />
                <span>Practical Engineering Applications</span>
              </div>
              <h3 className="text-xl font-semibold text-content-primary">
                How AI tools fit into daily engineering work
              </h3>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                Select any workflow stage to see how AI assistants and platforms support architecture analysis, implementation speed, and code quality.
              </p>

              {/* Selected Application Detail */}
              <div className="pt-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeApplication.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                    className="p-4 rounded-xl bg-accent-soft border border-accent/25 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-content-primary">
                      <CheckCircle2 size={15} className="text-accent shrink-0" />
                      <span>{activeApplication.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                      {activeApplication.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Interactive Application Chips */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {AI_WORKFLOW_APPLICATIONS.map((app) => {
                const isSelected = app.id === selectedAppId;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedAppId(app.id)}
                    className={`text-left p-3.5 rounded-xl border transition-[background-color,border-color,transform] duration-150 active:scale-[0.98] ${
                      isSelected
                        ? "bg-accent/15 border-accent text-content-primary"
                        : "bg-surface-muted/50 border-rule-subtle text-content-secondary hover:border-rule hover:text-content-primary"
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-medium">{app.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
