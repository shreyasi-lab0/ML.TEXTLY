import React from "react";
import {
  Zap,
  Shield,
  Sliders,
  FileSearch,
  Globe2,
  Layers,
} from "lucide-react";

const FEATURES = [
  {
    icon: Zap,
    title: "Sub-second synthesis",
    desc: "Powered by Claude Sonnet 4.5. Compress 5,000-word articles into precise summaries in under 3 seconds.",
  },
  {
    icon: Sliders,
    title: "Granular control",
    desc: "Choose length (short / medium / long) and style (paragraph, bullets, key takeaways). Tuned for the audience you’re writing for.",
  },
  {
    icon: Shield,
    title: "Enterprise privacy",
    desc: "Your text never trains a model. Encrypted in transit, scrubbed at rest. SOC 2-ready architecture from day one.",
  },
  {
    icon: FileSearch,
    title: "Source-faithful",
    desc: "Optimized prompts that preserve original meaning, tone and nuance — no hallucinated facts, no added commentary.",
  },
  {
    icon: Globe2,
    title: "100+ languages",
    desc: "Summarize across borders. Input English, get a French summary — or vice versa — without losing the plot.",
  },
  {
    icon: Layers,
    title: "Built to scale",
    desc: "Generous API limits, async batching for Pro users, and SLA-backed throughput for enterprise teams.",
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
          Built with the obsession that legal teams, research labs, and product
          ops actually deserve. No fluff, no purple glitter — just signal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, idx) => (
          <div
            key={f.title}
            data-testid={`feature-card-${idx}`}
            className="group glass rounded-2xl p-7 hover:border-[#FFB800]/30 transition-all duration-500 hover:-translate-y-1"
          >
            <div className="w-11 h-11 rounded-xl bg-[#FFB800]/10 border border-[#FFB800]/25 flex items-center justify-center mb-5 group-hover:bg-[#FFB800]/20 transition-colors">
              <f.icon className="w-5 h-5 text-[#FFB800]" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white mb-2">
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
