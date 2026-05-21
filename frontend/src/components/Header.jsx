import React, { useState, useEffect } from "react";
import { Brain, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "Tool", href: "#summarize" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-black/60 backdrop-blur-xl border-b border-white/5"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-2.5 group"
          data-testid="logo-link"
        >
          <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30">
            <Brain className="w-5 h-5 text-[#FFB800]" />
            <span className="absolute inset-0 rounded-lg amber-glow opacity-0 group-hover:opacity-100 transition-opacity" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Synapse<span className="text-[#FFB800]">.</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              data-testid={`nav-${n.label.toLowerCase()}`}
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#summarize"
            className="text-sm font-medium text-zinc-300 hover:text-white px-3 py-2 transition-colors"
            data-testid="header-signin"
          >
            Sign in
          </a>
          <Button
            asChild
            data-testid="header-get-pro"
            className="bg-[#FFB800] hover:bg-[#F5A623] text-black font-semibold rounded-lg px-5 py-5 shadow-[0_0_20px_rgba(255,184,0,0.35)] hover:shadow-[0_0_30px_rgba(255,184,0,0.6)] transition-all"
          >
            <a href="#pricing">Get Pro</a>
          </Button>
        </div>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div
          data-testid="mobile-menu"
          className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/5 mt-3 px-6 py-5 flex flex-col gap-4"
        >
          {NAV.map((n) => (
            <a
              key={n.label}
              href={n.href}
              data-testid={`mobile-nav-${n.label.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-zinc-300 hover:text-white text-base"
            >
              {n.label}
            </a>
          ))}
          <a
            href="#pricing"
            onClick={() => setOpen(false)}
            data-testid="mobile-get-pro"
            className="mt-2 text-center bg-[#FFB800] text-black font-semibold py-3 rounded-lg"
          >
            Get Pro
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
