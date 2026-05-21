import React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "/ forever",
    desc: "For curious readers and side projects.",
    features: [
      "20 summaries / day",
      "Up to 3,000 words per request",
      "Standard model",
      "Community support",
    ],
    cta: "Start free",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/ month",
    desc: "Built for analysts, students and operators.",
    features: [
      "Unlimited summaries",
      "Up to 20,000 words per request",
      "Claude Sonnet 4.5 — full quality",
      "All output styles & lengths",
      "Priority queue · faster API",
      "Email + chat support",
    ],
    cta: "Get Pro",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "annual",
    desc: "For teams of 10+ with compliance needs.",
    features: [
      "Custom volume & SLA",
      "SSO / SAML · audit logs",
      "Private deployment option",
      "Dedicated success manager",
      "DPA + SOC 2 reports",
    ],
    cta: "Talk to sales",
    highlight: false,
  },
];

const Pricing = () => {
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative px-6 sm:px-8 lg:px-12 max-w-7xl mx-auto py-24 sm:py-32"
    >
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#FFB800] font-medium">
          // Pricing
        </span>
        <h2 className="font-display mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Honest pricing. No surprises.
        </h2>
        <p className="mt-4 text-zinc-400 text-base">
          Cancel any time. Switch tiers any time. Every plan ships with the same
          ruthless attention to quality.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {TIERS.map((t, idx) => (
          <div
            key={t.name}
            data-testid={`pricing-tier-${t.name.toLowerCase()}`}
            className={`relative rounded-3xl p-8 sm:p-10 transition-all ${
              t.highlight
                ? "tracing-border bg-[#0a0a0c] z-10 lg:-translate-y-3"
                : "glass"
            }`}
          >
            {t.highlight && (
              <span
                className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest rounded-full bg-[#FFB800] text-black"
                data-testid="pricing-popular-badge"
              >
                Most Popular
              </span>
            )}
            <div className="mb-6">
              <p className="text-xs uppercase tracking-widest text-zinc-500 mb-2">
                {t.name}
              </p>
              <div className="flex items-baseline gap-1">
                <span className="font-display text-5xl font-bold text-white">
                  {t.price}
                </span>
                <span className="text-zinc-500 text-sm">{t.period}</span>
              </div>
              <p className="mt-3 text-sm text-zinc-400">{t.desc}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <Check
                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                      t.highlight ? "text-[#FFB800]" : "text-[#00F0FF]"
                    }`}
                  />
                  <span className="text-zinc-300 leading-relaxed">{f}</span>
                </li>
              ))}
            </ul>

            <Button
              data-testid={`pricing-cta-${t.name.toLowerCase()}`}
              className={`w-full py-6 rounded-xl font-semibold transition-all ${
                t.highlight
                  ? "bg-[#FFB800] hover:bg-[#F5A623] text-black shadow-[0_0_24px_rgba(255,184,0,0.45)] hover:shadow-[0_0_40px_rgba(255,184,0,0.7)]"
                  : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
              }`}
            >
              {t.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
