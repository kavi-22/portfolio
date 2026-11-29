"use client";

import React from "react";
import { ArrowUpRight, Github, CloudRain, Calculator, Layers } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenModal: (project: Project) => void;
}

export default function ProjectCard({ project, index, onOpenModal }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  const renderPreview = () => {
    if (project.id === "weather-pro") {
      return (
        <div className="aspect-[16/10] w-full rounded-xl bg-gradient-to-br from-accent/15 via-surface-elevated to-accent-secondary/10 border border-rule p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-xs text-content-secondary">
            <span>Chennai, IN</span>
            <span className="text-accent-secondary font-medium">OpenWeather API</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="font-display text-3xl font-bold tracking-tight text-content-primary">28°C</div>
              <div className="text-xs text-content-secondary mt-0.5">5-day forecast &amp; geolocation</div>
            </div>
            <CloudRain size={26} className="text-accent-secondary" />
          </div>
        </div>
      );
    }

    if (project.id === "grade-calculator-pro") {
      return (
        <div className="aspect-[16/10] w-full rounded-xl bg-gradient-to-br from-accent/15 via-surface-elevated to-accent-secondary/10 border border-rule p-5 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-xs text-content-secondary">
            <span>Scale 10.0 / 4.0</span>
            <span className="text-accent font-medium">PDF Export</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <div className="font-display text-3xl font-bold tracking-tight text-content-primary">8.75</div>
              <div className="text-xs text-content-secondary mt-0.5">Weighted CGPA engine</div>
            </div>
            <Calculator size={26} className="text-accent" />
          </div>
        </div>
      );
    }

    return (
      <div className="aspect-[16/10] w-full rounded-xl bg-gradient-to-br from-accent/15 via-surface-elevated to-accent-secondary/10 border border-rule p-5 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between text-xs text-content-secondary">
          <span>Next.js 15</span>
          <span className="text-accent-secondary font-medium">Resend API</span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <div className="font-display text-xl font-bold tracking-tight text-content-primary">Portfolio System</div>
            <div className="text-xs text-content-secondary mt-0.5">Typed config &amp; case studies</div>
          </div>
          <Layers size={26} className="text-accent" />
        </div>
      </div>
    );
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group flex flex-col h-full p-5 rounded-2xl bg-surface border border-rule hover:border-accent/45 shadow-soft-sm hover:shadow-soft-hover transition-[border-color,box-shadow] duration-200"
    >
      <button
        type="button"
        onClick={() => onOpenModal(project)}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
        aria-label={`Read case study for ${project.title}`}
      >
        {renderPreview()}
      </button>

      <div className="pt-4 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-content-primary group-hover:text-accent transition-colors duration-150">
              <button
                type="button"
                onClick={() => onOpenModal(project)}
                className="text-left focus:outline-none"
              >
                {project.title}
              </button>
            </h3>
            <span className="text-xs text-content-muted shrink-0">{project.completionDate}</span>
          </div>

          <p className="text-sm text-content-secondary leading-relaxed">
            {project.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-content-secondary bg-surface-muted px-2.5 py-0.5 rounded-lg"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-rule flex items-center justify-between text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="font-medium text-content-primary hover:text-accent transition-colors duration-150"
          >
            View case study
          </button>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="text-content-secondary hover:text-content-primary transition-colors duration-150"
              >
                <Github size={15} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover transition-colors duration-150"
              >
                <span>Live</span>
                <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
