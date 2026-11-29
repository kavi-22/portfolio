import React from "react";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { formatDuration, getTotalExperienceMonths } from "@/lib/experience";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import ProtectedProfileImage from "@/components/portfolio/ProtectedProfileImage";

export default function About() {
  const totalDuration = formatDuration(getTotalExperienceMonths(EXPERIENCES));

  const cards = [
    {
      title: PROFILE.role,
      subtitle: "Arizon Digital",
    },
    {
      title: "Next.js & React.js",
      subtitle: "Core Stack",
    },
    {
      title: totalDuration,
      subtitle: "Verified Experience",
    },
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-28 border-b border-rule"
      aria-labelledby="about-heading"
    >
      <Container>
        <Reveal>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Portrait Card with Live Status Badge + Hover Effect */}
            <div className="lg:col-span-4 max-w-sm mx-auto lg:max-w-none w-full">
              <div className="group relative rounded-2xl overflow-hidden border border-rule hover:border-accent/60 bg-surface p-2 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-14px_rgba(240,163,92,0.18)]">
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                  <ProtectedProfileImage
                    src={PROFILE.avatarUrl || "/profile.jpg"}
                    alt={`${PROFILE.name} — ${PROFILE.role}`}
                  />
                </div>
                <div className="mt-2 px-3 py-2 rounded-xl bg-background border border-rule group-hover:border-accent/30 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.08em] transition-colors duration-200">
                  <span className="flex items-center gap-2 text-content">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
                    <span>Open to opportunities</span>
                  </span>
                  <span className="text-muted">2026</span>
                </div>
              </div>
            </div>

            {/* Right Editorial Bio + 3 Cards */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {"// OVERVIEW"}
                </p>

                <h2
                  id="about-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-content leading-[1.08]"
                >
                  Hello, I&apos;m {PROFILE.name}
                </h2>

                <p className="text-base sm:text-lg text-muted leading-[1.65] max-w-[65ch]">
                  {PROFILE.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {cards.map((card) => (
                  <div
                    key={card.subtitle}
                    className="group p-5 rounded-xl bg-surface border border-rule hover:border-accent/60 hover:-translate-y-1 hover:shadow-[0_14px_30px_-10px_rgba(240,163,92,0.16)] transition-[border-color,transform,box-shadow] duration-200 space-y-1.5"
                  >
                    <div className="font-display text-base sm:text-lg font-semibold text-content group-hover:text-accent transition-colors duration-150">
                      {card.title}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {card.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
