import React from "react";
import { PROJECTS } from "@/data/projects";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-28 border-b border-rule"
      aria-labelledby="projects-heading"
    >
      <Container>
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {"// SELECTED WORK"}
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-content"
            >
              Featured Engineering Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PROJECTS.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
