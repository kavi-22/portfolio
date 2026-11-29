"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import Container from "@/components/ui/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-16 pb-10 overflow-hidden">
      <Container className="space-y-12">
        {/* Top Metadata Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-xs text-muted">
          <div className="space-y-1">
            <div>{"// Software Developer"}</div>
            <div>{"// E-Commerce & Web Engineering"}</div>
          </div>

          <div className="sm:text-center flex items-center sm:justify-center gap-2 text-content">
            <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            <span>Status: Open to Opportunities</span>
          </div>

          <div className="sm:text-right space-y-1">
            <div>{"// Built with Next.js & TypeScript"}</div>
            <div>© {currentYear} {PROFILE.name}</div>
          </div>
        </div>

        {/* Giant Full-Width Name Wordmark (Matches Video 00:15) */}
        <div className="py-4 border-y border-rule text-center select-none">
          <div
            className="font-display font-bold uppercase tracking-[-0.03em] leading-[0.9] text-content"
            style={{ fontSize: "clamp(48px, 11.5vw, 180px)" }}
          >
            KAVIYARASU
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-muted">
          <span>
            © {currentYear} {PROFILE.name}. Built with curiosity + code.
          </span>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {PROFILE.resumeUrl && (
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-content transition-colors"
              >
                Resume
              </a>
            )}
            <a href={`mailto:${PROFILE.email}`} className="hover:text-content transition-colors">
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 hover:text-content transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp size={13} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
