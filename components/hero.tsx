
"use client";

import { useEffect, useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  Phone,
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-data";

export default function Hero() {
  const [data, setData] = useState({
    name: "Rakibul Islam",
    title: "Full Stack Developer",
    bio: "",
    email: "rakibulis420@gmail.com",
    phone: "+881339710410",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  });

  useEffect(() => {
    const portfolioData = getPortfolioData();

    setData({
      name: portfolioData.personal.name,
      title: portfolioData.personal.title,
      bio: portfolioData.personal.bio,
      email: portfolioData.contact.email,
      phone: portfolioData.contact.phone,
      github: portfolioData.contact.github,
      linkedin: portfolioData.contact.linkedin,
    });
  }, []);

  const nameParts = data.name.trim().split(" ");
  const firstName = nameParts[0] || "";
  const remainingName = nameParts.slice(1).join(" ");

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/5 bg-[#080D11] text-white"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-teal-500/[0.06] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-500/[0.04] blur-[120px]" />

      <div className="relative mx-auto grid min-h-[600px] max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        {/* Left Content */}
        <div className="relative z-10">
          {/* Status */}
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#45DCC7]/20 bg-[#45DCC7]/5 px-3 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#45DCC7]" />
            <span className="text-xs font-medium text-[#45DCC7]">
              Hello, I&apos;m
            </span>
          </div>

          {/* Name */}
          <h1 className="text-5xl font-bold leading-[1.05] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
            {firstName}
            {remainingName && (
              <>
                <br />
                {remainingName}
              </>
            )}
          </h1>

          {/* Title */}
          <h2 className="mt-5 text-xl font-semibold leading-relaxed tracking-tight text-[#45DCC7] sm:text-2xl">
            {data.title}
          </h2>

          {/* Bio */}
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
            {data.bio}
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#45DCC7] px-5 py-3 text-sm font-semibold text-[#07110F] transition-all hover:bg-[#63ead7] hover:shadow-lg hover:shadow-teal-500/20"
            >
              Explore Projects
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-[#45DCC7]/30 hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Contact Me
            </a>
          </div>

          {/* Social links */}
          <div className="mt-9 flex items-center gap-3">
            <span className="mr-1 text-xs text-slate-500">Find me on</span>

            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#45DCC7]/30 hover:text-[#45DCC7]"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#45DCC7]/30 hover:text-[#45DCC7]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${data.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#45DCC7]/30 hover:text-[#45DCC7]"
            >
              <Mail className="h-4 w-4" />
            </a>

            <a
              href={`tel:${data.phone}`}
              aria-label="Phone"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-[#45DCC7]/30 hover:text-[#45DCC7]"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Code Editor */}
        <div className="relative hidden lg:block">
          {/* Outer frame */}
          <div className="absolute -inset-4 rounded-3xl border border-dashed border-[#45DCC7]/10" />

          {/* Editor */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101920] shadow-2xl shadow-black/40">
            {/* Editor Header */}
            <div className="flex h-12 items-center justify-between border-b border-white/[0.06] bg-[#141F27] px-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Code2 className="h-3.5 w-3.5 text-[#45DCC7]" />
                portfolio.tsx
              </div>

              <span className="text-[10px] text-slate-600">● TypeScript</span>
            </div>

            {/* Code Area */}
            <div className="overflow-x-auto p-5 sm:p-7">
              <div className="min-w-[420px] space-y-2 font-mono text-[13px] leading-6">
                <div className="text-slate-600">
                  01&nbsp; <span className="text-[#C792EA]">const</span>{" "}
                  <span className="text-[#82AAFF]">developer</span> = {"{"}
                </div>

                <div className="pl-8 text-slate-500">
                  02&nbsp; name:{" "}
                  <span className="text-[#C3E88D]">
                    &quot;{data.name}&quot;
                  </span>
                  ,
                </div>

                <div className="pl-8 text-slate-500">
                  03&nbsp; role:{" "}
                  <span className="text-[#C3E88D]">
                    &quot;{data.title}&quot;
                  </span>
                  ,
                </div>

                <div className="pl-8 text-slate-500">
                  04&nbsp; passion:{" "}
                  <span className="text-[#C3E88D]">
                    &quot;Building awesome apps&quot;
                  </span>
                  ,
                </div>

                <div className="pl-8 text-slate-500">
                  05&nbsp; skills: [
                </div>

                <div className="pl-14 text-[#C3E88D]">
                  06&nbsp; &quot;React&quot;,
                </div>

                <div className="pl-14 text-[#C3E88D]">
                  07&nbsp; &quot;Next.js&quot;,
                </div>

                <div className="pl-14 text-[#C3E88D]">
                  08&nbsp; &quot;Node.js&quot;,
                </div>

                <div className="pl-14 text-[#C3E88D]">
                  09&nbsp; &quot;TypeScript&quot;
                </div>

                <div className="pl-8 text-slate-500">
                  10&nbsp; ],
                </div>

                <div className="pl-8 text-slate-500">
                  11&nbsp; mindset:{" "}
                  <span className="text-[#C3E88D]">
                    &quot;Always learning&quot;
                  </span>
                </div>

                <div className="text-slate-600">12&nbsp; {"}"}</div>

                <div className="pt-3 text-slate-600">
                  13&nbsp; <span className="text-[#C792EA]">export default</span>{" "}
                  developer;
                </div>
              </div>
            </div>

            {/* Editor Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-[#141F27] px-4 py-2.5">
              <span className="text-[10px] text-slate-500">
                UTF-8&nbsp; · &nbsp;LF
              </span>
              <span className="text-[10px] text-[#45DCC7]">
                ● Ready to build
              </span>
            </div>
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 -left-8 rounded-xl border border-[#45DCC7]/15 bg-[#101920] p-4 shadow-xl shadow-black/20">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#45DCC7]/10">
                <Code2 className="h-4 w-4 text-[#45DCC7]" />
              </div>

              <div>
                <p className="text-xs font-semibold text-white">Clean Code</p>
                <p className="mt-1 text-[10px] text-slate-500">
                  Built with passion
                </p>
              </div>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="absolute -right-4 -top-5 rounded-xl border border-white/[0.08] bg-[#101920] px-4 py-3 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#45DCC7]" />
              <span className="text-xs font-medium text-slate-300">
                Open to opportunities
              </span>
            </div>
          </div>
        </div>

        {/* Mobile mini code decoration */}
        <div className="lg:hidden">
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#101920]">
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="h-2 w-2 rounded-full bg-green-400" />
              <span className="ml-auto text-xs text-slate-500">developer.ts</span>
            </div>

            <div className="space-y-2 overflow-x-auto p-4 font-mono text-xs">
              <p className="text-[#C792EA]">const developer = {"{"}</p>
              <p className="pl-4 text-slate-400">
                name: <span className="text-[#C3E88D]">&quot;{data.name}&quot;</span>
              </p>
              <p className="pl-4 text-slate-400">
                role: <span className="text-[#C3E88D]">&quot;{data.title}&quot;</span>
              </p>
              <p className="text-[#C792EA]">{"}"}</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <a
          href="#about"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-slate-500 transition-colors hover:text-[#45DCC7] lg:flex"
        >
          Scroll to explore
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
