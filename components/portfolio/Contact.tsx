"use client";

import React from "react";
import { Mail, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 md:py-28 border-b border-rule"
      aria-labelledby="contact-heading"
    >
      <Container>
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Bento Card: Terminal-Style Direct Info */}
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-surface border border-rule flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {"// HAVE AN IDEA?"}
                </p>
                <h2
                  id="contact-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content leading-[1.1]"
                >
                  Let&apos;s Build Something Exceptional.
                </h2>
                <p className="text-sm sm:text-base text-muted leading-[1.6]">
                  Fill out the transmission form or connect using my direct channels below.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-background border border-rule font-mono text-xs space-y-2.5">
                <div>
                  <span className="text-muted">EMAIL: </span>
                  <a href={`mailto:${PROFILE.email}`} className="text-content hover:text-accent">
                    {PROFILE.email}
                  </a>
                </div>
                <div>
                  <span className="text-muted">BASED IN: </span>
                  <span className="text-content">{PROFILE.location}</span>
                </div>
                <div>
                  <span className="text-muted">STATUS: </span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;{PROFILE.availability}&quot;</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {PROFILE.social.github && (
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-10 h-10 rounded-full border border-rule bg-background text-content hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                  >
                    <Github size={16} strokeWidth={1.5} />
                  </a>
                )}
                {PROFILE.social.linkedin && (
                  <a
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-10 h-10 rounded-full border border-rule bg-background text-content hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                  >
                    <Linkedin size={16} strokeWidth={1.5} />
                  </a>
                )}
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-rule bg-background text-content hover:border-accent hover:text-accent flex items-center justify-center transition-colors"
                >
                  <Mail size={16} strokeWidth={1.5} />
                </a>
              </div>
            </div>

            {/* Right Bento Card: Working Resend Contact Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-surface border border-rule">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
