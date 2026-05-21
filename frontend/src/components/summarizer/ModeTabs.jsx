import React from "react";
import { Type as TypeIcon, Link2, UploadCloud } from "lucide-react";

const MODES = [
  { v: "text", label: "Text", icon: TypeIcon },
  { v: "url", label: "URL", icon: Link2 },
  { v: "file", label: "File", icon: UploadCloud },
];

const ModeTabs = ({ mode, onChange }) => (
  <div
    data-testid="mode-tabs"
    className="inline-flex bg-black/40 border border-white/5 rounded-xl p-1 mb-6"
  >
    {MODES.map((m) => {
      const active = mode === m.v;
      const Icon = m.icon;
      return (
        <button
          key={m.v}
          type="button"
          data-testid={`mode-${m.v}`}
          onClick={() => onChange(m.v)}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
            active
              ? "bg-[#FFB800] text-black shadow-[0_0_15px_rgba(255,184,0,0.4)]"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          <Icon className="w-4 h-4" /> {m.label}
        </button>
      );
    })}
  </div>
);

export default ModeTabs;
