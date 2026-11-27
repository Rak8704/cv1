"use client";

import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowUpRight,
  Send,
  Sparkles,
} from "lucide-react";
import { getPortfolioData } from "@/lib/portfolio-data";

export default function Contact() {
  const data = getPortfolioData();

  const contacts = [
    {
      label: "Email",
      value: data.contact.email,
      icon: Mail,
      href: `mailto:${data.contact.email}`,
    },
    {
      label: "Phone",
      value: data.contact.phone,
      icon: Phone,
      href: `tel:${data.contact.phone}`,
    },
    {
      label: "Location",
      value: data.contact.location,
      icon: MapPin,
      href: "#",
    },
    {
      label: "GitHub",
      value: "Visit my GitHub profile",
      icon: Github,
      href: data.contact.github,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      icon: Linkedin,
      href: data.contact.linkedin,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080D11] px-5 py-24 sm:px-8 lg:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-[#45DCC7]/5 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#45DCC7]" />
            <span className="text-sm font-medium tracking-[0.2em] text-[#45DCC7]">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Let&apos;s Work <span className="text-[#45DCC7]">Together</span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
            Have a project in mind, an opportunity, or just want to talk about
            technology? I&apos;d love to hear from you.
          </p>
        </div>

        {/* Main contact grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Contact information */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#111B22] p-6 sm:p-8">
            <h3 className="mb-2 text-xl font-semibold text-white">
              Contact Information
            </h3>

            <p className="mb-8 text-sm leading-6 text-slate-400">
              Feel free to reach out through any of these channels.
            </p>

            <div className="space-y-3">
              {contacts.map((contact) => {
                const Icon = contact.icon;

                const isExternal =
                  contact.label === "GitHub" || contact.label === "LinkedIn";

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 rounded-xl border border-white/[0.05] bg-[#080D11] p-4 transition-all duration-300 hover:border-[#45DCC7]/30 hover:bg-[#45DCC7]/[0.04]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#45DCC7]/15 bg-[#45DCC7]/10 text-[#45DCC7] transition-colors group-hover:bg-[#45DCC7]/20">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">
                          {contact.label}
                        </p>

                        <p className="truncate text-sm font-medium text-slate-200 transition-colors group-hover:text-[#45DCC7]">
                          {contact.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#45DCC7]"
                    />
                  </a>
                );
              })}
            </div>
          </div>

          {/* CTA card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#45DCC7]/15 bg-[#111B22] p-7 sm:p-10">
            {/* Decorative elements */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#45DCC7]/10 blur-[80px]" />

            <div className="absolute right-8 top-8 text-[#45DCC7]/20">
              <Sparkles size={60} />
            </div>

            <div className="relative">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#45DCC7]/20 bg-[#45DCC7]/10 px-3 py-1.5">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#45DCC7]" />
                <span className="text-xs font-medium text-[#45DCC7]">
                  Available for opportunities
                </span>
              </div>

              <h3 className="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                Have an idea?
                <br />
                <span className="text-[#45DCC7]">Let&apos;s build it.</span>
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-slate-400">
                I&apos;m always interested in exciting projects, meaningful
                collaborations, and new challenges. Let&apos;s turn your ideas
                into something amazing.
              </p>
            </div>

            <div className="relative mt-12 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${data.contact.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#45DCC7] px-6 py-3.5 text-sm font-semibold text-[#080D11] transition-all duration-300 hover:-translate-y-1 hover:bg-[#5cebd8] hover:shadow-[0_10px_30px_rgba(69,220,199,0.15)]"
              >
                <Send size={16} />
                Send Me an Email
                <ArrowUpRight size={16} />
              </a>

              <a
                href={`tel:${data.contact.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:border-[#45DCC7]/30 hover:bg-[#45DCC7]/5"
              >
                <Phone size={16} />
                Call Me
              </a>
            </div>

            <div className="relative mt-8 border-t border-white/[0.07] pt-5">
              <p className="text-xs text-slate-500">
                Usually responds within 24–48 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            Looking forward to hearing from you.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-[#45DCC7]"
          >
            Back to top
            <ArrowUpRight
              size={15}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}