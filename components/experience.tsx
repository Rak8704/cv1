
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import { BriefcaseBusiness, CalendarDays, Sparkles } from "lucide-react";

interface ExperienceItem {
  company: string;
  position: string;
  duration: string;
  responsibilities: string[];
}

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setExperiences(data.experience);
  }, []);

  return (
    <section
      id="experience"
      className="border-t border-white/[0.05] bg-[#080D11] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45DCC7]">
            <span className="h-px w-5 bg-[#45DCC7]" />
            04 / Career Journey
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Work <span className="text-[#45DCC7]">Experience</span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            My professional journey, responsibilities, and the experiences
            that continue to shape me as a developer.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {experiences.length > 0 && (
            <div className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-[#45DCC7]/50 via-white/10 to-transparent sm:left-[27px]" />
          )}

          <div className="space-y-5">
            {experiences.map((exp, index) => (
              <article
                key={`${exp.company}-${index}`}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Marker */}
                <div className="absolute left-0 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#45DCC7]/20 bg-[#111B22] text-[#45DCC7] shadow-[0_0_20px_rgba(69,220,199,0.08)] sm:h-14 sm:w-14">
                  <BriefcaseBusiness className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>

                {/* Card */}
                <div className="rounded-2xl border border-white/[0.06] bg-[#111B22] p-5 transition-all duration-300 hover:border-[#45DCC7]/20 sm:p-7">
                  {/* Top */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white sm:text-xl">
                        {exp.position}
                      </h3>

                      <p className="mt-1 text-sm font-medium text-[#45DCC7]">
                        {exp.company}
                      </p>
                    </div>

                    {/* Duration */}
                    <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/[0.06] bg-[#0B1217] px-3 py-2 text-xs text-slate-400">
                      <CalendarDays className="h-3.5 w-3.5 text-[#45DCC7]" />
                      {exp.duration}
                    </div>
                  </div>

                  {/* Responsibilities */}
                  {exp.responsibilities.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.05] pt-5">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                        Key Responsibilities
                      </p>

                      <ul className="space-y-2.5">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <li
                            key={`${index}-${idx}`}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                          >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#45DCC7]" />
                            <span>{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {experiences.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#111B22] p-10 text-center">
            <Sparkles className="mx-auto mb-4 h-8 w-8 text-[#45DCC7]" />

            <h3 className="text-lg font-semibold text-white">
              Experience coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              My professional journey will be added here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
