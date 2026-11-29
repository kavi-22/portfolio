"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { NAV_LINKS } from "@/data/social";
import { useTheme } from "@/components/theme/ThemeProvider";
import Container from "@/components/ui/Container";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (window.scrollY < 160) {
        setActiveSection("home");
        return;
      }

      const sections = NAV_LINKS.map((link) => link.href.replace("#", "")).filter(Boolean);
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && scrollPosition >= sectionEl.offsetTop) {
          setActiveSection(sections[i]);
          return;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "unset";
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("home");
      return;
    }
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = `/${href}`;
    }
  };

  const mainLinks = NAV_LINKS.filter((link) => link.href !== "#" && link.href !== "#contact");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-rule shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Container className="h-16 flex items-center justify-between gap-4">
        {/* Personal Wordmark */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#");
          }}
          className={`font-display text-lg font-bold tracking-tight hover:text-accent transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-1 ${
            scrolled ? "text-content" : "text-[#111113] dark:text-white"
          }`}
        >
          Kavi<span className="text-accent">.</span>
        </a>

        {/* Desktop Links (high-contrast pill when unscrolled) */}
        <nav
          className={`hidden md:flex items-center gap-6 transition-colors duration-200 ${
            scrolled
              ? ""
              : "px-5 py-2 rounded-full bg-white/90 dark:bg-[#111113]/85 backdrop-blur-md border border-black/10 dark:border-white/20 shadow-sm"
          }`}
          aria-label="Main Navigation"
        >
          {mainLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-1 py-0.5 ${
                  scrolled
                    ? isActive
                      ? "text-content font-semibold"
                      : "text-muted hover:text-content"
                    : isActive
                      ? "text-[#111113] dark:text-white font-semibold"
                      : "text-[#111113]/75 dark:text-white/80 hover:text-[#111113] dark:hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA & Theme Toggle */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="w-10 h-10 rounded-full border border-rule bg-surface text-content hover:border-content flex items-center justify-center transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === "dark" ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-content text-background text-sm font-medium hover:opacity-90 transition-opacity duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Let&apos;s Talk
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="min-w-[44px] min-h-[44px] rounded-full border border-rule bg-surface text-content flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === "dark" ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="min-w-[44px] min-h-[44px] rounded-full border border-rule bg-surface text-content flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </Container>

      {/* Fullscreen Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-background/95 backdrop-blur-xl z-40 px-6 py-8 flex flex-col justify-between overflow-y-auto border-t border-rule">
          <nav className="flex flex-col divide-y divide-rule" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const sectionId = link.href === "#" ? "home" : link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`min-h-[52px] flex items-center text-xl font-display font-medium transition-colors ${
                    isActive ? "text-accent" : "text-content"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="mt-8 min-h-[48px] w-full flex items-center justify-center rounded-full bg-accent text-white text-base font-medium"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  );
}
