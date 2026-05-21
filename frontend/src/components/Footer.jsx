import React from "react";
import { Brain } from "lucide-react";

const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-12"
    >
      <div
        data-testid="footer-cta"
        className="glass-strong rounded-3xl p-10 sm:p-16 text-center overflow-hidden relative amber-glow"
      >
        <div
          aria-hidden
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[420px] h-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,184,0,0.18) 0%, transparent 60%)",
          }}
        />
        <h2 className="relative font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-[1.1]">
          Stop re-reading the same page. <br className="hidden sm:block" />
          <span className="gradient-text">Start understanding faster.</span>
        </h2>
        <p className="relative mt-5 text-zinc-400 max-w-xl mx-auto">
          Free for everyone. No signup, no paywalls, no limits — just precise
          summaries on demand.
        </p>
        <a
          href="#summarize"
          data-testid="footer-cta-primary"
          className="relative mt-8 inline-flex items-center gap-2 bg-[#FFB800] hover:bg-[#F5A623] text-black font-semibold rounded-xl px-7 py-3.5 shadow-[0_0_30px_rgba(255,184,0,0.45)] hover:shadow-[0_0_45px_rgba(255,184,0,0.75)] transition-all"
        >
          Try Textly now
        </a>
      </div>

      <div className="mt-14 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30">
            <Brain className="w-4 h-4 text-[#FFB800]" />
          </span>
          <span className="font-display text-base font-bold text-white">
            Textly<span className="text-[#FFB800]">.</span>
          </span>
          <span className="ml-3 text-xs text-zinc-500">
            © {new Date().getFullYear()} Textly. All rights reserved.
          </span>
        </div>
        <div className="text-xs text-zinc-500">
          Built with care. Free forever.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
