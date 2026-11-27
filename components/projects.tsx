
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import {
  ArrowUpRight,
  Code2,
  Heart,
  ShoppingBag,
  Stethoscope,
  Plane,
  Sparkles,
} from "lucide-react";

interface Project {
  name: string;
  description: string;
  technologies: string[];
  features: string[];
}

const projectIcons = [Heart, ShoppingBag, Stethoscope, Code2, Plane, Sparkles];

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const data = getPortfolioData();
    setProjects(data.projects);
  }, []);

  return (
    <section
      id="projects"
      className="border-t border-white/[0.05] bg-[#080D11] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45DCC7]">
            <span className="h-px w-5 bg-[#45DCC7]" />
            03 / My Work
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected <span className="text-[#45DCC7]">Projects</span>
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            A collection of projects showcasing my development skills,
            creativity, and passion for building useful digital experiences.
          </p>
        </div>

        {/* Projects */}
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length];

            return (
              <article
                key={project.name}
                className="group overflow-hidden rounded-2xl border border-white/[0.06] bg-[#111B22] transition-all duration-300 hover:-translate-y-1 hover:border-[#45DCC7]/20 hover:shadow-xl hover:shadow-black/20"
              >
                {/* Visual Preview */}
                <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-[#122B2B] via-[#12212B] to-[#101920] sm:h-40">
                  {/* Glow */}
                  <div className="absolute h-36 w-36 rounded-full bg-[#45DCC7]/10 blur-3xl transition-all duration-500 group-hover:bg-[#45DCC7]/20" />

                  {/* Decorative Window */}
                  <div className="relative w-[72%] -rotate-2 rounded-xl border border-[#45DCC7]/15 bg-[#0B1217]/90 p-3 shadow-2xl transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105 sm:w-[65%] sm:p-4">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
                      <span className="h-1.5 w-1.5 rounded-full bg-yellow-400/70" />
                      <span className="h-1.5 w-1.5 rounded-full bg-green-400/70" />
                      <div className="ml-auto h-1 w-10 rounded bg-white/10" />
                    </div>

                    <div className="space-y-2">
                      <div className="h-1.5 w-[65%] rounded-full bg-[#45DCC7]/60" />
                      <div className="h-1.5 w-[85%] rounded-full bg-slate-500/20" />
                      <div className="h-1.5 w-[48%] rounded-full bg-slate-500/20" />

                      <div className="flex gap-2 pt-2">
                        <div className="h-5 w-12 rounded border border-[#45DCC7]/20 bg-[#45DCC7]/10" />
                        <div className="h-5 w-12 rounded border border-white/5 bg-white/[0.03]" />
                      </div>
                    </div>
                  </div>

                  {/* Floating Icon */}
                  <div className="absolute right-[13%] top-[28%] flex h-10 w-10 items-center justify-center rounded-xl border border-[#45DCC7]/20 bg-[#13252A] text-[#45DCC7] shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Project Number */}
                  <span className="absolute bottom-3 left-4 text-[9px] font-semibold tracking-[0.15em] text-[#45DCC7]/60">
                    PROJECT {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-5 sm:p-6">
                  {/* Title */}
                  <div className="mb-2 flex items-start justify-between gap-3">
                    <h3 className="text-base font-bold text-white transition-colors group-hover:text-[#45DCC7] sm:text-lg">
                      {project.name}
                    </h3>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#45DCC7]" />
                  </div>

                  {/* Description */}
                  <p className="text-xs leading-6 text-slate-400 sm:text-sm">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#45DCC7]/10 bg-[#45DCC7]/5 px-2 py-1 text-[10px] font-medium text-[#45DCC7]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Features */}
                  {project.features.length > 0 && (
                    <div className="mt-5 border-t border-white/[0.05] pt-4">
                      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-500">
                        Key Features
                      </p>

                      <ul className="space-y-2">
                        {project.features.map((feature, featureIndex) => (
                          <li
                            key={`${project.name}-${featureIndex}`}
                            className="flex items-start gap-2 text-xs leading-5 text-slate-400"
                          >
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#45DCC7]" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Empty state */}
        {projects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/10 bg-[#111B22] p-10 text-center">
            <Code2 className="mx-auto mb-4 h-8 w-8 text-[#45DCC7]" />

            <h3 className="text-lg font-semibold text-white">
              Projects coming soon
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              My projects will be showcased here.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
