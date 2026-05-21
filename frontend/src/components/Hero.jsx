import React from "react";
import { Sparkles, ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-40 pb-12 px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto text-center"
    >
      <div
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-float-up"
        data-testid="hero-badge"
      >
        <Sparkles className="w-3.5 h-3.5 text-[#FFB800]" />
        <span className="text-xs font-medium tracking-wider uppercase text-zinc-300">
          Free · Powered by Claude Sonnet 4.5
        </span>
      </div>

      <h1
        data-testid="hero-headline"
        className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.05] animate-float-up"
        style={{ animationDelay: "0.1s", animationFillMode: "both" }}
      >
        Turn walls of text into{" "}
        <span className="gradient-text">crystal-clear</span> insight.
      </h1>

      <p
        data-testid="hero-subline"
        className="mt-6 text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed animate-float-up"
        style={{ animationDelay: "0.25s", animationFillMode: "both" }}
      >
        Textly summarizes text, URLs and documents with adjustable length, style
        and tone. Built for analysts, students and operators who refuse to read
        the same page twice.
      </p>

      <div
        className="mt-10 flex items-center justify-center gap-3 text-xs uppercase tracking-widest text-zinc-500 animate-float-up"
        style={{ animationDelay: "0.4s", animationFillMode: "both" }}
      >
        <span className="w-8 h-px bg-zinc-700" />
        100% Free · No signup required
        <span className="w-8 h-px bg-zinc-700" />
      </div>

      <a
        href="#summarize"
        className="mt-6 inline-flex items-center gap-2 text-[#FFB800] hover:text-[#FFD56B] text-sm font-medium transition-colors animate-float-up"
        style={{ animationDelay: "0.55s", animationFillMode: "both" }}
        data-testid="hero-scroll-cta"
      >
        Jump to summarizer <ArrowDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};

export default Hero;
