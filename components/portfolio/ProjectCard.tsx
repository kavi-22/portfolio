"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const projectNumber = String(index + 1).padStart(2, "0");
  const darkImageSrc = project.image || "/projects/developer-portfolio.svg";
  const lightImageSrc = darkImageSrc.endsWith(".svg")
    ? darkImageSrc.replace(/\.svg$/, "-light.svg")
    : darkImageSrc;

  return (
    <article className="group rounded-2xl bg-surface border border-rule hover:border-accent/60 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-14px_rgba(59,91,255,0.18)] dark:hover:shadow-[0_22px_48px_-14px_rgba(240,163,92,0.2)] transition-[border-color,transform,box-shadow] duration-200 flex flex-col justify-between overflow-hidden">
      <div className="p-6 space-y-5">
        {/* Top Row: // PROJECT 01 + Category Badge */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted">
            {`// PROJECT ${projectNumber}`}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-background border border-rule font-mono text-[10px] uppercase tracking-[0.08em] text-content">
            {project.categoryLabel}
          </span>
        </div>

        {/* 16/10 Visual Preview */}
        <Link
          href={`/projects/${project.id}`}
          data-cursor="VIEW"
          className="block relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-rule bg-background focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label={`View case study for ${project.title}`}
        >
          <Image
            src={lightImageSrc}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] dark:hidden"
          />
          <Image
            src={darkImageSrc}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] hidden dark:block"
          />
        </Link>

        {/* Title & Summary */}
        <div className="space-y-2">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-content group-hover:text-accent transition-colors duration-150">
            <Link href={`/projects/${project.id}`}>
              {project.title}
            </Link>
          </h3>

          <p className="text-sm text-muted leading-[1.6]">
            {project.tagline}
          </p>
        </div>

        {/* Tech Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-background border border-rule group-hover:border-accent/30 font-mono text-[11px] text-muted transition-colors duration-200"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Action Footer */}
      <div className="px-6 py-4 border-t border-rule flex items-center justify-between text-xs sm:text-sm">
        <Link
          href={`/projects/${project.id}`}
          data-cursor="VIEW"
          className="inline-flex items-center gap-1.5 font-medium text-content hover:text-accent transition-colors duration-150"
        >
          <span>View Case Study</span>
          <ArrowRight
            size={14}
            strokeWidth={1.5}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-muted hover:text-content transition-colors duration-150"
          >
            <span>Live</span>
            <ArrowUpRight size={13} strokeWidth={1.5} />
          </a>
        )}
      </div>
    </article>
  );
}
