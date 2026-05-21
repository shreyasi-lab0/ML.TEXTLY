import React, { useRef } from "react";
import { toast } from "sonner";
import { UploadCloud, X } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const SAMPLE = `Artificial intelligence is rapidly reshaping how knowledge workers handle information. From legal teams reviewing thousand-page contracts to researchers scanning entire journals overnight, the bottleneck has always been the same: human attention. Large language models, especially the latest generation released in 2025 and 2026, can now compress dense, jargon-heavy material into precise summaries while retaining nuance — a task that previously required senior analysts. Companies that adopt these tools report 30–50% productivity gains in research-heavy workflows, and the technology is becoming a non-negotiable layer of the modern software stack.`;

const ACCEPTED = /\.(pdf|docx|txt)$/i;

export const TextInputArea = ({ value, onChange, wordCount }) => (
  <div className="relative">
    <Textarea
      data-testid="summarize-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Paste an article, research paper, contract or any text…"
      className="min-h-[220px] resize-y bg-black/50 border-white/10 text-white placeholder:text-zinc-600 rounded-xl text-base leading-relaxed focus-visible:ring-1 focus-visible:ring-[#FFB800] focus-visible:border-[#FFB800]"
    />
    <div className="absolute bottom-3 right-4 text-xs font-mono text-zinc-500">
      {value.length.toLocaleString()} chars · {wordCount.toLocaleString()} words
    </div>
  </div>
);

export const UrlInputArea = ({ value, onChange }) => (
  <div className="flex flex-col gap-2">
    <Input
      data-testid="summarize-url-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="https://example.com/article-to-summarize"
      className="h-14 bg-black/50 border-white/10 text-white placeholder:text-zinc-600 rounded-xl text-base focus-visible:ring-1 focus-visible:ring-[#FFB800] focus-visible:border-[#FFB800]"
    />
    <p className="text-xs text-zinc-500 pl-1">
      Textly fetches the page, extracts the article body, and summarizes it.
    </p>
  </div>
);

const FilePreview = ({ file, onClear }) => (
  <div className="flex items-center justify-center gap-2 text-sm text-white">
    <span className="font-mono">{file.name}</span>
    <span className="text-zinc-500">· {(file.size / 1024).toFixed(1)} KB</span>
    <button
      type="button"
      data-testid="clear-file-btn"
      onClick={(e) => { e.stopPropagation(); onClear(); }}
      className="ml-2 p-1 rounded hover:bg-white/10"
    >
      <X className="w-3.5 h-3.5 text-zinc-400" />
    </button>
  </div>
);

const FileEmptyState = () => (
  <>
    <p className="text-sm text-white font-medium">
      Drop a file here or click to browse
    </p>
    <p className="text-xs text-zinc-500 mt-1">
      Supports .pdf · .docx · .txt — no size limit
    </p>
  </>
);

export const FileInputArea = ({ file, onPick, onClear }) => {
  const inputRef = useRef(null);
  const handleClick = () => inputRef.current?.click();
  const handleChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!ACCEPTED.test(f.name)) {
      toast.error("Only .pdf, .docx, .txt are supported.");
      return;
    }
    onPick(f);
  };
  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f && ACCEPTED.test(f.name)) onPick(f);
    else toast.error("Only .pdf, .docx, .txt are supported.");
  };
  const handleClear = () => {
    onClear();
    if (inputRef.current) inputRef.current.value = "";
  };
  return (
    <div
      data-testid="file-dropzone"
      onClick={handleClick}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="border border-dashed border-white/15 rounded-xl bg-black/40 hover:border-[#FFB800]/40 hover:bg-black/60 transition-all px-6 py-10 text-center cursor-pointer"
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        onChange={handleChange}
        className="hidden"
        data-testid="file-input"
      />
      <UploadCloud className="w-7 h-7 text-[#FFB800] mx-auto mb-3" />
      {file ? <FilePreview file={file} onClear={handleClear} /> : <FileEmptyState />}
    </div>
  );
};

export { SAMPLE };
