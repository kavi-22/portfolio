"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X, Sun, Moon, Sparkles } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import { NAV_LINKS } from "@/data/social";
import { PROFILE } from "@/data/profile";
import { useTheme } from "@/components/theme/ThemeProvider";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { theme, toggleTheme } = useTheme();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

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
      setActiveSection("");
      return;
    }
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Scroll Progress Beam */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] w-full bg-gradient-to-r from-accent via-accent-secondary to-accent origin-left"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-3">
        <div
          className={`flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl transition-[background-color,border-color,box-shadow] duration-200 ${
            scrolled
              ? "bg-surface/85 backdrop-blur-xl border border-rule shadow-soft-md"
              : "bg-surface/50 backdrop-blur-md border border-rule-subtle"
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#");
            }}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-accent-secondary text-white font-display font-bold text-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-150">
              K
            </span>
            <span className="font-display font-bold text-sm sm:text-base tracking-tight text-content-primary">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop Navigation with Animated Pill */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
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
                  className={`relative px-3.5 py-1.5 rounded-xl text-xs lg:text-sm font-medium transition-colors duration-150 ${
                    isActive
                      ? "text-content-primary"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent-soft border border-accent/25 -z-10"
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="p-2 rounded-xl bg-surface-muted/70 hover:bg-surface-muted border border-rule text-content-secondary hover:text-accent transition-colors duration-150 active:scale-95"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-accent hover:bg-accent-hover text-white font-medium text-xs lg:text-sm transition-[background-color,transform] duration-150 active:scale-[0.97] shadow-sm"
            >
              <Sparkles size={14} />
              <span>Let&apos;s connect</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className="p-2 rounded-xl bg-surface-muted/70 border border-rule text-content-secondary"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 rounded-xl bg-surface-muted/70 border border-rule text-content-primary"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-[78px] bg-surface/95 backdrop-blur-xl border border-rule rounded-2xl shadow-soft-md z-40 p-5 flex flex-col gap-2">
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
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-accent-soft text-accent border border-accent/25"
                    : "text-content-primary hover:bg-surface-muted"
                }`}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#contact");
            }}
            className="mt-2 w-full text-center px-4 py-2.5 rounded-xl bg-accent text-white font-medium text-sm active:scale-[0.98] transition-transform duration-150"
          >
            Let&apos;s connect
          </a>
        </div>
      )}
    </header>
  );
}
