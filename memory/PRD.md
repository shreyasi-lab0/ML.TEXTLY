# Synapse — Pro Text Summarizer (PRD)

## Original Problem Statement
TOPIC - "TEXT SUMMARIZER". Professional website with proper customisations. Dark theme, clean and gentle, with a gaming background. 3D in the background. Must be very professional (intended to be sold).

## Vision
A premium, SaaS-ready AI text summarizer with a dark gaming aesthetic, immersive 3D background, and acquisition-grade landing-page polish.

## Tech Stack
- **Frontend:** React 19 + Tailwind + Shadcn UI + vanilla Three.js (gaming wireframe scene)
- **Backend:** FastAPI + Motor (MongoDB)
- **AI:** Claude Sonnet 4.5 via Emergent Universal LLM Key (emergentintegrations)

## Personas
- Knowledge workers, analysts, researchers, legal teams, students.
- Indie buyers/operators evaluating to acquire the site.

## Core Features (Implemented — May 2026)
- 3D vanilla Three.js gaming background (amber icosahedron + cyan torus + starfield).
- Hero with animated headline.
- Summarizer tool: length (short/medium/long) × style (paragraph/bullets/takeaways).
- Live word/char/reading-time stats, copy + download summary, sample-text loader.
- Features bento grid, 3-tier pricing (Free/Pro/Enterprise w/ animated tracing border), testimonials, big CTA footer.
- Sonner toast notifications.
- Sticky glassmorphism header with mobile menu.

## Backend Endpoints
- `GET /api/` — health
- `POST /api/summarize` — body `{text, length, style}` → returns summary + stats
- `GET /api/stats` — total summaries count

## Backlog (P1)
- User accounts + summary history
- Stripe billing for Pro/Enterprise plans
- URL ingestion (paste a link → fetch + summarize)
- PDF / DOCX upload

## Backlog (P2)
- Multi-language UI
- Browser extension
- Team workspaces
