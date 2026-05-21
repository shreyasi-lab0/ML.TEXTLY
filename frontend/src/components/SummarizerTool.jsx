import React, { useMemo, useRef, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import {
  Wand2,
  Copy,
  Download,
  RotateCcw,
  Loader2,
  FileText,
  Clock,
  Hash,
  Zap,
  Link2,
  UploadCloud,
  Type as TypeIcon,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const WORD_RANGES = [
  { v: 100, label: ">100" },
  { v: 200, label: ">200" },
  { v: 300, label: ">300" },
  { v: 400, label: ">400" },
];
const STYLES = [
  { v: "paragraph", label: "Paragraph" },
  { v: "bullets", label: "Bullets" },
  { v: "takeaways", label: "Takeaways" },
];
const TONES = [
  { v: "professional", label: "Professional" },
  { v: "casual", label: "Casual" },
  { v: "academic", label: "Academic" },
  { v: "simple", label: "Simple" },
  { v: "persuasive", label: "Persuasive" },
];
const MODES = [
  { v: "text", label: "Text", icon: TypeIcon },
  { v: "url", label: "URL", icon: Link2 },
  { v: "file", label: "File", icon: UploadCloud },
];

const SAMPLE = `Artificial intelligence is rapidly reshaping how knowledge workers handle information. From legal teams reviewing thousand-page contracts to researchers scanning entire journals overnight, the bottleneck has always been the same: human attention. Large language models, especially the latest generation released in 2025 and 2026, can now compress dense, jargon-heavy material into precise summaries while retaining nuance — a task that previously required senior analysts. Companies that adopt these tools report 30–50% productivity gains in research-heavy workflows, and the technology is becoming a non-negotiable layer of the modern software stack.`;

const StatPill = ({ icon: Icon, value, label, testid }) => (
  <div
    data-testid={testid}
    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-black/40 border border-white/5"
  >
    <Icon className="w-3.5 h-3.5 text-[#FFB800]" />
    <span className="font-mono text-sm text-white">{value}</span>
    <span className="text-xs text-zinc-500 uppercase tracking-wider">{label}</span>
  </div>
);

const SegmentedControl = ({ options, value, onChange, testIdPrefix }) => (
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

const SummarizerTool = () => {
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState(null);

  const [minWords, setMinWords] = useState(100);
  const [style, setStyle] = useState("paragraph");
  const [tone, setTone] = useState("professional");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const fileInputRef = useRef(null);

  const wordCount = useMemo(
    () => text.trim().split(/\s+/).filter(Boolean).length,
    [text]
  );

  const canRun = useMemo(() => {
    if (mode === "text") return wordCount >= 5;
    if (mode === "url") return /^https?:\/\/\S+/.test(url.trim());
    if (mode === "file") return !!file;
    return false;
  }, [mode, wordCount, url, file]);

  const handleSummarize = async () => {
    if (!canRun) {
      toast.error(
        mode === "text"
          ? "Paste at least a few words."
          : mode === "url"
          ? "Enter a valid http(s) URL."
          : "Choose a .pdf, .docx or .txt file."
      );
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      let res;
      if (mode === "text") {
        res = await axios.post(`${API}/summarize`, {
          text, min_words: minWords, style, tone,
        });
      } else if (mode === "url") {
        res = await axios.post(`${API}/summarize-url`, {
          url, min_words: minWords, style, tone,
        });
      } else {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("min_words", String(minWords));
        fd.append("style", style);
        fd.append("tone", tone);
        res = await axios.post(`${API}/summarize-file`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setResult(res.data);
      toast.success("Summary ready");
    } catch (e) {
      const msg = e?.response?.data?.detail || "Summarization failed";
      toast.error(typeof msg === "string" ? msg : "Summarization failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result?.summary) return;
    await navigator.clipboard.writeText(result.summary);
    toast.success("Copied to clipboard");
  };
  const handleDownload = () => {
    if (!result?.summary) return;
    const blob = new Blob([result.summary], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `textly-summary-${result.id.slice(0, 8)}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const handleReset = () => {
    setText(""); setUrl(""); setFile(null); setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onFilePick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const okExt = /\.(pdf|docx|txt)$/i.test(f.name);
    if (!okExt) {
      toast.error("Only .pdf, .docx, .txt are supported.");
      return;
    }
    setFile(f);
  };

  return (
    <section
      id="summarize"
      data-testid="summarizer-section"
      className="relative px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto pb-24"
    >
      <div
        data-testid="summarizer-card"
        className="glass-strong rounded-3xl p-6 sm:p-10 amber-glow"
      >
        {/* Status row */}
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
              onClick={() => setText(SAMPLE)}
              className="text-xs text-[#00F0FF] hover:text-white transition-colors font-medium uppercase tracking-wider"
            >
              Load sample text
            </button>
          )}
        </div>

        {/* Mode tabs */}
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
                onClick={() => { setMode(m.v); setResult(null); }}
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

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-zinc-500">Length</span>
            <SegmentedControl
              options={WORD_RANGES}
              value={minWords}
              onChange={setMinWords}
              testIdPrefix="length"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-zinc-500">Style</span>
            <SegmentedControl
              options={STYLES}
              value={style}
              onChange={setStyle}
              testIdPrefix="style"
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-widest text-zinc-500">Tone</span>
            <SegmentedControl
              options={TONES}
              value={tone}
              onChange={setTone}
              testIdPrefix="tone"
            />
          </div>
        </div>

        {/* Input area */}
        {mode === "text" && (
          <div className="relative">
            <Textarea
              data-testid="summarize-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste an article, research paper, contract or any text…"
              className="min-h-[220px] resize-y bg-black/50 border-white/10 text-white placeholder:text-zinc-600 rounded-xl text-base leading-relaxed focus-visible:ring-1 focus-visible:ring-[#FFB800] focus-visible:border-[#FFB800]"
            />
            <div className="absolute bottom-3 right-4 text-xs font-mono text-zinc-500">
              {text.length.toLocaleString()} chars · {wordCount.toLocaleString()} words
            </div>
          </div>
        )}

        {mode === "url" && (
          <div className="flex flex-col gap-2">
            <Input
              data-testid="summarize-url-input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/article-to-summarize"
              className="h-14 bg-black/50 border-white/10 text-white placeholder:text-zinc-600 rounded-xl text-base focus-visible:ring-1 focus-visible:ring-[#FFB800] focus-visible:border-[#FFB800]"
            />
            <p className="text-xs text-zinc-500 pl-1">
              Textly fetches the page, extracts the article body, and summarizes it.
            </p>
          </div>
        )}

        {mode === "file" && (
          <div
            data-testid="file-dropzone"
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const f = e.dataTransfer.files?.[0];
              if (f && /\.(pdf|docx|txt)$/i.test(f.name)) setFile(f);
              else toast.error("Only .pdf, .docx, .txt are supported.");
            }}
            className="border border-dashed border-white/15 rounded-xl bg-black/40 hover:border-[#FFB800]/40 hover:bg-black/60 transition-all px-6 py-10 text-center cursor-pointer"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={onFilePick}
              className="hidden"
              data-testid="file-input"
            />
            <UploadCloud className="w-7 h-7 text-[#FFB800] mx-auto mb-3" />
            {file ? (
              <div className="flex items-center justify-center gap-2 text-sm text-white">
                <span className="font-mono">{file.name}</span>
                <span className="text-zinc-500">
                  · {(file.size / 1024).toFixed(1)} KB
                </span>
                <button
                  type="button"
                  data-testid="clear-file-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="ml-2 p-1 rounded hover:bg-white/10"
                >
                  <X className="w-3.5 h-3.5 text-zinc-400" />
                </button>
              </div>
            ) : (
              <>
                <p className="text-sm text-white font-medium">
                  Drop a file here or click to browse
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Supports .pdf · .docx · .txt — no size limit
                </p>
              </>
            )}
          </div>
        )}

        {/* Action row */}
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
              onClick={handleReset}
              disabled={loading}
              className="text-zinc-400 hover:text-white hover:bg-white/5"
            >
              <RotateCcw className="w-4 h-4 mr-1.5" /> Reset
            </Button>
            <Button
              data-testid="summarize-btn"
              onClick={handleSummarize}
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

        {/* Output */}
        {result && (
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
                value={
                  result.original_word_count > 0
                    ? `${Math.max(0, Math.round((1 - result.summary_word_count / result.original_word_count) * 100))}%`
                    : "—"
                }
                label="Compressed"
                testid="result-stat-compression"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default SummarizerTool;
