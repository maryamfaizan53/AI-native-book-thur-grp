---
id: 2
title: Physical AI Humanoid Robotics Book Specification
stage: spec
date: 2025-12-04
surface: agent
model: claude-sonnet-4-5-20250929
feature: physical-ai-humanoid-robotics-book
branch: master
user: user
command: /sp.specification
labels: ["specification", "book-project", "rag-chatbot"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:

tests:

---

## Prompt

Project: Physical AI & Humanoid Robotics – The Complete AI-Native Book with Embedded RAG Chatbot
Version: 1.0.0
Status: APPROVED
Author: [Maryam Faizan]
Deadline: Sunday, 30 November 2025, 06:00 PM PKT

Overview:
This specification defines the exact scope, structure, technical requirements, and success criteria for the capstone book project. The final deliverable is a fully functional, live Docusaurus book (deployed on GitHub Pages) with an embedded RAG chatbot that can answer questions using the book’s content only.

Exact Chapter Structure (17 chapters total – must match 1:1):
  00-Introduction.md                    # 2,000+ words
  Module 1 – The Robotic Nervous System (ROS 2)
    01-ROS2-Nodes-Topics-Services.md   # 2,500+ words
    02-Bridging-Python-Agents-to-ROS.md # 2,800+ words
    03-URDF-and-Humanoid-Description.md # 2,500+ words
  Module 2 – The Digital Twin (Gazebo & Unity)
    04-Gazebo-Physics-and-Sensors.md   # 2,800+ words
    05-High-Fidelity-Simulation-in-Unity.md # 2,500+ words
    06-Simulating-LiDAR-Depth-IMUs.md  # 2,500+ words
  Module 3 – The AI-Robot Brain (NVIDIA Isaac)
    07-Isaac-Sim-and-Synthetic-Data.md # 3,000+ words
    08-Isaac-ROS-VSLAM-and-Navigation.md # 3,000+ words
    09-Nav2-for-Bipedal-Humanoids.md   # 2,800+ words
  Module 4 – Vision-Language-Action (VLA)
    10-Voice-to-Action-with-Whisper.md # 2,500+ words
    11-LLM-Planning-to-ROS-Actions.md  # 3,000+ words
    12-Capstone-Autonomous-Humanoid.md # 4,000+ words (final project walkthrough)
  Appendices
    A-Hardware-Requirements.md         # 2,000+ words
    B-Recommended-Edge-Kits.md         # 1,500+ words
    C-Cloud-vs-On-Prem-Tradeoffs.md    # 1,500+ words
    D-Troubleshooting-Common-Issues.md # 2,000+ words

Minimum total word count (excluding code): 40,000 words

Mandatory Features (Base 100 points):
1. Docusaurus 3.x site fully built and deployed to GitHub Pages
2. Mobile-responsive design (Lighthouse mobile score ≥ 90)
3. Working search (using Docusaurus built-in or Algolia DocSearch free tier)
4. Embedded RAG Chatbot on every page with:
   - Backend: FastAPI + Neon Serverless Postgres + Qdrant Cloud (Free Tier)
   - Supports two modes:
       • Full-book context
       • Selected-text-only mode (user highlights text → asks → answer only from selection)
   - Chat history persisted per browser session
5. One-command local reproduction: git clone → yarn → yarn start (works offline except chatbot)
6. GitHub Actions workflow that auto-deploys to GitHub Pages on push to main
7. Demo video ≤ 90 seconds showing live site + chatbot + selected-text mode

Bonus Features (each worth up to +50 points, max +200):
Bonus 1 – Claude Code Subagents & Skills
   - Create and document at least 3 reusable Claude Code subagents used in writing this book
   - Publish them as public skills or GitHub gists
   - Include a “Making Of” chapter or appendix showing exact prompts and subagent usage

Bonus 2 – Authentication & Personalization (Better-Auth.com)
   - Full signup / signin flow using https://www.better-auth.com/
   - At signup: questionnaire about user’s software/hardware background
   - Content adapts tone/complexity based on user profile (e.g., beginner vs expert)

Bonus 3 – Per-chapter “Personalise this chapter” button
   - Logged-in users click → chapter rewrites itself live using user’s background data
   - Uses same FastAPI backend + user profile from Bonus 2

Bonus 4 – Per-chapter “Translate to Urdu” button
   - One-click real-time, high-quality Urdu translation of entire chapter
   - Uses DeepL, Google Translate API, or seamless-m4t-v2-large (must be accurate and readable)

Technical Stack (only these are allowed):
- Frontend: Docusaurus 3.x (React, MDX)
- RAG Backend: FastAPI (Python) + Neon Serverless Postgres + Qdrant Cloud Free
- Auth (bonus): Better-Auth.com
- Deployment: GitHub Pages + GitHub Actions
- AI Tools: Claude Code (all models), Grok 4/3, Cursor, GitHub Copilot
- Diagrams: Mermaid or AI-generated SVG with editable source
- Code examples: Fully runnable ROS 2, Python, rclpy, Isaac Sim snippets

Non-functional Requirements:
- Zero broken links (checked via Docusaurus link checker)
- All images/diagrams have alt text
- Plagiarism check < 5% (excluding code and citations)
- MIT License in LICENSE file
- README contains exact one-command setup instructions

Deliverables for Submission (via Google Form):
1. Public GitHub repository URL
2. Live GitHub Pages URL
3. Demo video URL (≤ 90 seconds, public or unlisted)
4. WhatsApp number (for top presenters only)

Success Criteria – All must be TRUE for 100/100 base score:
- [ ] Live site accessible and matches chapter list exactly
- [ ] RAG chatbot answers correctly in both modes
- [ ] Selected-text-only mode proven in demo video
- [ ] Auto-deploy workflow working
- [ ] All 17 chapters present and complete
- [ ] Word count ≥ 40,000
- [ ] Submission before deadline

This specification is locked. Any change requires a new version and PR approval.

## Response snapshot

Acknowledged project specification.

## Outcome

- ✅ Impact: The project specification has been received and acknowledged.
- 🧪 Tests: null
- 📁 Files: A PHR file was created for the specification.
- 🔁 Next prompts: Proceed to planning the implementation based on the specification.
- 🧠 Reflection: The PHR for the specification was successfully created.

## Evaluation notes (flywheel)

- Failure modes observed: null
- Graders run and results (PASS/FAIL): null
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): null
