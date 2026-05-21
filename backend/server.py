from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI(title="Synapse — Pro Text Summarizer")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class SummarizeRequest(BaseModel):
    text: str = Field(..., min_length=20, max_length=20000)
    length: str = Field(default="medium")  # short | medium | long
    style: str = Field(default="paragraph")  # paragraph | bullets | takeaways


class SummarizeResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    summary: str
    original_word_count: int
    summary_word_count: int
    reading_time_min: float
    created_at: datetime


def _word_count(s: str) -> int:
    return len([w for w in s.strip().split() if w])


def _build_prompt(length: str, style: str) -> str:
    length_map = {
        "short": "Produce a very concise summary in 2-3 sentences (max 60 words).",
        "medium": "Produce a balanced summary in 4-6 sentences (around 120 words).",
        "long": "Produce a thorough summary capturing all key arguments (around 250 words).",
    }
    style_map = {
        "paragraph": "Write the output as clean flowing prose paragraphs.",
        "bullets": "Write the output as a clean bulleted list (use '- ' for bullets).",
        "takeaways": "Write the output as 'Key Takeaways:' followed by 4-6 numbered, punchy insights.",
    }
    return (
        "You are Synapse, a professional AI text summarizer. "
        "Summarize the user's text accurately, preserving the original meaning and tone. "
        + length_map.get(length, length_map["medium"]) + " "
        + style_map.get(style, style_map["paragraph"]) +
        " Do not add commentary, disclaimers, or preambles. Output ONLY the summary."
    )


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Synapse Summarizer API", "status": "online"}


@api_router.post("/summarize", response_model=SummarizeResponse)
async def summarize(req: SummarizeRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")

    session_id = str(uuid.uuid4())
    system_message = _build_prompt(req.length, req.style)

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=session_id,
            system_message=system_message,
        ).with_model("anthropic", "claude-sonnet-4-5-20250929")

        user_msg = UserMessage(text=req.text)
        summary_text = await chat.send_message(user_msg)
        summary_text = (summary_text or "").strip()
        if not summary_text:
            raise HTTPException(status_code=502, detail="Empty response from LLM")
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("LLM summarization failed")
        raise HTTPException(status_code=502, detail=f"Summarization failed: {str(e)}")

    s_words = _word_count(summary_text)
    o_words = _word_count(req.text)
    reading_time = round(s_words / 200.0, 2) if s_words else 0.0

    record_id = str(uuid.uuid4())
    created_at = datetime.now(timezone.utc)

    doc = {
        "id": record_id,
        "summary": summary_text,
        "original_word_count": o_words,
        "summary_word_count": s_words,
        "reading_time_min": reading_time,
        "length": req.length,
        "style": req.style,
        "created_at": created_at.isoformat(),
    }
    try:
        await db.summaries.insert_one(doc)
    except Exception:
        logger.exception("Failed to persist summary; returning result anyway")

    return SummarizeResponse(
        id=record_id,
        summary=summary_text,
        original_word_count=o_words,
        summary_word_count=s_words,
        reading_time_min=reading_time,
        created_at=created_at,
    )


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
