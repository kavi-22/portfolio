"use client";

import React, { useState } from "react";
import { Mail, Github, Linkedin, ArrowUpRight, MapPin, Copy, Check } from "lucide-react";
import { PROFILE } from "@/data/profile";
import ContactForm from "./ContactForm";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24" aria-labelledby="contact-heading">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Details & Interactive Copy */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
              >
                Let&apos;s build something together
              </h2>
              <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                Open to Software Developer roles across full-stack web development, e-commerce engineering, and modern product teams.
              </p>
            </div>

            <div className="space-y-3">
              {/* Interactive Copy Email Card */}
              <div className="p-4 rounded-2xl bg-surface border border-rule flex items-center justify-between gap-3 shadow-soft-sm">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-content-primary hover:text-accent transition-colors truncate"
                >
                  <Mail size={17} className="text-accent shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface-muted hover:bg-accent-soft text-xs font-medium text-content-primary hover:text-accent transition-colors active:scale-95 shrink-0"
                >
                  {copied ? (
                    <>
                      <Check size={13} className="text-accent-secondary" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {PROFILE.social.github && (
                <a
                  href={PROFILE.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-surface border border-rule hover:border-accent/40 flex items-center justify-between text-sm font-medium text-content-primary hover:text-accent transition-colors shadow-soft-sm"
                >
                  <span className="flex items-center gap-3">
                    <Github size={17} className="text-accent" />
                    <span>github.com/kavi-22</span>
                  </span>
                  <ArrowUpRight size={15} className="text-content-muted" />
                </a>
              )}

              {PROFILE.social.linkedin && (
                <a
                  href={PROFILE.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-surface border border-rule hover:border-accent/40 flex items-center justify-between text-sm font-medium text-content-primary hover:text-accent transition-colors shadow-soft-sm"
                >
                  <span className="flex items-center gap-3">
                    <Linkedin size={17} className="text-accent" />
                    <span>linkedin.com/in/kaviyarasu-c-bsc</span>
                  </span>
                  <ArrowUpRight size={15} className="text-content-muted" />
                </a>
              )}

              <div className="p-4 rounded-2xl bg-surface/60 border border-rule-subtle flex items-center gap-3 text-sm text-content-secondary">
                <MapPin size={17} className="text-accent-secondary" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Resend Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-rule shadow-soft-md">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
