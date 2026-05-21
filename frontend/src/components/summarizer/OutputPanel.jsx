import React from "react";
import { toast } from "sonner";
import { FileText, Copy, Download, Hash, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatPill } from "./Primitives";

const compressionPercent = (summaryWords, sourceWords) => {
  if (!sourceWords) return "—";
  const pct = Math.max(0, Math.round((1 - summaryWords / sourceWords) * 100));
  return `${pct}%`;
};

const downloadAsText = (id, text) => {
  const blob = new Blob([text], { type: "text/plain" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `textly-summary-${id.slice(0, 8)}.txt`;
  a.click();
  URL.revokeObjectURL(a.href);
};

const OutputPanel = ({ result }) => {
  if (!result) return null;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.summary);
    toast.success("Copied to clipboard");
  };
  const handleDownload = () => downloadAsText(result.id, result.summary);

  return (
    <div
      data-testid="summary-output"
      className="mt-8 pt-8 border-t border-white/5 animate-float-up"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#00F0FF]" />
          <h3 className="font-display text-lg font-semibold text-white">Summary</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" data-testid="copy-btn" onClick={handleCopy}
            className="text-zinc-300 hover:text-white hover:bg-white/5">
            <Copy className="w-3.5 h-3.5 mr-1.5" /> Copy
          </Button>
          <Button size="sm" variant="ghost" data-testid="download-btn" onClick={handleDownload}
            className="text-zinc-300 hover:text-white hover:bg-white/5">
            <Download className="w-3.5 h-3.5 mr-1.5" /> Download
          </Button>
        </div>
      </div>

      <div
        data-testid="summary-text"
        className="bg-black/40 rounded-xl p-5 sm:p-6 border border-white/5 text-zinc-200 leading-relaxed whitespace-pre-wrap"
      >
        {result.summary}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <StatPill icon={Hash} value={result.summary_word_count} label="Summary" testid="result-stat-summary-words" />
        <StatPill icon={Hash} value={result.original_word_count} label="Source" testid="result-stat-source-words" />
        <StatPill icon={Clock} value={`${result.reading_time_min}m`} label="Read" testid="result-stat-reading" />
        <StatPill
          icon={Zap}
          value={compressionPercent(result.summary_word_count, result.original_word_count)}
          label="Compressed"
          testid="result-stat-compression"
        />
      </div>
    </div>
  );
};

export default OutputPanel;
