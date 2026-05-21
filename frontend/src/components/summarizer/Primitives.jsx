import React from "react";

export const StatPill = ({ icon: Icon, value, label, testid }) => (
  <div
    data-testid={testid}
    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/40 border border-white/5"
  >
    <Icon className="w-3.5 h-3.5 text-[#FFB800]" />
    <span className="font-mono text-sm text-white">{value}</span>
    <span className="text-xs text-zinc-500 uppercase tracking-wider">{label}</span>
  </div>
);

export const SegmentedControl = ({ options, value, onChange, testIdPrefix }) => (
  <div
    data-testid={`${testIdPrefix}-control`}
    className="inline-flex bg-black/40 border border-white/5 rounded-lg p-1 flex-wrap"
  >
    {options.map((o) => {
      const active = value === o.v;
      return (
        <button
          key={o.v}
          type="button"
          data-testid={`${testIdPrefix}-${o.v}`}
          onClick={() => onChange(o.v)}
          aria-pressed={active}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all ${
            active
              ? "bg-[#FFB800] text-black shadow-[0_0_15px_rgba(255,184,0,0.4)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          {o.label}
        </button>
      );
    })}
  </div>
);
