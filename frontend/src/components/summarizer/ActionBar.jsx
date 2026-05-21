import React from "react";
import { Wand2, RotateCcw, Loader2, Hash, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatPill } from "./Primitives";

const ActionBar = ({ mode, wordCount, loading, canRun, onReset, onSummarize }) => (
  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
    <div className="flex flex-wrap items-center gap-2">
      {mode === "text" && (
        <>
          <StatPill icon={Hash} value={wordCount.toLocaleString()} label="Words" testid="stat-words" />
          <StatPill icon={Clock} value={`${Math.max(1, Math.round(wordCount / 200))}m`} label="Read" testid="stat-read" />
        </>
      )}
    </div>
    <div className="flex items-center gap-2">
      <Button
        variant="ghost"
        data-testid="reset-btn"
        onClick={onReset}
        disabled={loading}
        className="text-zinc-400 hover:text-white hover:bg-white/5"
      >
        <RotateCcw className="w-4 h-4 mr-1.5" /> Reset
      </Button>
      <Button
        data-testid="summarize-btn"
        onClick={onSummarize}
        disabled={loading || !canRun}
        className="bg-[#FFB800] hover:bg-[#F5A623] text-black font-semibold rounded-lg px-6 py-6 shadow-[0_0_24px_rgba(255,184,0,0.4)] hover:shadow-[0_0_36px_rgba(255,184,0,0.7)] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Synthesizing…
          </>
        ) : (
          <>
            <Wand2 className="w-4 h-4 mr-2" /> Summarize
          </>
        )}
      </Button>
    </div>
  </div>
);

export default ActionBar;
