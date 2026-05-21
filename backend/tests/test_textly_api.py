"""
Backend regression tests for Textly Summarizer API.
Covers: root, /api/summarize (text/url/file), validation errors, /api/stats.
"""
import io
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://brief-hub-12.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

SAMPLE_TEXT = (
    "Artificial intelligence is rapidly reshaping how knowledge workers handle information. "
    "From legal teams reviewing thousand-page contracts to researchers scanning entire journals overnight, "
    "the bottleneck has always been the same: human attention. Large language models, especially the latest "
    "generation released in 2025 and 2026, can now compress dense, jargon-heavy material into precise summaries "
    "while retaining nuance. Companies that adopt these tools report 30 to 50 percent productivity gains in "
    "research-heavy workflows, and the technology is becoming a non-negotiable layer of the modern software stack."
) * 2


@pytest.fixture(scope="session")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------------------- Root --------------------
def test_root_status(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "online"
    assert "Textly" in data.get("message", "")


# -------------------- /api/summarize --------------------
@pytest.mark.parametrize("min_words,style,tone", [
    (100, "paragraph", "professional"),
    (200, "bullets", "academic"),
])
def test_summarize_text_variants(session, min_words, style, tone):
    payload = {"text": SAMPLE_TEXT, "min_words": min_words, "style": style, "tone": tone}
    r = session.post(f"{API}/summarize", json=payload, timeout=120)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["source"] == "text"
    assert "summary" in data and len(data["summary"]) > 0
    assert data["summary_word_count"] >= 50  # at least roughly respects target
    assert "id" in data
    if style == "bullets":
        assert "-" in data["summary"] or "•" in data["summary"]


def test_summarize_text_too_short_returns_422(session):
    r = session.post(f"{API}/summarize", json={"text": "hi"})
    assert r.status_code == 422


# -------------------- /api/summarize-url --------------------
def test_summarize_url_valid(session):
    payload = {
        "url": "https://en.wikipedia.org/wiki/Artificial_intelligence",
        "min_words": 100, "style": "paragraph", "tone": "professional",
    }
    r = session.post(f"{API}/summarize-url", json=payload, timeout=180)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["source"] == "url"
    assert data["summary_word_count"] >= 50


def test_summarize_url_invalid_scheme(session):
    r = session.post(f"{API}/summarize-url", json={"url": "ftp://example.com"})
    assert r.status_code == 400


# -------------------- /api/summarize-file --------------------
def test_summarize_file_txt(session):
    files = {"file": ("sample.txt", io.BytesIO(SAMPLE_TEXT.encode("utf-8")), "text/plain")}
    data = {"min_words": "100", "style": "paragraph", "tone": "casual"}
    # Use a fresh session (no JSON header)
    r = requests.post(f"{API}/summarize-file", files=files, data=data, timeout=120)
    assert r.status_code == 200, r.text
    j = r.json()
    assert j["source"] == "file"
    assert j["summary_word_count"] >= 50


def test_summarize_file_unsupported_ext(session):
    files = {"file": ("sample.exe", io.BytesIO(b"junk binary"), "application/octet-stream")}
    data = {"min_words": "100", "style": "paragraph", "tone": "casual"}
    r = requests.post(f"{API}/summarize-file", files=files, data=data, timeout=30)
    assert r.status_code == 400


# -------------------- /api/stats --------------------
def test_stats_returns_count(session):
    r = session.get(f"{API}/stats")
    assert r.status_code == 200
    data = r.json()
    assert "total_summaries" in data
    assert isinstance(data["total_summaries"], int)
    assert data["total_summaries"] >= 1
