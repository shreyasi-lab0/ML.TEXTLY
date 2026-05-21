import React from "react";
import { SegmentedControl } from "./Primitives";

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

const ControlGroup = ({ label, children }) => (
  <div className="flex flex-col gap-2">
    <span className="text-xs uppercase tracking-widest text-zinc-500">{label}</span>
    {children}
  </div>
);

const ControlsBar = ({ minWords, style, tone, onMinWords, onStyle, onTone }) => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
    <ControlGroup label="Length">
      <SegmentedControl options={WORD_RANGES} value={minWords} onChange={onMinWords} testIdPrefix="length" />
    </ControlGroup>
    <ControlGroup label="Style">
      <SegmentedControl options={STYLES} value={style} onChange={onStyle} testIdPrefix="style" />
    </ControlGroup>
    <ControlGroup label="Tone">
      <SegmentedControl options={TONES} value={tone} onChange={onTone} testIdPrefix="tone" />
    </ControlGroup>
  </div>
);

export default ControlsBar;
