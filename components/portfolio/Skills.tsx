"use client";

import React, { useState } from "react";
import { Layers, Code2, ShoppingBag, Server, Database, Wrench } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const prefersReducedMotion = useReducedMotion();

  const filterTabs = [
    { id: "all", label: "All", icon: Layers },
    { id: "frontend", label: "Frontend", icon: Code2 },
    { id: "backend", label: "Backend", icon: Server },
    { id: "databases", label: "Databases", icon: Database },
    { id: "ecommerce", label: "E-Commerce & CMS", icon: ShoppingBag },
    { id: "infrastructure", label: "Dev & Infra", icon: Wrench },
  ];

  const filteredCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="py-16 sm:py-24 border-b border-rule"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Header + Sliding Pill Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-content-primary"
            >
              Technical Skills
            </h2>
            <p className="text-sm sm:text-base text-content-secondary">
              Verified technologies and platforms across frontend, backend, databases, headless commerce, and infrastructure.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-surface border border-rule shadow-soft-sm"
            role="tablist"
            aria-label="Filter skills by technical domain"
          >
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isSelected = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors duration-150 active:scale-[0.97] ${
                    isSelected
                      ? "text-white"
                      : "text-content-secondary hover:text-content-primary"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-tab"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-accent -z-10"
                    />
                  )}
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Domain Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                className="p-6 rounded-2xl bg-surface border border-rule hover:border-accent/35 shadow-soft-sm transition-colors duration-150"
              >
                <div className="mb-4">
                  <h3 className="text-base sm:text-lg font-semibold text-content-primary">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-content-secondary mt-1">
                    {category.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      title={skill.description}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors duration-150 ${
                        skill.highlight
                          ? "bg-accent-soft border-accent/30 text-content-primary"
                          : "bg-surface-muted/70 border-rule text-content-secondary"
                      }`}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
