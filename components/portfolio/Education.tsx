import React from "react";
import { EDUCATION_LIST } from "@/data/education";
import { PROFILE } from "@/data/profile";

export default function Education() {
  if (EDUCATION_LIST.length === 0) return null;

  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-rule"
      aria-labelledby="education-heading"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-3">
            <h2
              id="education-heading"
              className="text-2xl sm:text-3xl font-semibold tracking-tight text-content-primary"
            >
              Education &amp; recognition
            </h2>
            <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
              Academic foundation, awards, and continuous technical focus.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-rule border-t border-b border-rule">
            {EDUCATION_LIST.map((edu) => (
              <div key={edu.id} className="py-8 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold text-content-primary">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-content-secondary mt-0.5">
                      {edu.institution} · {edu.grade}
                    </p>
                  </div>
                  <span className="text-xs sm:text-sm text-content-secondary shrink-0">
                    {edu.duration}
                  </span>
                </div>

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="text-xs text-content-secondary bg-surface-muted px-2.5 py-1 rounded-md"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Rock Star Award */}
            <div className="py-8 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <div className="space-y-1 max-w-[60ch]">
                <h3 className="text-lg font-semibold text-content-primary">
                  Rock Star Award — Arizon Digital
                </h3>
                <p className="text-sm text-content-secondary leading-relaxed">
                  Awarded for consistent performance, ownership, and dependable client storefront delivery across agile release cycles.
                </p>
              </div>
              <span className="text-xs sm:text-sm text-content-secondary shrink-0">2026</span>
            </div>

            {/* Currently Exploring */}
            {PROFILE.currentlyLearning && PROFILE.currentlyLearning.length > 0 && (
              <div className="py-8 space-y-3">
                <h3 className="text-base font-medium text-content-primary">
                  Currently exploring
                </h3>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.currentlyLearning.map((item) => (
                    <span
                      key={item}
                      className="text-xs sm:text-sm text-content-secondary bg-surface border border-rule px-3 py-1 rounded-lg"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
