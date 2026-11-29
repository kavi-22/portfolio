"use client";

import React, { useState } from "react";
import {
  AI_CODING_ASSISTANTS,
  AI_DEVELOPMENT_PLATFORMS,
  AI_WORKFLOW_APPLICATIONS,
} from "@/data/aiWorkflow";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function AiWorkflow() {
  const [selectedAppId, setSelectedAppId] = useState(AI_WORKFLOW_APPLICATIONS[0].id);
  const activeApplication =
    AI_WORKFLOW_APPLICATIONS.find((item) => item.id === selectedAppId) ||
    AI_WORKFLOW_APPLICATIONS[0];

  return (
    <section
      id="ai-workflow"
      className="py-20 md:py-28 lg:py-32 border-b border-rule"
      aria-labelledby="ai-workflow-heading"
    >
      <Container>
        <Reveal>
          <div className="mb-12 max-w-[65ch] space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
              Workflow
            </p>
            <h2
              id="ai-workflow-heading"
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-content"
            >
              AI-Powered Development Workflow
            </h2>
            <p className="text-base text-muted leading-[1.6]">
              Development tools and engineering workflows used for codebase analysis, architecture planning, debugging, and code review.
            </p>
          </div>

          {/* Two-Column Tool Groups */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 sm:p-8 rounded-2xl border border-rule bg-surface space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1">
                  Category 01
                </p>
                <h3 className="font-display text-xl font-semibold text-content">
                  AI Coding Assistants
                </h3>
              </div>

              <div className="divide-y divide-rule border-t border-rule">
                {AI_CODING_ASSISTANTS.map((tool) => (
                  <div key={tool.name} className="py-4 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium text-content">{tool.name}</span>
                      <span className="font-mono text-xs text-muted">{tool.role}</span>
                    </div>
                    <p className="text-sm text-muted leading-[1.6]">{tool.usage}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl border border-rule bg-surface space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted mb-1">
                  Category 02
                </p>
                <h3 className="font-display text-xl font-semibold text-content">
                  AI Development Platforms
                </h3>
              </div>

              <div className="divide-y divide-rule border-t border-rule">
                {AI_DEVELOPMENT_PLATFORMS.map((tool) => (
                  <div key={tool.name} className="py-4 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium text-content">{tool.name}</span>
                      <span className="font-mono text-xs text-muted">{tool.role}</span>
                    </div>
                    <p className="text-sm text-muted leading-[1.6]">{tool.usage}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Practical Engineering Applications Selector */}
          <div className="p-6 sm:p-8 rounded-2xl border border-rule bg-surface grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                Practical applications
              </p>
              <h3 className="font-display text-xl font-semibold text-content">
                {activeApplication.title}
              </h3>
              <p className="text-sm sm:text-base text-muted leading-[1.6]">
                {activeApplication.description}
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-wrap gap-2">
              {AI_WORKFLOW_APPLICATIONS.map((app) => {
                const isSelected = app.id === selectedAppId;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedAppId(app.id)}
                    className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isSelected
                        ? "bg-accent text-white border-accent"
                        : "bg-background text-content border-rule hover:border-content"
                    }`}
                  >
                    {app.title}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
