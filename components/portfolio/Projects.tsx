"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { PROJECTS } from "@/data/projects";
import { Project } from "@/types/portfolio";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filters = [
    { id: "all", label: "All" },
    { id: "frontend", label: "Frontend & API" },
    { id: "tools", label: "Utilities" },
    { id: "fullstack", label: "Full stack" },
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    if (selectedFilter === "all") return true;
    return project.category === selectedFilter;
  });

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-rule"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
            >
              Featured Applications
            </h2>
            <p className="text-sm sm:text-base text-content-secondary">
              Interactive web applications with modular UI systems, calculation engines, and serverless APIs.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-surface border border-rule shadow-soft-sm"
            role="tablist"
            aria-label="Filter applications by category"
          >
            {filters.map((tab) => {
              const isSelected = selectedFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                    isSelected
                      ? "text-white"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="projects-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent -z-10"
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedFilter}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onOpenModal={(p) => setActiveModalProject(p)}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
}
