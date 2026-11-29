import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import Navbar from "@/components/portfolio/Navbar";
import Footer from "@/components/portfolio/Footer";
import Container from "@/components/ui/Container";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.tagline,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.id === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-content">
      <Navbar />

      <main className="flex-1 py-16 md:py-24">
        <Container>
          <div className="mb-10">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-content transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-1"
            >
              <ArrowLeft size={15} strokeWidth={1.5} />
              <span>Back to projects</span>
            </Link>
          </div>

          {/* Case Study Header */}
          <header className="space-y-6 mb-12 max-w-[65ch]">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
              {project.categoryLabel} · {project.completionDate}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-content leading-[1.08]">
              {project.title}
            </h1>
            <p className="text-lg text-muted leading-[1.6]">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-accent text-white text-sm font-medium hover:opacity-90 transition-opacity duration-150"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-rule bg-surface text-content text-sm font-medium hover:border-content transition-colors duration-150"
                >
                  <Github size={15} strokeWidth={1.5} />
                  <span>View source</span>
                </a>
              )}
            </div>
          </header>

          {/* 16/10 Hero Preview */}
          <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-rule bg-surface mb-16">
            <Image
              src={(project.image || "/projects/developer-portfolio.svg").replace(/\.svg$/, "-light.svg")}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1160px) 100vw, 1160px"
              priority
              className="object-cover dark:hidden"
            />
            <Image
              src={project.image || "/projects/developer-portfolio.svg"}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1160px) 100vw, 1160px"
              priority
              className="object-cover hidden dark:block"
            />
          </div>

          {/* Case Study Structured Breakdown: Problem, Role, Approach, Result */}
          <div className="divide-y divide-rule border-t border-b border-rule">
            {project.problem && (
              <section className="py-10 grid md:grid-cols-12 gap-4 md:gap-8">
                <h2 className="md:col-span-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  Problem
                </h2>
                <p className="md:col-span-8 text-base text-content leading-[1.6] max-w-[65ch]">
                  {project.problem}
                </p>
              </section>
            )}

            <section className="py-10 grid md:grid-cols-12 gap-4 md:gap-8">
              <h2 className="md:col-span-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                Role &amp; Stack
              </h2>
              <div className="md:col-span-8 space-y-4">
                <p className="text-base font-medium text-content">{project.role}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full border border-rule bg-surface text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {project.solution && (
              <section className="py-10 grid md:grid-cols-12 gap-4 md:gap-8">
                <h2 className="md:col-span-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  Approach
                </h2>
                <div className="md:col-span-8 space-y-4 max-w-[65ch]">
                  <p className="text-base text-content leading-[1.6]">
                    {project.solution}
                  </p>
                  {project.features && project.features.length > 0 && (
                    <ul className="space-y-2 list-disc pl-5 text-sm sm:text-base text-muted">
                      {project.features.map((item) => (
                        <li key={item} className="leading-[1.6]">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            )}

            {project.learnings && project.learnings.length > 0 && (
              <section className="py-10 grid md:grid-cols-12 gap-4 md:gap-8">
                <h2 className="md:col-span-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
                  Result &amp; Learnings
                </h2>
                <ul className="md:col-span-8 space-y-2 list-disc pl-5 text-base text-content max-w-[65ch]">
                  {project.learnings.map((item) => (
                    <li key={item} className="leading-[1.6]">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}
