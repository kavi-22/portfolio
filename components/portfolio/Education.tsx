import React from "react";
import { EDUCATION_LIST } from "@/data/education";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";

export default function Education() {
  if (EDUCATION_LIST.length === 0) return null;

  return (
    <section
      id="education"
      className="py-20 md:py-28 lg:py-32 border-b border-rule"
      aria-labelledby="education-heading"
    >
      <Container>
        <Reveal>
          <div className="mb-12">
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted mb-3">
              Education
            </p>
            <h2
              id="education-heading"
              className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-content"
            >
              Academic foundation
            </h2>
          </div>

          <div className="divide-y divide-rule border-t border-b border-rule">
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.id}
                className="py-8 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-4 space-y-1">
                  <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted">
                    {edu.duration}
                  </p>
                  <p className="text-sm text-muted">{edu.grade}</p>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-content">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted mt-1">{edu.institution}</p>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full border border-rule bg-surface text-xs text-muted"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
