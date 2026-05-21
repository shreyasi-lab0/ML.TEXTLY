import React from "react";
import {
  Zap,
  Shield,
  Sliders,
  Link2,
  FileUp,
  Palette,
  Languages,
  FileSearch,
} from "lucide-react";

const FEATURES = [
  {
    icon: Sliders,
    title: "Word-range control",
    desc: "Choose a minimum word count — >100, >200, >300 or >400 — and Textly hits the target precisely.",
  },
  {
    icon: Palette,
    title: "5 tone presets",
    desc: "Professional, Casual, Academic, Simple, Persuasive. One click changes the voice of the entire summary.",
  },
  {
    icon: Link2,
    title: "Summarize any URL",
    desc: "Paste a link — Textly fetches the page, extracts the article body and condenses it for you.",
  },
  {
    icon: FileUp,
    title: "Upload PDF, DOCX, TXT",
    desc: "Drop a research paper, a contract, or a transcript. No size limit. Textly extracts and summarizes.",
  },
  {
    icon: Zap,
    title: "Claude Sonnet 4.5",
    desc: "Powered by Anthropic's frontier model for source-faithful summaries with no hallucinated facts.",
  },
  {
    icon: FileSearch,
    title: "Multiple output styles",
    desc: "Paragraph, bullet list, or numbered key takeaways — formatted for the exact context you need.",
  },
  {
    icon: Languages,
    title: "Works across languages",
    desc: "Summarize content in 100+ languages without losing nuance, register or meaning.",
  },
  {
    icon: Shield,
    title: "Privacy by default",
    desc: "Your text isn't used to train any model. No tracking, no account walls. Just summaries.",
  },
];

const Features = () => {
  return (
    <section
      id="features"
      data-testid="features-section"
      className="relative px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto py-24 sm:py-32"
    >
      <div className="max-w-2xl mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#FFB800] font-medium">
          // Features
        </span>
        <h2 className="font-display mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Engineered for serious workflows.
        </h2>
        <p className="mt-4 text-zinc-400 text-base leading-relaxed">
          A precision toolkit built for the way professionals actually read —
          fast, faithful and configurable down to the tone.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {FEATURES.map((f, idx) => (
          <div
            key={f.title}
            data-testid={`feature-card-${idx}`}
            className="group glass rounded-2xl p-6 hover:border-[#FFB800]/30 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/25 flex items-center justify-center mb-5 group-hover:bg-[#FFB800]/20 transition-colors">
              <f.icon className="w-4 h-4 text-[#FFB800]" />
            </div>
            <h3 className="font-display text-base font-semibold text-white mb-2">
              {f.title}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
