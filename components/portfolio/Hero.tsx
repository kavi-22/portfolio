"use client";

import React from "react";
import { ArrowRight, Mail, FileText, Github, Linkedin, Award, MapPin, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import ProtectedProfileImage from "@/components/portfolio/ProtectedProfileImage";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-14 md:pt-36 md:pb-20 overflow-hidden w-full" aria-labelledby="hero-title">
      {/* Carex Style Luminous Ambient Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[480px] pointer-events-none opacity-60 dark:opacity-25"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(37, 99, 235, 0.18), transparent 70%)"
        }}
        aria-hidden="true"
      />

      <div className="w-full px-6 sm:px-10 lg:px-16 xl:px-20 2xl:px-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-center w-full">
          
          {/* Main Editorial Narrative (Left Column) */}
          <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 space-y-6">
            
            {/* Carex-Style Pill Badge (Version / Status Pill) */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-accent/25 text-xs text-content-primary shadow-soft-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span className="text-accent font-semibold">Associate Software Engineer (L1)</span>
              <span className="text-rule">•</span>
              <span className="text-content-primary font-medium">Arizon Digital</span>
              <span className="text-rule">•</span>
              <span className="text-content-secondary flex items-center gap-1">
                <MapPin size={12} className="text-accent" />
                Chennai, India
              </span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-3.5">
              <h1
                id="hero-title"
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-content-primary leading-[1.08]"
              >
                Kaviyarasu <span className="text-accent">C.</span>
              </h1>
              <p className="text-xl sm:text-2xl xl:text-3xl font-semibold text-content-primary tracking-tight leading-snug">
                Full Stack Software Engineer | React, Next.js &amp; Headless Commerce
              </p>
            </div>

            {/* Introduction */}
            <p className="text-base sm:text-lg xl:text-xl text-content-secondary leading-relaxed max-w-3xl font-normal">
              {PROFILE.introHeadline} Experienced in delivering scalable e-commerce storefronts, reusable component architectures, and robust API integrations.
            </p>

            {/* Core Tech Stack Badges */}
            <div className="pt-1">
              <div className="text-xs uppercase tracking-wider text-content-secondary mb-2.5 font-semibold flex items-center gap-1.5">
                <Sparkles size={13} className="text-accent" />
                <span>Production Stack &amp; Frameworks</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.currentlyWorkingWith.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl bg-surface border border-rule text-xs sm:text-sm font-medium text-content-primary hover:border-accent hover:text-accent shadow-soft-sm transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-3">
              <button
                type="button"
                onClick={() => handleScrollTo("projects")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white font-semibold text-sm transition-all shadow-md shadow-accent/20 hover:translate-y-[-1px] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>View Selected Work</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => handleScrollTo("contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-muted/60 border border-rule text-content-primary font-medium text-sm transition-all shadow-soft-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail size={16} className="text-accent" />
                <span>Get in Touch</span>
              </button>

              {PROFILE.resumeUrl && (
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-surface hover:bg-surface-muted/60 border border-rule text-content-secondary hover:text-content-primary font-medium text-sm transition-all shadow-soft-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  aria-label="Download Curriculum Vitae"
                >
                  <FileText size={16} className="text-accent" />
                  <span>Resume</span>
                </a>
              )}
            </div>

            {/* Direct Profiles */}
            <div className="flex items-center gap-4 pt-1 text-xs sm:text-sm text-content-secondary">
              <span className="font-medium text-content-secondary">Verified Profiles:</span>
              {PROFILE.social.github && (
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-content-primary hover:text-accent transition-colors font-medium"
                  aria-label="GitHub Profile"
                >
                  <Github size={15} />
                  <span>github.com/kavi-22</span>
                </a>
              )}
              <span className="text-rule">•</span>
              {PROFILE.social.linkedin && (
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-content-primary hover:text-accent transition-colors font-medium"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={15} />
                  <span>kaviyarasu-c-bsc</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Protected Profile Card (Carex UX Presentation) */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 w-full max-w-md mx-auto lg:max-w-none space-y-4">
            
            {/* The Protected Profile Image Component */}
            <ProtectedProfileImage 
              src={PROFILE.avatarUrl || "/profile.jpg"}
              alt={`${PROFILE.name} - ${PROFILE.role}`}
            />

            {/* Key Verified Highlights Card Under Profile Photo */}
            <div className="p-4 sm:p-5 rounded-2xl bg-surface border border-rule shadow-soft-sm space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-rule">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-amber-500" />
                  <span className="text-xs font-bold text-content-primary">Rock Star Award (2026)</span>
                </div>
                <span className="text-[11px] font-semibold text-accent px-2 py-0.5 rounded-full bg-accent-soft border border-accent/20">
                  Arizon Digital
                </span>
              </div>

              {/* 3 Metric Pills Row */}
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded-xl bg-surface-muted/60 border border-rule-subtle">
                  <div className="text-base sm:text-lg font-bold text-content-primary">1.6+ Yr</div>
                  <div className="text-[11px] text-content-secondary">Experience</div>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-muted/60 border border-rule-subtle">
                  <div className="text-base sm:text-lg font-bold text-content-primary">3</div>
                  <div className="text-[11px] text-content-secondary">Shipped Apps</div>
                </div>
                <div className="p-2.5 rounded-xl bg-surface-muted/60 border border-rule-subtle">
                  <div className="text-base sm:text-lg font-bold text-content-primary">15+</div>
                  <div className="text-[11px] text-content-secondary">Technologies</div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
