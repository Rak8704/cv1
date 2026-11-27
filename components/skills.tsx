
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import {
  Code2,
  Monitor,
  Database,
  Wrench,
  Layers3,
  Users,
  Sparkles,
} from "lucide-react";

interface SkillCategory {
  category: string;
  skills: string[];
}

const categoryIcons = [Code2, Monitor, Database, Wrench, Layers3, Sparkles];

const softSkills = [
  "Communication",
  "Teamwork",
  "Problem-solving",
  "Leadership",
];

export default function Skills() {
  const [skillCategories, setSkillCategories] = useState<SkillCategory[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setSkillCategories(data.skills);
  }, []);

  return (
    <section
      id="skills"
      className="border-t border-white/[0.05] bg-[#080D11] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45DCC7]">
            <span className="h-px w-5 bg-[#45DCC7]" />
            02 / Technical Expertise
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Skills & <span className="text-[#45DCC7]">Expertise</span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Technologies, tools, and concepts I use to build modern
            digital experiences.
          </p>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[index % categoryIcons.length];

            return (
              <div
                key={category.category}
                className="group rounded-2xl border border-white/[0.06] bg-[#111B22] p-5 transition-all duration-300 hover:border-[#45DCC7]/20 hover:bg-[#132129]"
              >
                {/* Category Title */}
                <div className="mb-4 flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-[#45DCC7]" />

                  <h3 className="text-sm font-semibold text-white">
                    {category.category}
                  </h3>
                </div>

                {/* Skill Badges */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/[0.06] bg-[#0B1217] px-2.5 py-1.5 text-[11px] font-medium text-slate-400 transition-colors hover:border-[#45DCC7]/20 hover:text-[#45DCC7]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft Skills */}
        <div className="mt-4 rounded-2xl border border-white/[0.06] bg-[#111B22] p-5">
          <div className="mb-4 flex items-center gap-2.5">
            <Users className="h-4 w-4 text-[#45DCC7]" />

            <h3 className="text-sm font-semibold text-white">
              Soft Skills
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/[0.06] bg-[#0B1217] px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-[#45DCC7]/20 hover:text-[#45DCC7]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
          <Sparkles className="h-3.5 w-3.5 text-[#45DCC7]" />
          Always learning and exploring new technologies.
        </div>
      </div>
    </section>
  );
}
