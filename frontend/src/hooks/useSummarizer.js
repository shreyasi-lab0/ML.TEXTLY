import { useMemo, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const URL_REGEX = /^https?:\/\/\S+/;
const MIN_TEXT_WORDS = 5;

const ERROR_MESSAGES = {
  text: "Paste at least a few words.",
  url: "Enter a valid http(s) URL.",
  file: "Choose a .pdf, .docx or .txt file.",
};

const wordsIn = (s) => s.trim().split(/\s+/).filter(Boolean).length;

const buildTextPayload = (text, minWords, style, tone) =>
  axios.post(`${API}/summarize`, {
    text, min_words: minWords, style, tone,
  });

const buildUrlPayload = (url, minWords, style, tone) =>
  axios.post(`${API}/summarize-url`, {
    url, min_words: minWords, style, tone,
  });

const buildFilePayload = (file, minWords, style, tone) => {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("min_words", String(minWords));
  fd.append("style", style);
  fd.append("tone", tone);
  return axios.post(`${API}/summarize-file`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

const sendSummarizeRequest = (mode, payload) => {
  if (mode === "text") {
    return buildTextPayload(payload.text, payload.minWords, payload.style, payload.tone);
  }
  if (mode === "url") {
    return buildUrlPayload(payload.url, payload.minWords, payload.style, payload.tone);
  }
  return buildFilePayload(payload.file, payload.minWords, payload.style, payload.tone);
};

const canRunForMode = (mode, { text, url, file, wordCount }) => {
  if (mode === "text") return wordCount >= MIN_TEXT_WORDS;
  if (mode === "url") return URL_REGEX.test(url.trim());
  return !!file;
};

export const useSummarizer = () => {
  const [mode, setMode] = useState("text");
  const [text, setText] = useState("");
  const [url, setUrl] = useState("");
  const [file, setFile] = useState(null);
  const [minWords, setMinWords] = useState(100);
  const [style, setStyle] = useState("paragraph");
  const [tone, setTone] = useState("professional");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const wordCount = useMemo(() => wordsIn(text), [text]);

  const canRun = useMemo(
    () => canRunForMode(mode, { text, url, file, wordCount }),
    [mode, text, url, file, wordCount]
  );

  const changeMode = useCallback((next) => {
    setMode(next);
    setResult(null);
  }, []);

  const reset = useCallback(() => {
    setText("");
    setUrl("");
    setFile(null);
    setResult(null);
  }, []);

  const summarize = useCallback(async () => {
    if (!canRun) {
      toast.error(ERROR_MESSAGES[mode]);
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await sendSummarizeRequest(mode, {
        text, url, file, minWords, style, tone,
      });
      setResult(res.data);
      toast.success("Summary ready");
    } catch (e) {
      const msg = e?.response?.data?.detail || "Summarization failed";
      const safeMsg = typeof msg === "string" ? msg : "Summarization failed";
      toast.error(safeMsg);
    } finally {
      setLoading(false);
    }
  }, [canRun, mode, text, url, file, minWords, style, tone]);

  return {
    mode, text, url, file,
    minWords, style, tone,
    loading, result, wordCount, canRun,
    setText, setUrl, setFile,
    setMinWords, setStyle, setTone,
    changeMode, reset, summarize, setResult,
  };
};
