import Navigation from "@/components/navigation";
import Hero from "@/components/hero";
import About from "@/components/about";
import Skills from "@/components/skills";
import Projects from "@/components/projects";
import Experience from "@/components/experience";
import Contact from "@/components/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080D11] text-white">
      <Navigation />

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Experience />

      <Contact />

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#080D11] px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Copyright */}
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Rakibul Islam. All rights reserved.
          </p>

          {/* Footer text */}
          <p className="text-sm text-slate-500">
            Designed & built with{" "}
            <span className="text-[#45DCC7]">♥</span> and code.
          </p>

          {/* Back to top */}
          <a
            href="#home"
            className="text-sm text-slate-400 transition-colors hover:text-[#45DCC7]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}