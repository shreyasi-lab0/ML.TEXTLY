import React, { useCallback } from "react";
import { useSummarizer } from "@/hooks/useSummarizer";
import StatusBar from "./summarizer/StatusBar";
import ModeTabs from "./summarizer/ModeTabs";
import ControlsBar from "./summarizer/ControlsBar";
import {
  TextInputArea,
  UrlInputArea,
  FileInputArea,
  SAMPLE,
} from "./summarizer/Inputs";
import ActionBar from "./summarizer/ActionBar";
import OutputPanel from "./summarizer/OutputPanel";

const InputArea = ({ mode, state }) => {
  if (mode === "text") {
    return (
      <TextInputArea
        value={state.text}
        onChange={state.setText}
        wordCount={state.wordCount}
      />
    );
  }
  if (mode === "url") {
    return <UrlInputArea value={state.url} onChange={state.setUrl} />;
  }
  return (
    <FileInputArea
      file={state.file}
      onPick={state.setFile}
      onClear={() => state.setFile(null)}
    />
  );
};

const SummarizerTool = () => {
  const s = useSummarizer();
  const loadSample = useCallback(() => s.setText(SAMPLE), [s]);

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
        <StatusBar mode={s.mode} onLoadSample={loadSample} />
        <ModeTabs mode={s.mode} onChange={s.changeMode} />
        <ControlsBar
          minWords={s.minWords} style={s.style} tone={s.tone}
          onMinWords={s.setMinWords} onStyle={s.setStyle} onTone={s.setTone}
        />
        <InputArea mode={s.mode} state={s} />
        <ActionBar
          mode={s.mode}
          wordCount={s.wordCount}
          loading={s.loading}
          canRun={s.canRun}
          onReset={s.reset}
          onSummarize={s.summarize}
        />
        <OutputPanel result={s.result} />
      </div>
    </section>
  );
};

export default SummarizerTool;
