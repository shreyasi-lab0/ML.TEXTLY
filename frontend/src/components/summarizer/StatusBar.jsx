import React from "react";

const StatusBar = ({ mode, onLoadSample }) => (
  <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
    <div className="flex items-center gap-3">
      <div className="relative">
        <span className="absolute inset-0 rounded-full bg-emerald-400/40 blur-md animate-pulse" />
        <span className="relative block w-2 h-2 rounded-full bg-emerald-400" />
      </div>
      <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
        Textly Engine · Online · Free
      </span>
    </div>
    {mode === "text" && (
      <button
        data-testid="load-sample-btn"
        onClick={onLoadSample}
        className="text-xs text-[#00F0FF] hover:text-white transition-colors font-medium uppercase tracking-wider"
      >
        Load sample text
      </button>
    )}
  </div>
);

export default StatusBar;
