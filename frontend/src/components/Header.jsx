import React, { useState, useEffect, useCallback } from "react";
import { Brain, Menu, X } from "lucide-react";

const NAV = [
  { label: "Summarize", href: "#summarize" },
  { label: "Features", href: "#features" },
];

const SCROLL_THRESHOLD = 12;

const DesktopNav = () => (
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
    <span
      data-testid="header-free-badge"
      className="text-[10px] uppercase tracking-widest font-semibold text-[#FFB800] border border-[#FFB800]/40 rounded-full px-3 py-1"
    >
      100% Free
    </span>
  </nav>
);

const MobileMenu = ({ onClose }) => (
  <div
    data-testid="mobile-menu"
    className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/5 mt-3 px-6 py-5 flex flex-col gap-4"
  >
    {NAV.map((n) => (
      <a
        key={n.label}
        href={n.href}
        data-testid={`mobile-nav-${n.label.toLowerCase()}`}
        onClick={onClose}
        className="text-zinc-300 hover:text-white text-base"
      >
        {n.label}
      </a>
    ))}
  </div>
);

const Logo = () => (
  <a href="#top" className="flex items-center gap-2.5 group" data-testid="logo-link">
    <span className="relative inline-flex w-9 h-9 items-center justify-center rounded-lg bg-[#FFB800]/10 border border-[#FFB800]/30">
      <Brain className="w-5 h-5 text-[#FFB800]" />
      <span className="absolute inset-0 rounded-lg amber-glow opacity-0 group-hover:opacity-100 transition-opacity" />
    </span>
    <span className="font-display text-xl font-bold tracking-tight text-white">
      Textly<span className="text-[#FFB800]">.</span>
    </span>
  </a>
);

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const closeMenu = useCallback(() => setOpen(false), []);
  const toggleMenu = useCallback(() => setOpen((v) => !v), []);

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
        <Logo />
        <DesktopNav />
        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-white p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <MobileMenu onClose={closeMenu} />}
    </header>
  );
};

export default Header;
