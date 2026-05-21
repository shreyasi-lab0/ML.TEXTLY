# Textly — Free AI Text Summarizer (PRD)

## Original Problem Statement
A professional, dark-themed, gaming-3D text summarizer (originally branded Synapse). User revamp: rename to **Textly**, remove pricing/reviews, make it 100% free, add URL + File input modes, replace short/medium/long with `>100/>200/>300/>400` word ranges, add **Tone** selector (Professional / Casual / Academic / Simple / Persuasive), hide "Made with Emergent" badge, deliver Lab Report PDF + PPTX (10–12 pages).

## Vision
A free, polished, no-signup AI summarization tool that gives professionals fine-grained control over length, style and tone of every output.

## Tech Stack
- **Frontend:** React 19 + Tailwind + Shadcn UI + vanilla Three.js
- **Backend:** FastAPI + Motor (MongoDB) + pypdf + python-docx + BeautifulSoup4
- **AI:** Anthropic Claude Sonnet 4.5 via Emergent Universal LLM Key

## What's Implemented (May 2026 — Iteration 2)
- Brand-wide rename Synapse → **Textly** (header, footer, copy, page title)
- Removed Pricing and Testimonials sections
- Hidden "Made with Emergent" badge
- **Three input modes:** Text · URL · File (PDF / DOCX / TXT, no size limit)
- **Length:** `>100, >200, >300, >400` word minimums
- **Style:** Paragraph / Bullets / Key Takeaways
- **Tone:** Professional / Casual / Academic / Simple / Persuasive
- Vanilla Three.js premium backdrop (icosahedron + ring + starfield + pointer parallax)
- Stats panel (source words, summary words, reading time, compression %)
- Copy to clipboard + .txt download
- Backend endpoints: `GET /api/`, `POST /api/summarize`, `POST /api/summarize-url`, `POST /api/summarize-file`, `GET /api/stats`
- Testing: 9/9 backend tests passing (live LLM)

## Deliverables (files only, not hosted)
- `/app/deliverables/Textly_Lab_Report.pdf` — 11-page lab report
- `/app/deliverables/Textly_Presentation.pptx` — 12-slide PowerPoint

## Backlog (P1)
- Server-side file-size cap & per-IP rate limiting (public + free)
- Optional user accounts with summary history
- Cross-lingual summarization (input EN → output FR etc.)
- Browser extension to summarize the current tab

## Backlog (P2)
- Inline source citations
- Async batch summarization for very large corpora
- Folders / tagging for saved summaries
