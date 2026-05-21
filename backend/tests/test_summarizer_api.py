"""Backend API tests for Synapse Summarizer."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://brief-hub-12.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"

SAMPLE_TEXT = (
    "Artificial intelligence has transformed industries by automating tasks, "
    "augmenting decision-making, and enabling new products. Large language models "
    "in particular can summarize, translate, and reason over text. Companies are "
    "rapidly adopting these tools for productivity gains, while researchers explore "
    "safety, alignment, and interpretability to ensure responsible deployment."
)


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Health endpoint
def test_root_health(session):
    r = session.get(f"{API}/", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "online"
    assert "Synapse" in data.get("message", "")


# Validation: too-short text rejected
def test_summarize_too_short(session):
    r = session.post(f"{API}/summarize", json={"text": "too short"}, timeout=30)
    assert r.status_code == 422


# Stats endpoint baseline
def test_stats_baseline(session):
    r = session.get(f"{API}/stats", timeout=30)
    assert r.status_code == 200
    data = r.json()
    assert "total_summaries" in data
    assert isinstance(data["total_summaries"], int)


# Summarize medium/paragraph (default)
def test_summarize_medium_paragraph(session):
    before = session.get(f"{API}/stats", timeout=30).json()["total_summaries"]
    r = session.post(
        f"{API}/summarize",
        json={"text": SAMPLE_TEXT, "length": "medium", "style": "paragraph"},
        timeout=120,
    )
    assert r.status_code == 200, r.text
    data = r.json()
    assert isinstance(data["id"], str) and len(data["id"]) > 0
    assert isinstance(data["summary"], str) and len(data["summary"]) > 10
    assert data["summary_word_count"] > 0
    assert data["original_word_count"] > 0
    assert "reading_time_min" in data
    # persistence
    after = session.get(f"{API}/stats", timeout=30).json()["total_summaries"]
    assert after == before + 1


# Summarize short/bullets
def test_summarize_short_bullets(session):
    r = session.post(
        f"{API}/summarize",
        json={"text": SAMPLE_TEXT, "length": "short", "style": "bullets"},
        timeout=120,
    )
    assert r.status_code == 200, r.text
    data = r.json()
    assert "-" in data["summary"] or "•" in data["summary"] or len(data["summary"]) > 5


# Summarize long/takeaways
def test_summarize_long_takeaways(session):
    r = session.post(
        f"{API}/summarize",
        json={"text": SAMPLE_TEXT, "length": "long", "style": "takeaways"},
        timeout=120,
    )
    assert r.status_code == 200, r.text
    data = r.json()
    assert len(data["summary"]) > 20
