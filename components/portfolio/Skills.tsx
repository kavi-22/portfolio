"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

const ALL_SKILLS = SKILL_CATEGORIES.flatMap((cat) => cat.skills);
const MIDPOINT = Math.ceil(ALL_SKILLS.length / 2);
const ROW_ONE = ALL_SKILLS.slice(0, MIDPOINT);
const ROW_TWO = ALL_SKILLS.slice(MIDPOINT);

const CAPABILITY_CARDS = [
  {
    num: "// 01",
    title: "Frontend Development",
    description:
      "Building responsive, accessible interfaces and modular component systems.",
    tags: "HTML5 · CSS3 · JavaScript · TypeScript · React.js · Next.js · Tailwind CSS",
  },
  {
    num: "// 02",
    title: "Backend & Databases",
    description:
      "REST API development, external service integration, auth flows, and data persistence.",
    tags: "Node.js · REST APIs · Authentication · Authorization · MySQL · Redis",
  },
  {
    num: "// 03",
    title: "E-Commerce & CMS",
    description:
      "Composable storefronts and content-driven experiences for modern commerce teams.",
    tags: "BigCommerce · BigCommerce Catalyst · Shopify · Makeswift · Headless Commerce · Shopware",
  },
  {
    num: "// 04",
    title: "AI-Powered Workflow & Infra",
    description:
      "Using AI coding assistants and platforms for analysis, debugging, and clean delivery.",
    tags: "Cursor · OpenAI Codex · Claude Code · GitHub Copilot · Google Antigravity · Git · Vercel",
  },
];

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const trackOne = [...ROW_ONE, ...ROW_ONE];
  const trackTwo = [...ROW_TWO, ...ROW_TWO];

  return (
    <section
      id="skills"
      className="py-20 md:py-28 border-b border-rule overflow-hidden"
      aria-labelledby="skills-heading"
    >
      <Container>
        <Reveal>
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              {"// TECHNICAL STACK"}
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-content"
            >
              Technologies I Work With
            </h2>
            <p className="text-sm sm:text-base text-muted leading-[1.6]">
              Practical engineering experience across web development, backend APIs, headless commerce, and infrastructure.
            </p>
          </div>
        </Reveal>
      </Container>

      {/* Dual-Row Skill Pills Marquee (Matches Video 00:10) */}
      <div className="space-y-3.5 mb-14 select-none">
        {prefersReducedMotion ? (
          <Container>
            <div className="flex flex-wrap justify-center gap-3">
              {ALL_SKILLS.map((skill) => (
                <span
                  key={skill.name}
                  className="px-5 py-2.5 rounded-xl bg-surface border border-rule text-sm font-medium text-content"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </Container>
        ) : (
          <>
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 68, repeat: Infinity, ease: "linear" }}
              className="flex w-max items-center gap-3.5"
            >
              {trackOne.map((skill, idx) => (
                <span
                  key={`${skill.name}-1-${idx}`}
                  className="px-5 py-2.5 rounded-xl bg-surface border border-rule hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-[border-color,color,transform] duration-200 text-sm font-medium text-content whitespace-nowrap cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </motion.div>

            <motion.div
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 76, repeat: Infinity, ease: "linear" }}
              className="flex w-max items-center gap-3.5"
            >
              {trackTwo.map((skill, idx) => (
                <span
                  key={`${skill.name}-2-${idx}`}
                  className="px-5 py-2.5 rounded-xl bg-surface border border-rule hover:border-accent hover:text-accent hover:-translate-y-0.5 transition-[border-color,color,transform] duration-200 text-sm font-medium text-content whitespace-nowrap cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </motion.div>
          </>
        )}

        <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted pt-3">
          {"// ENGINEERING STACK"}
        </p>
      </div>

      {/* 4-Column Capability & AI Workflow Cards (Matches Video 00:12) */}
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CAPABILITY_CARDS.map((card) => (
            <div
              key={card.num}
              className="group p-6 rounded-2xl bg-surface border border-rule hover:border-accent/60 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_-14px_rgba(240,163,92,0.18)] flex flex-col justify-between space-y-6 transition-[border-color,transform,box-shadow] duration-200"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-muted group-hover:text-accent transition-colors duration-150">
                  {card.num}
                </p>
                <h3 className="font-display text-lg font-semibold text-content group-hover:text-accent transition-colors duration-150">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-[1.6]">
                  {card.description}
                </p>
              </div>

              <div className="pt-4 border-t border-rule group-hover:border-accent/30 font-mono text-[11px] text-muted leading-relaxed transition-colors duration-150">
                {card.tags}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
