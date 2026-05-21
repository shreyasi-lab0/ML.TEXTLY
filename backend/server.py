from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Form
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import io
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime, timezone

import requests
from bs4 import BeautifulSoup
from pypdf import PdfReader
from docx import Document as DocxDocument

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI(title="Textly — AI Text Summarizer")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class SummarizeRequest(BaseModel):
    text: str = Field(..., min_length=20)
    min_words: int = Field(default=100)        # 100 | 200 | 300 | 400
    style: str = Field(default="paragraph")    # paragraph | bullets | takeaways
    tone: str = Field(default="professional")  # professional | casual | academic | simple | persuasive


class SummarizeUrlRequest(BaseModel):
    url: str
    min_words: int = Field(default=100)
    style: str = Field(default="paragraph")
    tone: str = Field(default="professional")


class SummarizeResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    summary: str
    original_word_count: int
    summary_word_count: int
    reading_time_min: float
    source: str  # "text" | "url" | "file"
    created_at: datetime


# ---------- Helpers ----------
def _word_count(s: str) -> int:
    return len([w for w in s.strip().split() if w])


def _build_system_prompt(min_words: int, style: str, tone: str) -> str:
    bands = {
        100: "Write a summary of MORE THAN 100 words (target 100–180 words).",
        200: "Write a summary of MORE THAN 200 words (target 200–300 words).",
        300: "Write a summary of MORE THAN 300 words (target 300–420 words).",
        400: "Write a summary of MORE THAN 400 words (target 400–550 words).",
    }
    length_instr = bands.get(int(min_words), bands[100])

    style_map = {
        "paragraph": "Format as clean flowing prose paragraphs.",
        "bullets": "Format as a clean bulleted list (use '- ' for each bullet).",
        "takeaways": "Format as 'Key Takeaways:' followed by 5–8 numbered, punchy insights.",
    }
    tone_map = {
        "professional": "Use a polished, business-ready professional tone.",
        "casual": "Use a friendly, conversational casual tone (still accurate).",
        "academic": "Use a formal academic tone with precise terminology.",
        "simple": "Use simple plain English suitable for a general audience (avoid jargon).",
        "persuasive": "Use a persuasive, confident tone that emphasizes impact and importance.",
    }

    return (
        "You are Textly, a precision AI text summarizer. Summarize the user's text accurately, "
        "preserving original meaning and key facts. " + length_instr + " "
        + style_map.get(style, style_map["paragraph"]) + " "
        + tone_map.get(tone, tone_map["professional"]) +
        " Do not add preambles, meta-commentary, or disclaimers. Output ONLY the summary."
    )


async def _run_llm(system_prompt: str, user_text: str) -> str:
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=str(uuid.uuid4()),
        system_message=system_prompt,
    ).with_model("anthropic", "claude-sonnet-4-5-20250929")
    out = await chat.send_message(UserMessage(text=user_text))
    out = (out or "").strip()
    if not out:
        raise HTTPException(status_code=502, detail="Empty response from LLM")
    return out


async def _persist(summary: str, src_text: str, source: str, meta: dict) -> SummarizeResponse:
    s_words = _word_count(summary)
    o_words = _word_count(src_text)
    reading_time = round(s_words / 200.0, 2) if s_words else 0.0
    record_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc)
    doc = {
        "id": record_id,
        "summary": summary,
        "original_word_count": o_words,
        "summary_word_count": s_words,
        "reading_time_min": reading_time,
        "source": source,
        "created_at": created_at.isoformat(),
        **meta,
    }
    try:
        await db.summaries.insert_one(doc)
    except Exception:
        logger.exception("Failed to persist summary; returning result anyway")
    return SummarizeResponse(
        id=record_id, summary=summary,
        original_word_count=o_words, summary_word_count=s_words,
        reading_time_min=reading_time, source=source, created_at=created_at,
    )


def _extract_text_from_url(url: str) -> str:
    if not (url.startswith("http://") or url.startswith("https://")):
        raise HTTPException(status_code=400, detail="URL must start with http(s)://")
    try:
        resp = requests.get(
            url,
            timeout=20,
            headers={"User-Agent": "Mozilla/5.0 TextlyBot/1.0"},
        )
        resp.raise_for_status()
    except requests.RequestException as e:
        raise HTTPException(status_code=400, detail=f"Could not fetch URL: {str(e)}")

    soup = BeautifulSoup(resp.text, "lxml")
    for tag in soup(["script", "style", "noscript", "header", "footer", "nav", "aside", "form"]):
        tag.decompose()
    article = soup.find("article")
    container = article or soup.find("main") or soup.body or soup
    text = container.get_text(separator="\n")
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    cleaned = "\n".join(lines)
    if _word_count(cleaned) < 30:
        raise HTTPException(status_code=400, detail="Not enough readable text at this URL.")
    return cleaned


def _extract_text_from_file(filename: str, data: bytes) -> str:
    ext = (filename or "").lower().rsplit(".", 1)[-1]
    try:
        if ext == "txt":
            return data.decode("utf-8", errors="ignore")
        if ext == "pdf":
            reader = PdfReader(io.BytesIO(data))
            parts = [p.extract_text() or "" for p in reader.pages]
            return "\n\n".join(parts)
        if ext in ("docx",):
            doc = DocxDocument(io.BytesIO(data))
            return "\n".join(p.text for p in doc.paragraphs if p.text)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Could not parse {ext.upper()} file: {str(e)}")
    raise HTTPException(status_code=400, detail=f"Unsupported file type: .{ext}")


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Textly Summarizer API", "status": "online"}


@api_router.post("/summarize", response_model=SummarizeResponse)
async def summarize(req: SummarizeRequest):
    prompt = _build_system_prompt(req.min_words, req.style, req.tone)
    summary = await _run_llm(prompt, req.text)
    return await _persist(summary, req.text, "text", {
        "min_words": req.min_words, "style": req.style, "tone": req.tone,
    })


@api_router.post("/summarize-url", response_model=SummarizeResponse)
async def summarize_url(req: SummarizeUrlRequest):
    text = _extract_text_from_url(req.url)
    prompt = _build_system_prompt(req.min_words, req.style, req.tone)
    summary = await _run_llm(prompt, text)
    return await _persist(summary, text, "url", {
        "url": req.url, "min_words": req.min_words, "style": req.style, "tone": req.tone,
    })


@api_router.post("/summarize-file", response_model=SummarizeResponse)
async def summarize_file(
    file: UploadFile = File(...),
    min_words: int = Form(100),
    style: str = Form("paragraph"),
    tone: str = Form("professional"),
):
    data = await file.read()
    text = _extract_text_from_file(file.filename or "upload", data)
    if _word_count(text) < 20:
        raise HTTPException(status_code=400, detail="File contains too little readable text.")
    prompt = _build_system_prompt(min_words, style, tone)
    summary = await _run_llm(prompt, text)
    return await _persist(summary, text, "file", {
        "filename": file.filename, "min_words": min_words, "style": style, "tone": tone,
    })


@api_router.get("/stats")
async def stats():
    count = await db.summaries.count_documents({})
    return {"total_summaries": count}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
