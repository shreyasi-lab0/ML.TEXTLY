import React from "react";
import { Brain, Twitter, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer
      data-testid="site-footer"
      className="relative px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto pb-12"
    >
      {/* Big CTA */}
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
          Join 12,400+ analysts, founders and researchers who replaced their
          reading queue with Synapse.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            asChild
            data-testid="footer-cta-primary"
            className="bg-[#FFB800] hover:bg-[#F5A623] text-black font-semibold rounded-xl px-7 py-6 shadow-[0_0_30px_rgba(255,184,0,0.45)] hover:shadow-[0_0_45px_rgba(255,184,0,0.75)] transition-all"
          >
            <a href="#summarize">Try Synapse free</a>
          </Button>
          <Button
            asChild
            variant="ghost"
            data-testid="footer-cta-secondary"
            className="text-white hover:bg-white/5 rounded-xl px-7 py-6 border border-white/10"
          >
            <a href="#pricing">View plans</a>
          </Button>
        </div>
      </div>

      {/* Bottom row */}
      <div className="mt-14 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-6 border-t border-white/5">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30">
            <Brain className="w-4 h-4 text-[#FFB800]" />
          </span>
          <span className="font-display text-base font-bold text-white">
            Synapse<span className="text-[#FFB800]">.</span>
          </span>
          <span className="ml-3 text-xs text-zinc-500">
            © {new Date().getFullYear()} Synapse Labs. All rights reserved.
          </span>
        </div>
        <div className="flex items-center gap-5 text-zinc-500">
          <a
            href="#"
            aria-label="Twitter"
            data-testid="social-twitter"
            className="hover:text-[#FFB800] transition-colors"
          >
            <Twitter className="w-4 h-4" />
          </a>
          <a
            href="#"
            aria-label="GitHub"
            data-testid="social-github"
            className="hover:text-[#FFB800] transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="#"
            aria-label="LinkedIn"
            data-testid="social-linkedin"
            className="hover:text-[#FFB800] transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="text-xs hover:text-white transition-colors"
            data-testid="footer-privacy"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-xs hover:text-white transition-colors"
            data-testid="footer-terms"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
