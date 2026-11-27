
"use client";

import { useEffect, useState } from "react";
import { getPortfolioData } from "@/lib/portfolio-data";
import { GraduationCap, Globe, Sparkles } from "lucide-react";

export default function About() {
  const [data, setData] = useState({
    bio: "",
    education: "",
  });

  useEffect(() => {
    const portfolioData = getPortfolioData();

    setData({
      bio: portfolioData.personal.bio,
      education: portfolioData.personal.education,
    });
  }, []);

  const languages = ["English", "Bangla", "Hindi"];

  return (
    <section
      id="about"
      className="border-t border-white/[0.05] bg-[#080D11] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <p className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45DCC7]">
            <span className="h-px w-5 bg-[#45DCC7]" />
            01 / Introduction
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About <span className="text-[#45DCC7]">Me</span>
          </h2>
        </div>

        {/* About Layout */}
        <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
          {/* Bio Card */}
          <div className="flex flex-col justify-center rounded-2xl border border-white/[0.06] bg-[#111B22] p-6 sm:p-8">
            <div className="mb-5 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#45DCC7]" />
              <span className="text-xs font-medium text-[#45DCC7]">
                Who I Am
              </span>
            </div>

            <p className="whitespace-pre-line text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              {data.bio}
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Currently, I focus on building responsive web applications using
              modern technologies like React, Node.js, and various databases.
              I believe in writing clean, maintainable code and staying updated
              with industry best practices.
            </p>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              When I&apos;m not coding, I enjoy exploring new technologies,
              contributing to open-source projects, and sharing knowledge with
              the developer community.
            </p>
          </div>

          {/* Right Cards */}
          <div className="grid gap-4">
            {/* Education */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#111B22] p-5 sm:p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#45DCC7]/10">
                <GraduationCap className="h-4 w-4 text-[#45DCC7]" />
              </div>

              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#45DCC7]">
                Education
              </p>

              <p className="text-sm font-semibold leading-6 text-white">
                {data.education}
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Academic Background
              </p>
            </div>

            {/* Languages */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#111B22] p-5 sm:p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-[#45DCC7]/10">
                <Globe className="h-4 w-4 text-[#45DCC7]" />
              </div>

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#45DCC7]">
                Languages
              </p>

              <div className="flex flex-wrap gap-2">
                {languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-lg border border-white/[0.07] bg-[#0B1217] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#45DCC7]/30 hover:text-[#45DCC7]"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
