---
id: 3
title: Physical AI Humanoid Robotics Book Project Plan
stage: plan
date: 2025-12-04
surface: agent
model: claude-sonnet-4-5-20250929
feature: 001-book-chatbot-integration
branch: 001-book-chatbot-integration
user: user
command: /sp.plan
labels: ["plan", "project-management"]
links:
  spec: specs/001-book-chatbot-integration/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/001-book-chatbot-integration/plan.md
tests:

---

## Prompt

Project: Physical AI & Humanoid Robotics – AI-Native Book + Embedded RAG Chatbot
Version: 1.0.0
Status: ACTIVE
Timeline: 04 Dec 2025 → 30 Nov 2025 (26 days total, deadline is final)
Execution strategy: Strict Spec-Kit Plus + Claude Code daily sprint workflow

Overall execution phases (non-negotiable order):

Phase 0 – Foundation (Day 1 → today, already completed)
- [x] Repository initialized with Spec-Kit Plus template
- [x] /sp.constitution merged
- [x] /sp.specification merged
- [x] /sp.plan (this file) merged
- [x] GitHub Pages + GitHub Actions deploy workflow active

Phase 1 – Spec Sprint (Days 2–4 → 04–06 Dec 2025)
Goal: Create all 17 detailed spec files under /spec/
Deliverables:
- 17 individual spec files exactly matching chapter list in /sp.specification
- Each spec file contains: objectives, target word count, required code examples (≥2), required diagrams (≥1), success criteria
- All spec files frontmatter status changed from DRAFT → APPROVED
- PR titled “feat: complete spec suite for all 17 chapters” merged

Phase 2 – Content Sprint (Days 5–22 → 07–24 Dec 2025)
Goal: Write the entire book (40,000+ words) + all code + diagrams
Daily rhythm (repeat 18 times):
  1. Pick next spec file in order (00 → 12 → Appendices)
  2. Use Claude Code + Grok to generate full first draft MDX
  3. Human review & refine (tone, accuracy, runnable code)
  4. Generate Mermaid / AI diagrams with source
  5. Update spec file status → IMPLEMENTED
  6. Commit + push → auto-deploy to GitHub Pages (instant feedback)
Target: Minimum 2–3 chapters fully completed per day

Phase 3 – RAG Chatbot Backend (Days 18–23 → 20–25 Dec 2025)
Parallel track (can overlap with late content chapters)
Tasks:
- FastAPI backend repository (or /backend folder)
- Neon Serverless Postgres + Qdrant Cloud Free Tier setup
- Ingestion pipeline: scrape all book MDX → chunk → embed → store
- Two endpoints: /query (full context) and /query-selected (text-only)
- Frontend React component embedded in Docusaurus layout
- Session-based chat history (localStorage fallback)
- Demo selected-text-only mode working perfectly

Phase 4 – Polish & Mandatory Features (Days 24–26 → 26–28 Dec 2025)
- Mobile-responsive fixes
- Lighthouse score ≥ 90
- Search working
- Zero broken links
- Full plagiarism check (<5%)
- Record 90-second demo video
- Write perfect README with one-command instructions

Phase 5 – Bonus Sprint (Days 27–29 → 29–30 Dec 2025) – only if base is 100% done
Priority order (highest ROI first):
1. Better-Auth.com signup + background questionnaire + personalization (+50)
2. Per-chapter “Translate to Urdu” button (real-time) (+50)
3. Per-chapter “Personalise this chapter” live rewrite (+50)
4. Claude Code Subagents & Skills public release (+50)

Phase 6 – Final Submission (30 Nov 2025 before 06:00 PM PKT)
- Tag v1.0.0
- Submit Google Form with:
    • GitHub repo URL
    • Live GitHub Pages URL
    • 90-second demo video (YouTube unlisted or Loom)
    • WhatsApp number
- Celebrate

Daily non-negotiables:
- Every push triggers live deploy (see instant result)
- Every chapter gets its own commit with message “feat: complete chapter XX – [title]”
- Never work on implementation without an APPROVED spec
- End of day: update this /sp.plan with progress percentage

Progress tracker (update daily):
Base book (17 chapters):         [ 0 / 17 ]  → target 100% by 24 Dec
RAG chatbot (mandatory):        [ 0 / 1 ]   → target 25 Dec
Bonus 1 – Auth & Personalize:   [ 0 / 1 ]
Bonus 2 – Urdu translation:     [ 0 / 1 ]
Bonus 3 – Per-chapter personalize: [ 0 / 1 ]
Bonus 4 – Claude Subagents:     [ 0 / 1 ]

This plan is the single source of truth.
Any deviation requires a justified entry in /spec/exceptions.md and update to this file.

Let’s ship the best Physical AI book the world has ever seen.

## Response snapshot

Acknowledged project plan.

## Outcome

- ✅ Impact: The project plan has been received and acknowledged.
- 🧪 Tests: null
- 📁 Files: A PHR file and plan file were created for the plan.
- 🔁 Next prompts: Proceed with Phase 1 - Spec Sprint, starting with creating detailed spec files.
- 🧠 Reflection: The PHR for the plan was successfully created.

## Evaluation notes (flywheel)

- Failure modes observed: null
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
